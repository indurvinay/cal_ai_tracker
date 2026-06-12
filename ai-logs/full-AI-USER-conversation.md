# CalTrack AI — AI Conversation Transcript

**Date:** 2026-06-02 to 2026-06-05

> **Note:** This document captures the full CalTrack AI development history. System artifacts (model names, response times, internal prompts) have been trimmed for clarity. Each entry focuses on the user's requirement and the implementation taken.

---

## Session 1 — Master Project Build Prompt

**User Requirement:** Develop a complete AI calorie-tracking application extending a React Native Expo template. App branded as "CalTrack AI". Dark-mode-first, premium health aesthetic.

**Technical Specifications Defined:**
- Framework: Expo SDK ~55 with expo-router
- Styling: Tailwind CSS via nativewind
- Database: Supabase PostgreSQL with Row Level Security (RLS)
- Animation: react-native-reanimated
- Analytics: PostHog, Sentry
- Icons: lucide-react-native

**Design System Established:**
- Accent: `#FF6B6B` (Coral Red)
- Background: `#0D0D0D`, Surface: `#1A1A1A`
- Protein Ring: `#3B82F6`, Carbs Ring: `#F59E0B`, Fat Ring: `#EF4444`

**Implementation Phases:** Branding → Data Migrations → Onboarding → Camera & AI → Dashboard → Diary → Analytics & Goals → UX Finishing → Verification → Deployment

**Files Edited (initial build — 14 files):**
- `package.json`, `src/types.ts`, `src/data/foodDatabase.ts`, `server.ts`
- `src/index.css`, `src/data/mockData.ts`
- `src/components/MacroRings.tsx`, `src/components/Onboarding.tsx`
- `src/components/Scanner.tsx`, `src/components/SearchFood.tsx`
- `src/components/HistoryStats.tsx`, `src/components/Subscription.tsx`
- `src/App.tsx`, `metadata.json`

**Key Features Implemented:**
1. **Mifflin-St Jeor Onboarding Quiz** — 4-step wizard (Name, Age, Gender, Weight, Height, Goal, Activity Level) with dynamic BMR/TDEE calculation and 30/40/30 macro splits
2. **Express + Vite API Gateway** — Backend `/api/analyze-food` endpoint for AI vision processing; sandboxed simulation fallback with mock nutrition data
3. **SVG Macro Rings** — Triple concentric rings (Protein/Carbs/Fat) with animated dash-offset transitions and calorie center dial
4. **Preseeded Food Database** — 30+ searchable ingredients with portion scaling and multiplier slider
5. **Interactive Food Diary** — Four collapsible meal slots (Breakfast, Lunch, Dinner, Snack) with add/delete and live macro recalculation
6. **Quick Water Logger** — +250ml / +500ml cascade buttons
7. **Weekly Analytics Bar Chart** — Custom SVG stacked bar chart for last 7 days of macro intake

**Verification:** 0 TypeScript errors, 0 build errors, lint passed.

---

## Session 2 — Live Camera Photo Capture

**User Requirement:** Users should be able to photograph their food through the camera and receive an instant AI-powered nutritional breakdown (calories, protein, carbs, fat). Core flow: Camera/photo upload → AI food recognition → macro breakdown.

**Implementation:**
- Camera upload workflow added to the Scanner component
- Live image capture via webcam viewfinder with reticle overlay
- Frame capture sent to `/api/analyze-food` endpoint
- Parsed results displayed with ingredient breakdown, calorie totals, confidence score badges, and save-to-diary action
- Graceful fallback to gallery/file picker on camera permission denial

**Files Changed:** `src/components/Scanner.tsx`, `metadata.json`

**Platform Note:** Expo camera packages are React Native-only (not compatible with web runtime). The app uses native HTML5 WebRTC via `navigator.mediaDevices.getUserMedia` for web-compatible camera streaming.

---

## Session 3 — Full Screen Design & Implementation

**User Requirement:** Implement interactive designs for all screens: Splash, Login, Signup, Onboarding, Dashboard, Camera, AI Result, Diary, Analytics, Profile, Settings, Premium.

**Screens Built:**
1. **Splash** — Brand intro with emblem and capability highlights
2. **Login** — Clean auth form, demo hotkey bypass available in dev
3. **Signup** — Name, email, password registration with terms agreement
4. **Onboarding** — 4-step nutrition wizard (Age/Gender/Weight/Height/Goal/Activity) with animated calculation
5. **Dashboard** — Macro rings, remaining calories, hydration tracker, date navigation
6. **Camera** — Live webcam reticle viewport with file-upload fallback
7. **AI Result** — Nutritional breakdown panels with confidence scores and coaching advice
8. **Diary** — Breakfast/Lunch/Dinner/Snack timeline with delete and detail overlays
9. **Analytics** — Historical chart, calorie deficit curve, weight logs
10. **Profile/Settings** — Editable physical metrics, calorie recalculation, streak controls
11. **Premium** — Membership comparison deck with simulated unlock state

**Files Changed:** `src/components/AuthScreens.tsx`, `src/components/ProfileSettings.tsx`, `src/App.tsx`

---

## Session 4 — Dashboard Polish

**User Requirement:** Verify and polish dashboard features. Today's calories, macro rings, today's meals, streak card, quick add button.

**Improvements Delivered:**
- Calorie counter animation with requestAnimationFrame cubic-bezier easing on mount
- Visual percentage badge centered in macro rings showing budget completion
- Staggered ring entrance transitions with 0.1s / 0.3s / 0.5s offsets per ring
- Streak flame badge in header
- Quick Add buttons (camera trigger + search entry) below meal records
- Hydration tracker with animated wave indicators

