package uz.uyzo.namoz;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.util.Log;

/** Система стирает будильники при перезагрузке, обновлении приложения, смене часов и разрешений. Здесь они ставятся заново. */
public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        Log.i(Schedule.TAG, "rearm after " + i.getAction());
        Schedule.arm(c);
    }
}
