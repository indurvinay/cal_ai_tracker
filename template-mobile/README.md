# Calorie AI Tracker — Mobile

AI-powered calorie tracker. Take a photo of your meal, get instant nutrition data, and track your daily progress.

---

## Flow

```
User opens app
    ↓
OTP Login (Supabase email)
    ↓
Supabase Session
    ↓
Dashboard (calorie rings, water, meal slots)
    ↓
Tap a meal slot / Scan tab
    ↓
Take or pick a food photo
    ↓
AI Analysis (backend → Gemini or simulated fallback)
    ↓
Nutrition data returned
    ↓
Save to Supabase (meals + meal_items + daily_logs)
    ↓
Dashboard auto-updates (TanStack Query invalidation)
    ↓
History tab shows today's logged meals
    ↓
Profile tab → Sign out
```

Everything is wired end-to-end.

---

## Prerequisites

- Node.js >= 20
- npm >= 10
- Expo CLI (`npm install -g expo-cli`)
- Docker Desktop (for local Supabase)
- Supabase CLI (`scoop install supabase` on Windows, `brew install supabase/tap/supabase` on macOS)

---

## Step 1 — Clone and install

```bash
cd template-mobile
npm install
```

---

## Step 2 — Set up the Supabase backend project

1. Go to https://supabase.com and create a project (or run locally with `supabase start`).
2. Open the Supabase dashboard: **SQL Editor** → **New Query**.
3. Paste the entire contents of `calorie-ai-tracker-antigravity/supabase_schema.sql` and run it.
4. Go to **Authentication → Providers → Email** and enable it (passwordless OTP is the default).
5. Copy your project URL and **publishable key** (API settings page).

---

## Step 3 — Configure environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxx

# Optional — backend AI server (leave blank to use built-in simulation)
EXPO_PUBLIC_API_BASE_URL=http://YOUR_MACHINE_IP:3000
```

> The simulator/emulator can reach `localhost`, but a real physical device needs your LAN IP (e.g. `http://192.168.1.50:3000`).

---

## Step 4 — Start the AI backend (optional but recommended)

```bash
cd calorie-ai-tracker-antigravity
npm install
cp .env.example .env
# Add your GEMINI_API_KEY inside .env (optional — falls back to simulation without it)
npm run dev
```

Backend runs at `http://localhost:3000`. Without it, the scanner uses a built-in food simulation so the flow still works.

---

## Step 5 — Run the mobile app

```bash
cd template-mobile
npx expo start
```

- Press `a` → Android emulator
- Press `i` → iOS simulator
- Scan QR code → Expo Go on a physical device

> Gemini / live AI analysis requires a running backend. Without it you get simulated nutrition data — the save-to-DB flow still completes fully.

---

## Step 6 — Full flow test

1. Open app → **Login screen**
2. Enter an email → **Continue** → enter the 6-digit OTP from your inbox
3. 7-step onboarding: Gender → Age → Height → Weight → Activity → Goal → Calorie Target
4. **Dashboard** appears with animated macro rings and meal slots
5. Tap any meal slot **or** go to **Scan** tab
6. Take a photo or pick from gallery
7. AI analyzes → nutrition results appear
8. Tap **Log to Diary** → Supabase saves the meal
9. Dashboard updates automatically
10. Go to **History** tab to see today's logged meals
11. Go to **Profile** → **Sign out** to return to login

---

## Project structure

```
template-mobile/
  app/
    _layout.tsx              Root providers + auth routing (3 zones)
    auth-callback.tsx        OAuth callback handler
    (auth)/
      login.tsx              OTP + Google/Apple login
    (onboarding)/
      index.tsx              Onboarding router entry
      welcome, gender, age, height, weight,
      activity, goal, calorie-goal  7 onboarding steps
    (tabs)/
      _layout.tsx            Tab bar config
      index.tsx              Dashboard — MacroRings + water + meal slots
      scanner.tsx            Camera / gallery → AI analysis → log meal
      explore.tsx            Today's meal history
      activity.tsx           Stats / activity
      profile.tsx            Profile + sign out
  contexts/
    OnboardingContext.tsx    Onboarding state → Supabase upsert
  hooks/
    useMeals.ts              Profile, meals, water, mutations
  lib/
    api.ts                   Backend HTTP client
    supabase.ts              Supabase client
    constants.ts             APP_NAME, APP_SCHEME
    theme.ts                 Color tokens
  components/
    MacroRings.tsx           Animated SVG calorie/protein/carbs/fat rings
  calorie-ai-tracker-antigravity/
    server.ts                Express backend — Gemini Vision + simulation
    supabase_schema.sql      Full PostgreSQL schema (run this in SQL Editor)
```

---

## Common issues

**Blank screen on launch**
Make sure `.env.local` has a valid `EXPO_PUBLIC_SUPABASE_URL` and publishable key. Check that the Supabase schema has been applied.

**OTP email not received**
Check Supabase dashboard → **Authentication → Logs**. Confirm the Email provider is enabled and your email isn't going to spam.

**Scanner returns simulated data**
That's expected when the backend isn't running. Start `calorie-ai-tracker-antigravity` and set `EXPO_PUBLIC_API_BASE_URL` to your machine's LAN IP if testing on a real device.

**Schema errors (missing columns)**
Apply `calorie-ai-tracker-antigravity/supabase_schema.sql` in the Supabase SQL Editor. All tables, enums, RLS policies, indexes, and the auto-create trigger must be created first.

---

## Tech stack

| Layer | Package |
|---|---|
| Framework | Expo SDK ~55 |
| Runtime | React Native 0.83 |
| Language | TypeScript ~5.9 |
| Routing | expo-router |
| Auth + DB | Supabase (OTP + PostgreSQL + RLS) |
| Data fetching | TanStack React Query |
| AI backend | Express + Google Gemini (with simulation fallback) |
| Animations | react-native-reanimated |
| Icons | lucide-react-native |
