package uz.uyzo.namoz;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioAttributes;
import android.net.Uri;
import android.os.Build;
import android.util.Log;
import androidx.core.app.NotificationCompat;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Напоминания о намазе. Расписание на 400 дней вперёд считает приложение и отдаёт сюда готовыми моментами времени,
 * поэтому напоминания приходят при закрытом приложении, после перезагрузки и без интернета.
 * В системе всегда стоят сразу несколько ближайших будильников: если телефон пропустит один, следующий поднимет цепочку.
 */
final class Schedule {
    static final String TAG = "NamozAlarm";
    static final String ACTION = "uz.uyzo.namoz.ALARM";
    private static final int AHEAD = 8;                       // сколько ближайших напоминаний держим в системе
    private static final long LATE = 20 * 60_000L;            // опоздавшее больше чем на 20 минут не показываем
    private static final int NOTE_ID = 1;

    private Schedule() {}

    // Память, доступная до первой разблокировки: утреннее напоминание придёт и после ночной перезагрузки
    static SharedPreferences prefs(Context c) {
        return c.createDeviceProtectedStorageContext().getSharedPreferences("schedule", Context.MODE_PRIVATE);
    }

    static JSONObject load(Context c) {
        try { return new JSONObject(prefs(c).getString("json", "{}")); } catch (JSONException e) { return new JSONObject(); }
    }

    static boolean exact(Context c) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        return Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms();
    }

    private static PendingIntent pending(Context c, int slot, long at, String kind) {
        Intent i = new Intent(c, AlarmReceiver.class).setAction(ACTION).putExtra("at", at).putExtra("kind", kind)
            .addFlags(Intent.FLAG_RECEIVER_FOREGROUND); // вне общей очереди: сразу после включения телефона она забита, и напоминание опаздывало на минуту
        return PendingIntent.getBroadcast(c, 100 + slot, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /** Поставить ближайшие напоминания. Вызывается после каждого срабатывания, перезагрузки, смены времени и настроек. */
    static synchronized void arm(Context c) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        JSONArray ev = load(c).optJSONArray("events");
        long now = System.currentTimeMillis(), test = prefs(c).getLong("test", 0);
        boolean exact = exact(c);
        int slot = 0;
        if (test > now) set(c, am, exact, true, test, pending(c, AHEAD, test, "test")); else am.cancel(pending(c, AHEAD, 0, "test"));
        for (int i = 0; ev != null && i < ev.length() && slot < AHEAD; i++) {
            JSONArray e = ev.optJSONArray(i);
            if (e == null || e.optLong(0) <= now) continue;
            set(c, am, exact, slot == 0, e.optLong(0), pending(c, slot, e.optLong(0), e.optString(1)));
            slot++;
        }
        Log.i(TAG, "armed " + slot + " exact=" + exact);
        for (; slot < AHEAD; slot++) am.cancel(pending(c, slot, 0, ""));
    }

    // Android 8–11 откладывает будильники приложений, которые давно не открывали, вплоть до суток (проверено на Android 11 после перезагрузки).
    // Ближайшее напоминание там ставим как настоящий будильник: его система не откладывает. С Android 12 хватает разрешения на точное время.
    private static void set(Context c, AlarmManager am, boolean exact, boolean nearest, long at, PendingIntent p) {
        try {
            if (nearest && Build.VERSION.SDK_INT < 31) am.setAlarmClock(new AlarmManager.AlarmClockInfo(at, PendingIntent.getActivity(c, 2, new Intent(c, MainActivity.class), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE)), p);
            else if (exact) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p);
            else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p);
        } catch (SecurityException e) { am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p); }
    }

    static long next(Context c) {
        JSONArray ev = load(c).optJSONArray("events");
        long now = System.currentTimeMillis();
        for (int i = 0; ev != null && i < ev.length(); i++) if (ev.optJSONArray(i).optLong(0) > now) return ev.optJSONArray(i).optLong(0);
        return 0;
    }

    /** Показать напоминание. */
    static void fire(Context c, long at, String kind) {
        long late = System.currentTimeMillis() - at;
        Log.i(TAG, "fire " + kind + " late=" + late + "ms");
        if (late > LATE || late < -60_000L) return;
        JSONObject s = load(c), labels = s.optJSONObject("labels");
        JSONArray l = labels == null ? null : labels.optJSONArray(kind);
        if (l == null) return;
        SimpleDateFormat f = new SimpleDateFormat(s.optBoolean("h24", true) ? "HH:mm" : "h:mm a", Locale.US);
        f.setTimeZone(TimeZone.getTimeZone(s.optString("tz", "UTC")));
        String sound = s.optString("sound", "soft"), ch = channel(c, sound, s.optString("channel", "Namoz"));
        PendingIntent open = PendingIntent.getActivity(c, 1, new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        NotificationCompat.Builder b = new NotificationCompat.Builder(c, ch)
            .setSmallIcon(R.drawable.ic_stat_namoz).setColor(0xFF0B6B61)
            .setContentTitle(l.optString(0).replace("{t}", f.format(new Date(at)))).setContentText(l.optString(1))
            .setCategory(NotificationCompat.CATEGORY_REMINDER).setPriority("silent".equals(sound) ? NotificationCompat.PRIORITY_LOW : NotificationCompat.PRIORITY_HIGH)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC).setWhen(at).setShowWhen(true)
            .setContentIntent(open).setAutoCancel(true).setTimeoutAfter(60 * 60_000L);
        if (Build.VERSION.SDK_INT < 26) {
            if ("soft".equals(sound)) b.setSound(soft(c)); else if ("system".equals(sound)) b.setDefaults(Notification.DEFAULT_SOUND);
            if (!"silent".equals(sound)) b.setVibrate(new long[] { 0, 300, 200, 300 });
        }
        try { c.getSystemService(NotificationManager.class).notify(NOTE_ID, b.build()); } catch (SecurityException ignored) {}
    }

    private static Uri soft(Context c) { return Uri.parse("android.resource://" + c.getPackageName() + "/raw/soft"); }

    // Звук канала после создания поменять нельзя, поэтому на каждый вид звука свой канал; лишние убираем
    private static String channel(Context c, String sound, String name) {
        String id = "namoz_" + sound;
        if (Build.VERSION.SDK_INT < 26) return id;
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        for (String o : new String[] { "soft", "system", "vibro", "silent" }) if (!o.equals(sound)) nm.deleteNotificationChannel("namoz_" + o);
        NotificationChannel ch = new NotificationChannel(id, name, "silent".equals(sound) ? NotificationManager.IMPORTANCE_LOW : NotificationManager.IMPORTANCE_HIGH);
        AudioAttributes aa = new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION_EVENT).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build();
        if ("soft".equals(sound)) ch.setSound(soft(c), aa); else if (!"system".equals(sound)) ch.setSound(null, null);
        ch.enableVibration(!"silent".equals(sound));
        if (!"silent".equals(sound)) ch.setVibrationPattern(new long[] { 0, 300, 200, 300 });
        ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        nm.createNotificationChannel(ch);
        return id;
    }
}
