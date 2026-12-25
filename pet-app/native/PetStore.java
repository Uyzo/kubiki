package uz.uyzo.petduo;

import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.util.Base64;
import java.io.File;
import java.io.FileOutputStream;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;
import org.json.JSONArray;
import org.json.JSONObject;

/** Что виджет знает о питомце. Правила убывания — как в pet/core.js. */
final class PetStore {
    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("pet_widget", Context.MODE_PRIVATE); }

    static void save(Context c, String png, String info) throws Exception {
        if (png != null) try (FileOutputStream f = new FileOutputStream(new File(c.getFilesDir(), "pet.png"))) { f.write(Base64.decode(png, Base64.DEFAULT)); }
        prefs(c).edit().putString("info", info).apply();
    }
    static JSONObject info(Context c) { try { return new JSONObject(prefs(c).getString("info", "{}")); } catch (Exception e) { return new JSONObject(); } }
    static Bitmap pet(Context c) { return BitmapFactory.decodeFile(new File(c.getFilesDir(), "pet.png").getAbsolutePath()); }

    static double stat(JSONObject s, String k, long now) {
        double h = Math.max(0, (now - s.optDouble("t", now)) / 3600000.0), v = s.optDouble(k, 80); boolean sl = s.optBoolean("sleep");
        if (k.equals("rest")) return Math.max(0, Math.min(100, sl ? v + 25 * h : v - 4.5 * h));
        double r = k.equals("food") ? 5 : k.equals("joy") ? 4 : 2.5; return Math.max(0, v - r * (sl ? 1 / 3.0 : 1) * h);
    }
    /** Горят ли половинки сердца сегодня. */
    static boolean[] halves(JSONObject s, long now) {
        SimpleDateFormat f = new SimpleDateFormat("yyyy-MM-dd", Locale.US); f.setTimeZone(TimeZone.getTimeZone("UTC"));
        if (!f.format(new Date(now - s.optLong("tz") * 60000L)).equals(s.optString("day"))) return new boolean[]{false, false};
        JSONArray a = s.optJSONArray("a"), b = s.optJSONArray("b"); int n = a == null ? 0 : a.length(), m = b == null ? 0 : b.length();
        return s.optBoolean("duo") ? new boolean[]{n > 0, m > 0} : new boolean[]{n > 0, n >= 3};
    }
    static String mood(JSONObject info, long now) {
        JSONObject s = info.optJSONObject("state"), t = info.optJSONObject("txt"); if (s == null || t == null) return "";
        if (s.optBoolean("sleep")) return t.optString("sleep");
        if (stat(s, "food", now) < 30) return t.optString("hungry"); if (stat(s, "clean", now) < 25) return t.optString("dirty");
        if (stat(s, "rest", now) < 25) return t.optString("tired"); if (stat(s, "joy", now) < 30) return t.optString("bored"); return t.optString("ok");
    }
    private PetStore() {}
}
