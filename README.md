# CalTrack AI

AI-powered calorie tracker. Snap a photo of your meal, get instant nutritional breakdowns, and build healthy habits with streak tracking.

![React Native](https://img.shields.io/badge/React_Native-0.83.4-61DAFB)
![Expo](https://img.shields.io/badge/Expo-~55.0-000020)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E)
![TypeScript](https://img.shields.io/badge/TypeScript-~5.9-3178C6)

---

## Features

- **AI Food Recognition** — Camera or gallery upload → instant calorie, protein, carbs, and fat breakdown
- **Daily Food Diary** — Breakfast, Lunch, Dinner, Snack timeline with add/edit/delete
- **Animated Macro Rings** — Live SVG progress visualization for daily macro targets
- **Weekly Analytics** — Custom stacked bar charts for historical calorie and macro trends
- **Streak Tracking** — Daily logging habit loop with flame milestones
- **Smart Reminders** — Browser notifications to log meals at breakfast, lunch, and dinner times
- **Daily Reflection** — Journal mood and energy levels relative to food intake
- **BMR Calculator** — Mifflin-St Jeor equation with TDEE and goal-based targets (Lose / Maintain / Build)
- **Premium Subscription** — Unlimited AI scans, exports, advanced goals (RevenueCat gated)

---

## Screens

| Screen | Description |
|---|---|
| **Splash** | Brand intro with dev bypass |
| **Login / Signup** | Supabase OAuth + OTP |
| **Onboarding** | 4-step wizard: age, gender, weight, height, goal, activity level |
| **Dashboard** | Macro rings, calorie dial, meal timeline, water tracker, streak badge |
| **Camera** | Live webcam or file upload for food scanning |
| **AI Result** | Nutritional breakdown with confidence scores and coaching tips |
| **Diary** | Meal timeline by time slot with date navigation |
| **Analytics** | Weekly charts, weight trends, averages |
| **Profile / Settings** | Edit biometrics, toggle reminders, streak tools |
| **Premium** | Subscription tiers and upgrade CTA |

---

## Tech Stack

| Layer | Package |
|---|---|
| Framework | Expo SDK ~55 |
| Runtime | React Native 0.83.4 |
| Language | TypeScript ~5.9 |
| Styling | Tailwind CSS (nativewind) |
| Auth + DB | Supabase |
| Data Fetching | TanStack React Query |
| Subscriptions | RevenueCat |
| Error Tracking | Sentry |
| Analytics | PostHog |
| Animations | react-native-reanimated |
| SVG | react-native-svg |
| Icons | lucide-react-native |

---

## Getting Started

### Prerequisites

- Node.js 20 LTS
- Expo CLI: `npm install -g expo-cli`
- Supabase CLI
- Docker Desktop (for local Supabase)

### Installation

```bash
# Install dependencies
npm install

# Start Supabase locally
supabase start
supabase db reset

# Run the app
npx expo start
```

Press `a` for Android emulator, `i` for iOS simulator, or scan the QR code with Expo Go.

---

## Project Structure

```
src/
  components/
    ui/              # Reusable UI primitives
    MacroRings.tsx   # Animated SVG macro progress
    Onboarding.tsx   # 4-step onboarding wizard
    Scanner.tsx      # Camera + AI analysis
    SearchFood.tsx   # Food search and logging
    HistoryStats.tsx # Weekly analytics
    Subscription.tsx # Premium paywall
    ProfileSettings.tsx
  App.tsx            # Root app with navigation
  types.ts           # TypeScript interfaces
  data/
    foodDatabase.ts  # Search corpus
    mockData.ts      # Placeholder data

docs/
  product-spec.md    # Feature and screen specs
  database-plan.md   # Supabase schema design
  master_prompt.md   # Original build prompt
  cal-ai-migration-plan.md

ai-logs/
  full-AI-USER-conversation.md
```

---

## Database Schema

Core Supabase tables:

| Table | Purpose |
|---|---|
| `profiles` | User biometrics, BMR, targets, streaks |
| `meals` | Meal entries by type and date |
| `meal_items` | Individual food items with macros |
| `daily_logs` | Hydration and weight per day |
| `foods` | Searchable food corpus (500+ items) |

All tables have Row Level Security (RLS) enabled. See `docs/database-plan.md` for full schema.

---

## Scripts

```bash
npm run typecheck   # TypeScript validation
npm test            # Run test suite
npx expo start      # Development server
supabase db reset   # Reset local database
```

---

## License

MIT
