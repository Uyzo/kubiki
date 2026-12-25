package uz.uyzo.namoz;

import android.Manifest;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.hardware.GeomagneticField;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.location.Location;
import android.location.LocationManager;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.os.PowerManager;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.Settings;
import android.view.Surface;
import android.view.View;
import android.view.Window;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.location.LocationManagerCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.util.ArrayList;
import java.util.List;

/** Мост между экраном и телефоном: напоминания, примерное место, компас. */
@CapacitorPlugin(
    name = "Namoz",
    permissions = {
        @Permission(alias = "place", strings = { Manifest.permission.ACCESS_COARSE_LOCATION }),
        @Permission(alias = "notif", strings = { "android.permission.POST_NOTIFICATIONS" })
    }
)
public class NamozPlugin extends Plugin implements SensorEventListener {

    // ---------- напоминания ----------
    @PluginMethod
    public void setSchedule(PluginCall call) {
        JSObject d = call.getData();
        Schedule.prefs(getContext()).edit().putString("json", d.toString()).apply();
        Schedule.arm(getContext());
        status(call);
    }

    @PluginMethod
    public void status(PluginCall call) {
        JSObject r = new JSObject();
        PowerManager pm = getContext().getSystemService(PowerManager.class);
        r.put("notif", NotificationManagerCompat.from(getContext()).areNotificationsEnabled());
        r.put("exact", Schedule.exact(getContext()));
        r.put("battery", pm.isIgnoringBatteryOptimizations(getContext().getPackageName()) || !picky());
        r.put("next", Schedule.next(getContext()));
        call.resolve(r);
    }

    // Марки, где экономия заряда чаще всего глушит будильники сторонних приложений
    private static boolean picky() {
        String m = Build.MANUFACTURER.toLowerCase(java.util.Locale.US);
        for (String s : new String[] { "xiaomi", "redmi", "poco", "huawei", "honor", "oppo", "realme", "vivo", "oneplus", "tecno", "infinix", "itel", "samsung", "meizu" }) if (m.contains(s)) return true;
        return false;
    }

    @PluginMethod
    public void requestNotif(PluginCall call) {
        if (Build.VERSION.SDK_INT < 33 || getPermissionState("notif") == PermissionState.GRANTED) status(call);
        else requestPermissionForAlias("notif", call, "notifDone");
    }

    @PermissionCallback
    private void notifDone(PluginCall call) { status(call); }

    @PluginMethod
    public void testIn(PluginCall call) {
        long at = System.currentTimeMillis() + call.getInt("sec", 60) * 1000L;
        Schedule.prefs(getContext()).edit().putLong("test", at).apply();
        Schedule.arm(getContext());
        call.resolve(new JSObject().put("at", at));
    }

