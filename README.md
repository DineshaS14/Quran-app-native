# Quran App Native

React Native / Expo iOS port of the original Next.js project in [`../quran-app`](../quran-app).

## Included features

- Full Arabic surah reading
- Verse-by-verse audio recitation
- Full translation reader
- Prayer time lookup by city

## Requirements

- Node `20.19.4` or newer
- Xcode installed
- iOS Simulator available through Xcode

## How To Open The App

1. Open Terminal and go to the app folder:

   ```bash
   cd /Users/dindanswoosh/Downloads/gliderpractice/quran-app-native
   ```

2. If you use `nvm`, switch to the Node version used for this app:

   ```bash
   export NVM_DIR="$HOME/.nvm"
   . "$NVM_DIR/nvm.sh"
   nvm use 20.19.4
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the iOS app:

   ```bash
   npm run ios
   ```

5. If Simulator does not open automatically:

   ```bash
   open -a Simulator
   ```

   Then run:

   ```bash
   npm run ios
   ```

## How To Reopen Later

If the app was already set up before, you only need:

```bash
cd /Users/dindanswoosh/Downloads/gliderpractice/quran-app-native
export NVM_DIR="$HOME/.nvm"
. "$NVM_DIR/nvm.sh"
nvm use 20.19.4
npm run ios
```

## Notes

- The app uses the same public APIs as the original web version:
  - `api.alquran.cloud`
  - `api.aladhan.com`
- Audio playback uses `expo-audio`, which works with Expo Go on the current SDK.
- Verse labels use `surah:ayah` format. Example: `2:255` means Surah 2, Ayah 255.
