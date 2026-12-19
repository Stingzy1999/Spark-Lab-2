# Spark Lab: real Android app

This builds a standalone app (no browser bar, fullscreen, landscape, works offline).
Do the build on your gaming PC if you can: Android Studio is heavy.

## One-time installs
1. Node.js (LTS version): https://nodejs.org
2. Android Studio: https://developer.android.com/studio (accept the defaults)

## Build it
1. Unzip this folder somewhere simple, like C:\spark-lab-android-app
2. Double-click build.bat and wait. It installs Capacitor, creates the Android project and opens Android Studio.
3. Let Android Studio finish "Gradle sync" at the bottom (the first time can take 10-20 minutes and downloads a lot).
4. Menu: Build > Build Bundle(s) / APK(s) > Build APK(s).
5. When it finishes, click "locate" in the popup. The file is app-debug.apk
   (path: android\app\build\outputs\apk\debug\app-debug.apk).
   Debug APKs are signed automatically, so this one installs fine on a phone.

## Put it on your phone
Send app-debug.apk to the phone (Google Drive, email or USB cable), tap it, and allow
"Install unknown apps" when asked. Or plug the phone in with USB debugging on and press the green Run button in Android Studio.

## Changing the game later
Edit www\index.html, then run:  npx cap sync android   and build the APK again.

## What the fullscreen part does
fix-android.js locks the app to landscape, hides the status and navigation bars (swipe from the edge to peek at them) and lets the game draw around camera notches, so it fills any Android screen.
