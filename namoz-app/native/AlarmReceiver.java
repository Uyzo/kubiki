package uz.uyzo.namoz;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Срабатывание будильника: показать напоминание и поставить следующие. */
public class AlarmReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        if (!Schedule.ACTION.equals(i.getAction())) return;
        Schedule.fire(c, i.getLongExtra("at", 0), i.getStringExtra("kind"));
        Schedule.arm(c);
    }
}