    private void open(PluginCall call, Intent i) {
        try { getActivity().startActivity(i); } catch (Exception e) {
            try { getActivity().startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, pkg())); } catch (Exception ignored) {}
        }
        call.resolve();
    }

    private Uri pkg() { return Uri.parse("package:" + getContext().getPackageName()); }

    @PluginMethod
    public void openApp(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 26) open(call, new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getContext().getPackageName()));
        else open(call, new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, pkg()));
    }

    @PluginMethod
    public void openExact(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 31) open(call, new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, pkg())); else call.resolve();
    }

    @PluginMethod
    public void openBattery(PluginCall call) { open(call, new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS)); }

    // ---------- место: только примерное, один раз, по нажатию; из телефона не уходит ----------
    @PluginMethod
    public void locate(PluginCall call) {
        if (getPermissionState("place") == PermissionState.GRANTED) placeDone(call); else requestPermissionForAlias("place", call, "placeDone");
    }

    @PermissionCallback
    private void placeDone(PluginCall call) {
        if (getPermissionState("place") != PermissionState.GRANTED) { call.reject("denied"); return; }
        LocationManager lm = getContext().getSystemService(LocationManager.class);
        List<String> ps = new ArrayList<>();
        if (Build.VERSION.SDK_INT >= 31) ps.add(LocationManager.FUSED_PROVIDER);
        ps.add(LocationManager.NETWORK_PROVIDER);
        if (Build.VERSION.SDK_INT >= 31) ps.add(LocationManager.GPS_PROVIDER);
        boolean[] done = { false };
        Handler h = new Handler(Looper.getMainLooper());
        Location best = null;
        for (String p : ps) try {
            if (!lm.getAllProviders().contains(p)) continue;
            Location l = lm.getLastKnownLocation(p);
            if (l != null && (best == null || l.getTime() > best.getTime())) best = l;
        } catch (SecurityException | IllegalArgumentException ignored) {}
        final Location last = best;
        if (last != null && System.currentTimeMillis() - last.getTime() < 10 * 60_000L) { give(call, last, done); return; }
        for (String p : ps) try {
            if (!lm.getAllProviders().contains(p) || !lm.isProviderEnabled(p)) continue;
            LocationManagerCompat.getCurrentLocation(lm, p, (androidx.core.os.CancellationSignal) null, h::post, l -> { if (l != null) give(call, l, done); });
        } catch (SecurityException | IllegalArgumentException ignored) {}
        h.postDelayed(() -> { if (last != null) give(call, last, done); else if (!done[0]) { done[0] = true; call.reject("timeout"); } }, 15000);
    }

    private void give(PluginCall call, Location l, boolean[] done) {
        if (done[0]) return;
        done[0] = true;
        call.resolve(new JSObject().put("lat", l.getLatitude()).put("lon", l.getLongitude()));
    }

    // ---------- компас: азимут от истинного севера ----------
    private float decl = 0;
    private long lastSent = 0;
    private final float[] rot = new float[9], out = new float[9], ori = new float[3];

    @PluginMethod
    public void compassStart(PluginCall call) {
        SensorManager sm = getContext().getSystemService(SensorManager.class);
        Sensor s = sm.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR);
        if (s == null) s = sm.getDefaultSensor(Sensor.TYPE_GEOMAGNETIC_ROTATION_VECTOR);
        if (s == null) { call.reject("no sensor"); return; }
        decl = new GeomagneticField(call.getDouble("lat", 0.0).floatValue(), call.getDouble("lon", 0.0).floatValue(), 0, System.currentTimeMillis()).getDeclination();
        sm.registerListener(this, s, SensorManager.SENSOR_DELAY_UI);
        call.resolve();
    }

    @PluginMethod
    public void compassStop(PluginCall call) { stopCompass(); call.resolve(); }

    private void stopCompass() { getContext().getSystemService(SensorManager.class).unregisterListener(this); }

    @Override
    protected void handleOnPause() { stopCompass(); super.handleOnPause(); }

    @Override
    @SuppressWarnings("deprecation")
    public void onSensorChanged(SensorEvent e) {
        if (System.currentTimeMillis() - lastSent < 90) return;
        lastSent = System.currentTimeMillis();
        SensorManager.getRotationMatrixFromVector(rot, e.values);
        int r = getActivity().getWindowManager().getDefaultDisplay().getRotation(), x = SensorManager.AXIS_X, y = SensorManager.AXIS_Y;
        if (r == Surface.ROTATION_90) { x = SensorManager.AXIS_Y; y = SensorManager.AXIS_MINUS_X; }
        else if (r == Surface.ROTATION_180) { x = SensorManager.AXIS_MINUS_X; y = SensorManager.AXIS_MINUS_Y; }
        else if (r == Surface.ROTATION_270) { x = SensorManager.AXIS_MINUS_Y; y = SensorManager.AXIS_X; }
        SensorManager.remapCoordinateSystem(rot, x, y, out);
        SensorManager.getOrientation(out, ori);
        notifyListeners("heading", new JSObject().put("deg", (Math.toDegrees(ori[0]) + decl + 360) % 360));
    }

    @Override
    public void onAccuracyChanged(Sensor s, int a) {}

    // ---------- мелочи ----------
    /**
     * Полосы сверху и снизу. На WebView старше 140 Capacitor отодвигает приложение от краёв, и там виден фон окна:
     * красим верх и низ в разные цвета, середину закрывает приложение. SystemBars.setStyle не зовём: он возвращает белый фон.
     */
    @PluginMethod
    public void bars(PluginCall call) {
        try {
            int a = Color.parseColor(call.getString("top", "#f2f5f7")), b = Color.parseColor(call.getString("bottom", "#ffffff"));
            boolean darkTop = call.getBoolean("darkTop", false), darkBottom = call.getBoolean("darkBottom", false);
            getActivity().runOnUiThread(() -> {
                Window w = getActivity().getWindow();
                View d = w.getDecorView();
                d.setBackground(new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[] { a, a, b, b }));
                WindowInsetsControllerCompat c = WindowCompat.getInsetsController(w, d);
                c.setAppearanceLightStatusBars(!darkTop);
                c.setAppearanceLightNavigationBars(!darkBottom);
            });
        } catch (IllegalArgumentException ignored) {}
        call.resolve();
    }

    @PluginMethod
    public void share(PluginCall call) {
        open(call, Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, call.getString("text", "")), null));
    }

    @PluginMethod
    public void vibrate(PluginCall call) {
        Vibrator v = getContext().getSystemService(Vibrator.class);
        long ms = Math.min(200, call.getInt("ms", 20));
        if (v != null) { if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createOneShot(ms, VibrationEffect.DEFAULT_AMPLITUDE)); else v.vibrate(ms); }
        call.resolve();
    }
}
