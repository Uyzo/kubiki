package uz.uyzo.petduo;

import android.Manifest;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import androidx.annotation.NonNull;
import androidx.core.app.NotificationCompat;
import androidx.work.Constraints;
import androidx.work.ExistingPeriodicWorkPolicy;
import androidx.work.NetworkType;
import androidx.work.PeriodicWorkRequest;
import androidx.work.WorkManager;
import androidx.work.Worker;
import androidx.work.WorkerParameters;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.TimeUnit;
import org.json.JSONObject;

/** Раз в полчаса спрашивает сервер об общем питомце: обновляет виджет и сообщает о рисунке, привете или уходе второго хозяина. */
public class PetWorker extends Worker {
    private static final String URL_ = "https://abdocsqqsrqruxtyvany.supabase.co/rest/v1/rpc/pet_peek", KEY = "sb_publishable_oL6V51iL-aEhka9Q8QLMVg_h_bhFZbc";
    public PetWorker(@NonNull Context c, @NonNull WorkerParameters p) { super(c, p); }

    static void schedule(Context c) {
        PeriodicWorkRequest r = new PeriodicWorkRequest.Builder(PetWorker.class, 30, TimeUnit.MINUTES).setConstraints(new Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build()).build();
        WorkManager.getInstance(c).enqueueUniquePeriodicWork("pet", ExistingPeriodicWorkPolicy.KEEP, r);
    }

    @NonNull @Override public Result doWork() {
        Context c = getApplicationContext(); JSONObject i = PetStore.info(c); String token = i.optString("token");
        if (token.length() == 64) try {
            HttpURLConnection u = (HttpURLConnection) new URL(URL_).openConnection(); u.setConnectTimeout(9000); u.setReadTimeout(9000); u.setRequestMethod("POST"); u.setDoOutput(true); u.setRequestProperty("apikey", KEY); u.setRequestProperty("Content-Type", "application/json");
            u.getOutputStream().write(new JSONObject().put("p_token", token).toString().getBytes(StandardCharsets.UTF_8));
            if (u.getResponseCode() == 200) { String t = read(u.getInputStream()); if (t.startsWith("{")) apply(c, i, new JSONObject(t)); }
            u.disconnect();
        } catch (Exception ignored) {}
        PetWidget.redraw(c); return Result.success();
    }

    private static void apply(Context c, JSONObject i, JSONObject n) throws Exception {
        JSONObject st = n.optJSONObject("state"), txt = i.optJSONObject("txt"); if (st == null || txt == null) return;
        st.put("t", st.optLong("t") + System.currentTimeMillis() - n.optLong("now")); int me = n.optInt("me"); String nick = n.optString("nick", ""), msg = null; long seen = i.optLong("seen");
        JSONObject d = n.optJSONObject("draw"), to = n.optJSONObject("touch"), last = st.optJSONObject("last"), old = i.optJSONObject("state"), ol = old == null ? null : old.optJSONObject("last");
        if (last != null && last.optInt("slot") != me && last.optLong("at") > Math.max(ol == null ? 0 : ol.optLong("at"), i.optLong("told"))) { String a = txt.optJSONObject("acts") == null ? "" : txt.optJSONObject("acts").optString(last.optString("kind")); if (!a.isEmpty() && System.currentTimeMillis() - i.optLong("toldT") > 2 * 3600000L) { msg = nick + ": " + a + " ❤️"; i.put("told", last.optLong("at")).put("toldT", System.currentTimeMillis()); } }
        if (to != null && to.optLong("id") > seen) { msg = nick + ": " + txt.optJSONArray("touch").optString(to.optInt("body")); seen = to.optLong("id"); }
        if (d != null && d.optLong("id") > i.optLong("seen")) { msg = txt.optString("drew").replace("{name}", nick); seen = Math.max(seen, d.optLong("id")); }
        if (d != null) i.put("draw", d); i.put("state", st).put("nick", nick).put("seen", seen); PetStore.save(c, null, i.toString()); if (msg != null) tell(c, st.optString("name"), msg);
    }

    private static void tell(Context c, String title, String text) {
        if (Build.VERSION.SDK_INT >= 33 && c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return;
        NotificationManager m = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE); if (Build.VERSION.SDK_INT >= 26) m.createNotificationChannel(new NotificationChannel("pair", "Petwo", NotificationManager.IMPORTANCE_DEFAULT));
        PendingIntent open = PendingIntent.getActivity(c, 1, new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        m.notify(77, new NotificationCompat.Builder(c, "pair").setSmallIcon(R.drawable.ic_stat_paw).setColor(0xFFE8274F).setContentTitle(title).setContentText(text).setContentIntent(open).setAutoCancel(true).build());
    }
    private static String read(InputStream s) throws Exception { ByteArrayOutputStream b = new ByteArrayOutputStream(); byte[] q = new byte[8192]; int n; while ((n = s.read(q)) > 0 && b.size() < 400000) b.write(q, 0, n); return b.toString("UTF-8"); }
}
