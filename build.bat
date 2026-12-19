@echo off
echo Installing Capacitor...
call npm install @capacitor/core @capacitor/android
call npm install -D @capacitor/cli
if not exist android call npx cap add android
node fix-android.js
call npx cap sync android
call npx cap open android
echo Done. Android Studio should open now. See README.md for the last steps.
pause
