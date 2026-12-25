package uz.uyzo.petduo;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.os.Bundle;
import android.text.TextPaint;
import android.text.TextUtils;
import android.widget.RemoteViews;
import org.json.JSONArray;
import org.json.JSONObject;

/** Виджет: питомец, сердце из двух половинок, что он хочет, и последний рисунок второго хозяина (если виджет широкий). */
public class PetWidget extends AppWidgetProvider {
    @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) { for (int id : ids) draw(c, m, id); PetWorker.schedule(c); }
    @Override public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle o) { draw(c, m, id); }

    static void redraw(Context c) { AppWidgetManager m = AppWidgetManager.getInstance(c); for (int id : m.getAppWidgetIds(new ComponentName(c, PetWidget.class))) draw(c, m, id); }

    private static void draw(Context c, AppWidgetManager m, int id) {
        Bundle o = m.getAppWidgetOptions(id); int wd = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 150), hd = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 150);
        if (wd < 60) wd = 150; if (hd < 60) hd = 150; float k = Math.min(3f, 900f / Math.max(wd, hd)); int w = Math.round(wd * k), h = Math.round(hd * k);
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_pet); v.setImageViewBitmap(R.id.pet, paint(c, w, h, k));
        JSONObject i = PetStore.info(c); v.setContentDescription(R.id.pet, i.optString("name") + ". " + PetStore.mood(i, System.currentTimeMillis()));
        Intent open = new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        v.setOnClickPendingIntent(R.id.pet, PendingIntent.getActivity(c, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT)); m.updateAppWidget(id, v);
    }

    private static Bitmap paint(Context c, int w, int h, float k) {
        Bitmap b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888); Canvas x = new Canvas(b); Paint p = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.FILTER_BITMAP_FLAG);
        long now = System.currentTimeMillis(); JSONObject i = PetStore.info(c), s = i.optJSONObject("state"); boolean night = s != null && s.optBoolean("sleep");
        p.setShader(new LinearGradient(0, 0, 0, h, night ? 0xFF2B2A5E : 0xFFFFF1DE, night ? 0xFF4A4284 : 0xFFFFCFA0, Shader.TileMode.CLAMP)); x.drawRoundRect(new RectF(0, 0, w, h), 24 * k, 24 * k, p); p.setShader(null);
        JSONObject dr = i.optJSONObject("draw"); boolean wide = w > h * 1.5f && dr != null; float pw = wide ? w * .52f : w, pad = 10 * k, txt = 13.5f * k;
        Bitmap pet = PetStore.pet(c); float side = Math.min(pw - pad, h - txt * 1.9f - pad * .4f); float px = (pw - side) / 2, py = h - txt * 2.0f - side + txt * .35f;
        if (pet != null) { p.setAlpha(night ? 200 : 255); x.drawBitmap(pet, null, new RectF(px, py, px + side, py + side), p); p.setAlpha(255); }
        if (s != null) { boolean[] l = PetStore.halves(s, now); heart(x, p, pad + 13 * k, pad + 13 * k, 12 * k, l[0], l[1]); }
        TextPaint t = new TextPaint(Paint.ANTI_ALIAS_FLAG); t.setTypeface(Typeface.DEFAULT_BOLD); t.setTextAlign(Paint.Align.CENTER); t.setTextSize(txt); t.setColor(night ? Color.WHITE : 0xFF4A2C18);
        String m = PetStore.mood(i, now); if (m.isEmpty()) m = "Petwo"; x.drawText(TextUtils.ellipsize(m, t, pw - pad * 2, TextUtils.TruncateAt.END).toString(), pw / 2, h - txt * .75f, t);
        if (wide) { float d = Math.min(w - pw - pad, h - pad * 2), dx = pw + (w - pw - d) / 2 - pad * .3f, dy = (h - d) / 2; p.setColor(0xFF9A6440); x.drawRoundRect(new RectF(dx - 4 * k, dy - 4 * k, dx + d + 4 * k, dy + d + 4 * k), 10 * k, 10 * k, p); p.setColor(Color.WHITE); x.drawRoundRect(new RectF(dx, dy, dx + d, dy + d), 6 * k, 6 * k, p); doodle(x, dr.optJSONArray("body"), i.optJSONArray("pal"), dx, dy, d); }
        return b;
    }
    private static void heart(Canvas x, Paint p, float cx, float cy, float r, boolean l, boolean rt) {
        for (int q = 0; q < 2; q++) { float z = r / 34f, s = q == 0 ? z : -z; Path h = new Path(); h.moveTo(cx, cy + 34 * z); h.cubicTo(cx - 16 * s, cy + 22 * z, cx - 34 * s, cy + 8 * z, cx - 34 * s, cy - 10 * z); h.cubicTo(cx - 34 * s, cy - 30 * z, cx - 8 * s, cy - 36 * z, cx, cy - 16 * z); h.close(); p.setColor((q == 0 ? l : rt) ? 0xFFE8274F : 0xFFB4BDC9); x.drawPath(h, p); }
    }
    private static void doodle(Canvas x, JSONArray body, JSONArray pal, float dx, float dy, float d) {
        if (body == null) return; Paint p = new Paint(Paint.ANTI_ALIAS_FLAG); p.setStyle(Paint.Style.STROKE); p.setStrokeCap(Paint.Cap.ROUND); p.setStrokeJoin(Paint.Join.ROUND); float z = d / 256f;
        for (int i = 0; i < Math.min(400, body.length()); i++) { JSONArray l = body.optJSONArray(i); if (l == null || l.length() < 4) continue; int col = 0xFF2B2140; try { col = Color.parseColor(pal.optString(l.optInt(0), "#2b2140")); } catch (Exception ignored) {}
            p.setColor(col); p.setStrokeWidth(Math.min(40, l.optInt(1, 9)) * z); Path q = new Path(); q.moveTo(dx + l.optInt(2) * z, dy + l.optInt(3) * z); if (l.length() == 4) q.rLineTo(.1f, 0); for (int j = 4; j + 1 < l.length(); j += 2) q.lineTo(dx + l.optInt(j) * z, dy + l.optInt(j + 1) * z); x.drawPath(q, p); }
    }
}
