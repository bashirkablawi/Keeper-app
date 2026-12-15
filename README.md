# Keeper

A habit app for people on GLP-1 medications (Ozempic, Wegovy, Mounjaro, Zepbound): hit your protein, keep your muscle, and keep the weight off after the medication.

Wellness app, not medical advice. It never suggests changing a dose.

## Screens

- **Today**: protein ring, water, stomach check-in with tips, workout reminder
- **Protein**: one-tap easy protein foods, custom foods, today's log
- **Shots**: log shots (any medication, injection site rotation), side effects for the last 7 days, history
- **Muscle**: alternating 20-minute at-home strength workouts, 3 a week
- **Soft Landing**: 16-week plan for tapering or stopping, a weight band 2% above your starting weight, weekly habits

All data stays on the phone for now (AsyncStorage).

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with the **Expo Go** app (iPhone camera or Android Expo Go). Phone and computer must be on the same Wi-Fi.

## Checks

```bash
npx tsc --noEmit
npx expo lint
```

## Renaming

The app's display name lives in `app.json` (`expo.name`) and `src/brand.ts`.