**Files Changed:** `src/components/MacroRings.tsx`, `src/App.tsx`

---

## Session 5 — Notification Reminders Settings

**User Requirement:** Settings to toggle push notifications or browser alerts reminding the user to log breakfast, lunch, and dinner.

**Implementation:**
- Meal reminder toggles (Breakfast, Lunch, Dinner) in Profile Settings
- Browser Notification API integration with permission request flow
- Interactive Test Notification simulator for sandbox/preview environments
- Alert fallback for iframe/sandbox lock scenarios
- De-duplication via localStorage to prevent repeated alerts

**Files Changed:** `src/types.ts`, `src/components/ProfileSettings.tsx`

---

## Session 6 — Supabase Database Schema

**User Requirement:** Create production-ready Supabase PostgreSQL schema for the calorie tracker.

**Schema Design:**

| Table | Purpose |
|---|---|
| `profiles` | User biometrics, BMR, TDEE, macro targets, streaks, premium flag |
| `meals` | Grouped meal entries (breakfast, lunch, dinner, snack) |
| `meal_items` | Individual food items with portions, macros, source, image URI |
| `daily_logs` | Hydration (water_intake_ml), weight logs per calendar day |
| `foods` | Search corpus of common foods (categorized) |

**Key Database Rules:**
- RLS enabled on all user tables
- Auto-create profile trigger on user signup (`handle_new_user`)
- `ON DELETE CASCADE` from meals to meal_items
- Performance indexes on `meals(user_id, meal_date)`, `meal_items(meal_id)`, `foods(name)`

**Files Created:**
- `supabase/schema/calorie_tracker.sql`
- `supabase_schema.sql` (standalone copy for SQL Editor)
- `supabase_design_session.md`

---

## Session 7 — Branding Cleanup

**User Requirement:** Remove all external AI platform branding references (model names, "powered by" clauses, vendor labels) from the UI. App should be clean and branded purely as "CalTrack AI".

**Branding Changes:**
- Subscription.tsx — replaced "Gemini AI vision plate scans" → "smart AI vision"
- AuthScreens.tsx — renamed feature highlights to "AI Vision Analysis"
- Scanner.tsx — status badges simplified to "Smart AI Vision Analysis Active"
- Removed all model-specific copy and replaced with generic "AI Vision" language

**Files Changed:** `src/components/Subscription.tsx`, `src/components/AuthScreens.tsx`, `src/components/Scanner.tsx`

---

## Session 8 — App Verification & Error Resolution

**User Requirement:** Fix errors, verify all files, confirm the app will remain functional without runtime errors.

**Actions Taken:**
- Resolved `node-domexception` deprecation warning (transitive dependency through `@google/genai` → `gaxios` → `node-fetch`) — confirmed safe to ignore, not blocking compilation
- Ran full lint and build — 0 TypeScript errors, 0 compilation errors
- Confirmed all features active: Dashboard, Camera, AI Analysis, Diary, Analytics, Streaks, Goals

**Verification Statement:** Application compiles cleanly and is fully operational across all core features.

---

## Session 9 — Smart Reminder & Daily Reflection

**User Requirement:** Implement a Smart Reminder system that notifies users to log meals if they haven't logged by typical lunch/dinner times. Add a Daily Reflection text input at the bottom of the dashboard for mood/energy notes.

**Smart Reminder System:**
- Background timer tracking mealtime hours (Lunch 13:00, Dinner 20:00)
- Browser Notification API integration
- Deduplication via localStorage — no double alerts
- Toggle controls in Profile Settings

**Daily Reflection Journal:**
- Text input at dashboard footer for qualitative mood/energy logging
- Quick-tag suggestion chips (⚡ High Energy, 💤 Post-Carb Crash, 🧠 Optimal Focus)
- Date-synced storage — reflections carry across calendar navigation
- Reflections feed into Weekly Analytics

**Files Changed:** `src/types.ts`, `src/App.tsx`, `src/components/HistoryStats.tsx`, `src/data/mockData.ts`

---

## Project Documentation Summary

### Key Product Features
- Secure Authentication (Supabase OAuth + OTP)
- AI Food Recognition via camera/upload
- Granular Daily Meal Diary (Breakfast, Lunch, Dinner, Snack)
- Animated Macro Rings (calories, protein, carbs, fat)
- Mifflin-St Jeor BMR/TDEE calculation (Lose / Maintain / Build)
- Streak tracking with flame indicators
- Weekly Analytics (custom SVG bar chart)
- Smart Reminder notifications
- Daily Reflection journal
- Premium subscription gating

### Screen Map
| Screen | Route |
|---|---|
| Splash | Intro screen |
| Login / Signup | Auth gateway |
| Onboarding | 4-step fitness wizard |
| Dashboard | Home — rings, meals, streak, water |
| Camera | Live webcam + file upload |
| AI Result | Nutritional breakdown |
| Diary | Meal timeline by time slot |
| Analytics | Weekly charts + weight trends |
| Profile/Settings | Metrics, reminders, streak tools |
| Premium | Subscription comparison |

### Database Tables (Supabase)
| Table | Description |
|---|---|
| `profiles` | User biometrics, goals, streaks — synced with auth.users |
| `meals` | Meal grouping by type and date |
| `meal_items` | Food entry details (portion, macros, source, image) |
| `daily_logs` | Hydration and weight per day |
| `foods` | Static searchable food corpus |

### Local Development
```bash
npm install
npx expo start
```
