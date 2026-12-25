package uz.uyzo.namoz;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle state) {
        registerPlugin(NamozPlugin.class);
        super.onCreate(state);
    }
}
