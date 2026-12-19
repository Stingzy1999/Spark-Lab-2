// Makes the app fullscreen (hides status + navigation bars), landscape, and draws over camera notches.
const fs=require("fs");
const mp="android/app/src/main/AndroidManifest.xml";
let m=fs.readFileSync(mp,"utf8");
if(!m.includes("screenOrientation"))m=m.replace("<activity",'<activity\n            android:screenOrientation="sensorLandscape"');
fs.writeFileSync(mp,m);
const dir="android/app/src/main/java/com/sparklab/app/";
fs.writeFileSync(dir+"MainActivity.java",`package com.sparklab.app;

import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    if (Build.VERSION.SDK_INT >= 28) {
      getWindow().getAttributes().layoutInDisplayCutoutMode =
        WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
    }
    goFullscreen();
  }

  @Override
  public void onWindowFocusChanged(boolean hasFocus) {
    super.onWindowFocusChanged(hasFocus);
    if (hasFocus) goFullscreen();
  }

  private void goFullscreen() {
    WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
    WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
    c.hide(WindowInsetsCompat.Type.systemBars());
    c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
  }
}
`);
console.log("Android project patched for fullscreen landscape.");
