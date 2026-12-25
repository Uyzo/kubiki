package uz.uyzo.petduo;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Мост игры с виджетом: save — картинка зверя и его состояние, pin — предложить поставить виджет. */
@CapacitorPlugin(name = "PetWidget")
public class PetWidgetPlugin extends Plugin {
    @PluginMethod
    public void save(PluginCall call) {
        try {
            String pet = call.getObject("pics", new JSObject()).getString("pet"), info = call.getString("info", "{}");
            PetStore.save(getContext(), pet, info);
            PetWidget.redraw(getContext());
            PetWorker.schedule(getContext());
            call.resolve();
        } catch (Exception e) { call.reject(String.valueOf(e.getMessage())); }
    }

    @PluginMethod
    public void pin(PluginCall call) {
        boolean ok = false;
        if (Build.VERSION.SDK_INT >= 26) {
            AppWidgetManager m = AppWidgetManager.getInstance(getContext());
            if (m.isRequestPinAppWidgetSupported()) ok = m.requestPinAppWidget(new ComponentName(getContext(), PetWidget.class), null, null);
        }
        JSObject r = new JSObject(); r.put("ok", ok); call.resolve(r);
    }
}
