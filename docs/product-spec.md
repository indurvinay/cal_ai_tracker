# Product Specification — CalTrack AI

## 1. Key Product Features

| # | Feature | Description |
|---|---|---|
| 1 | **Authentication** | Supabase OAuth + OTP. Secure sign-up, local-first sessions, auto profile bootstrap. |
| 2 | **AI Food Recognition** | Camera/upload → AI vision analysis → calorie & macro breakdown per meal. |
| 3 | **Meal Diary** | Segmented daily logs: Breakfast, Lunch, Dinner, Snack. Add/delete items inline. |
| 4 | **Macro Rings** | Animated SVG concentric rings (Protein / Carbs / Fat) with counter animation on load. |
| 5 | **Analytics** | Weekly stacked bar chart (calories + macros), weight trend line, averages & milestones. |
| 6 | **Goals** | Mifflin-St Jeor BMR + TDEE calculation. Goal types: Lose / Maintain / Build. |
| 7 | **Streaks** | Consecutive logging flame counter with milestone tracking. |
| 8 | **Smart Reminders** | Browser notifications for Breakfast / Lunch / Dinner if meals are not logged. |
| 9 | **Daily Reflection** | Mood/energy journal per day with quick-tag chips. |
| 10 | **Premium Subscription** | RevenueCat entitlement gate (`premium`) for unlimited scans, exports, advanced goals. |

---

## 2. Screens

| Screen | Navigation | Purpose |
|---|---|---|
| Splash | Public | Brand intro, quick dev bypass |
| Login / Signup | Public | Email + Google/Apple OAuth |
| Onboarding | Auth | 4-step wizard: age, gender, weight, height, goal, activity, BMR result |
| Dashboard | Tabs | Macro rings, calorie dial, meal timeline, water tracker, quick add, streak badge |
| Camera | Tabs | Live webcam or file upload; drag-and-drop supported |
| AI Result | Scanner flow | Parsed foods, portion, calories, macros, confidence, coaching tips |
| Diary | Tabs | Breakfast/Lunch/Dinner/Snack detail view with date navigation |
| Analytics (Stats) | Tabs | Weekly charts, weight log, export (premium gated) |
| Profile / Settings | Tabs | Edit biometrics, toggle reminders, streak simulator, reset data |
| Premium | Tabs | Subscription tiers, features comparison, upgrade CTA |

---

## 3. Database Architecture (Supabase PostgreSQL)

### Tables

| Table | Key Columns | Notes |
|---|---|---|
| `profiles` | `id` → auth.users, `daily_calorie_target`, `daily_protein_target`, `daily_carbs_target`, `daily_fat_target`, `goal`, `activity_level`, `streak_current`, `streak_longest`, `streak_last_date`, `onboarding_completed`, `scans_today`, `scans_last_reset` | Auto-created on signup via trigger |
| `meals` | `user_id`, `meal_type` (enum), `meal_date`, `total_calories`, `total_protein`, `total_carbs`, `total_fat`, `deleted_at` | RLS: user-scoped |
| `meal_items` | `meal_id` → meals, `name`, `portion`, `calories`, `protein`, `carbs`, `fat`, `source` (enum), `image_uri`, `deleted_at` | Cascades with parent meal |
| `daily_logs` | `user_id`, `log_date` (unique), `water_intake_ml`, `recorded_weight_kg` | One row per user per day |
| `foods` | `name`, `serving`, `calories`, `protein`, `carbs`, `fat`, `category` (enum) | Public-read corpus for search |

### Enums
- `meal_type`: `breakfast`, `lunch`, `dinner`, `snack`
- `source`: `ai_scan`, `barcode`, `manual`, `search`
- `category`: `protein`, `grains`, `vegetables`, `fruits`, `dairy`, `snacks`, `beverages`, `other`

### Security
- **RLS enabled** on `profiles`, `meals`, `meal_items`, `daily_logs`
- Users may access only own records
- `foods` readable by all (public search corpus)
- Indexes: `meals(user_id, meal_date)`, `meal_items(meal_id)`, `foods(name)`

---

## 4. Technical Stack

| Layer | Package |
|---|---|
| Framework | Expo SDK ~55 with expo-router |
| Runtime | React Native (Web build via Vite) |
| Language | TypeScript ~5.9 |
| Styling | Tailwind CSS (nativewind) |
| Auth + DB | Supabase (@supabase/supabase-js) |
| Data Fetching | TanStack React Query |
| Subscriptions | RevenueCat (react-native-purchases) |
| Error Tracking | Sentry |
| Analytics | PostHog |
| Animations | react-native-reanimated |
| SVG | react-native-svg |
| Icons | lucide-react-native |
| Camera (Web) | HTML5 getUserMedia via Scanner component |

---

## 5. Design System

| Token | Value |
|---|---|
| Accent | `#FF6B6B` (Coral Red) |
| Background | `#0D0D0D` |
| Surface | `#1A1A1A` |
| Surface Elevated | `#242424` |
| Border | `#2A2A2A` |
| Text Primary | `#FFFFFF` |
| Text Secondary | `#9CA3AF` |
| Success | `#10B981` |
| Protein Ring | `#3B82F6` |
| Carbs Ring | `#F59E0B` |
| Fat Ring | `#EF4444` |

---

## 6. BMR Calculation (Mifflin-St Jeor)

```
BMR (Men)   = 10 × weight_kg + 6.25 × height_cm − 5 × age + 5
BMR (Women) = 10 × weight_kg + 6.25 × height_cm − 5 × age − 161
```

TDEE = BMR × Activity Multiplier (1.2 / 1.375 / 1.55 / 1.725)

| Goal | Multiplier |
|---|---|
| Lose | TDEE − 500 kcal |
| Maintain | TDEE |
| Build | TDEE + 300 kcal |

Macro split: **30% Protein / 40% Carbs / 30% Fat**

---

## 7. Running the Project

```bash
npm install
npx expo start
```

For Supabase locally:
```bash
supabase start
supabase db reset
```

> Note: Expo camera packages (`expo-camera`, `expo-image-picker`) are React Native-only. The web build uses native HTML5 getUserMedia for camera access.
