# 8x React Native Template — Architecture Analysis

## What Each Folder Does

### `app/` — Screens & Navigation
Expo Router file-based routing. Every `.tsx` file is a screen. Folders with parentheses `(auth)`, `(onboarding)`, `(tabs)` are route groups that don't appear in the URL.

| Path | Purpose |
|---|---|
| `_layout.tsx` | Root layout — wraps entire app in providers (Query, Auth, Toast, Subscription). Handles 3-zone auth guard. |
| `index.tsx` | Public landing page — shown when user is not authenticated |
| `(auth)/login.tsx` | Login screen — OTP email + Google/Apple OAuth buttons |
| `(onboarding)/index.tsx` | One-step display name capture — runs once after first login |
| `(tabs)/_layout.tsx` | Tab bar configuration — defines all bottom tabs |
| `(tabs)/index.tsx` | Home tab — stats, recent items, activity feed |
| `(tabs)/explore.tsx` | Search + filter all items |
| `(tabs)/activity.tsx` | Notifications with read/unread state |
| `(tabs)/profile.tsx` | Profile screen, subscription badge, sign out |
| `detail/[id].tsx` | Dynamic route — item detail with tasks, metrics, status |
| `upgrade.tsx` | RevenueCat paywall — monthly/yearly packages, restore, promo redeem |
| `settings.tsx` | Preferences screen — toggles persisted to AsyncStorage |
| `support.tsx` | FAQ accordion + contact links |
| `privacy.tsx` | Privacy policy placeholder |
| `terms.tsx` | Terms of service placeholder |

### `components/` — Reusable UI
| Path | Purpose |
|---|---|
| `ui/Text.tsx` | Drop-in replacement for RN `Text` — auto-applies Inter font, fixes Android fontWeight bug |
| `ui/Button.tsx` | 5 variants: primary, secondary, outline, ghost, destructive |
| `ui/Card.tsx` | Generic surface card with consistent padding/border |
| `ui/AppModal.tsx` | Bottom-sheet modal (AlertModal + ActionSheet). Replaces ALL center popups |
| `ui/StatusBadge.tsx` | Status pill — active/pending/archived with color mapping |
| `ui/SettingsRow.tsx` | Icon + label row for settings/profile lists |
| `ui/TextInputField.tsx` | Styled text input with optional label + error state |
| `TabBar.tsx` | Custom animated bottom tab bar |
| `OfflineBanner.tsx` | Slides down mid-session when network disconnects |
| `OfflineOverlay.tsx` | Full-screen block shown when app launches while offline |

### `hooks/` — Data Fetching
Every hook uses TanStack Query v5 with `placeholderData` from `lib/mockData.ts`. Screens never flash empty.

| Hook | Purpose |
|---|---|
| `useItems.ts` | Items list + single item + item tasks. Uses `rowToItem()` snake_case→camelCase transformer |
| `useNotifications.ts` | User notifications, filtered by `user_id` |
| `useProfile.ts` | Authenticated user profile — full name, email, initials, plan type |
| `useActivityFeed.ts` | Activity feed with optional item filter |

**Pattern:** Each hook returns `{ data, isLoading, error, refetch }` from `useQuery`. Queries auto-retry twice, cache for 30 seconds (staleTime), garbage collect after 5 minutes (gcTime).

### `lib/` — Core Utilities & Config
| File | Purpose |
|---|---|
| `constants.ts` | **Single source of truth for app identity** — `APP_NAME`, `APP_SCHEME`, `APP_TAGLINE`, `APP_SUPPORT_EMAIL`, `APP_DOCS_URL` |
| `theme.ts` | **59 color tokens** — change `ACCENT` hex to rebrand entire app. Includes `BG`, `SURFACE`, `TEXT_PRIMARY`, all semantic colors |
| `typography.ts` | Font weight → Inter family name mapping |
| `featureFlags.ts` | `useFeatureFlag('flag')` hook backed by PostHog |
| `queryClient.ts` | TanStack Query client with retry: 2, staleTime: 30s, gcTime: 5min |
| `supabase.ts` | Supabase client — reads from env vars. Gracefully degrades when unconfigured |
| `purchases.ts` | RevenueCat helpers — `getOfferings()`, `getCustomerInfo()`, `ENTITLEMENT_ID = 'premium'` |
| `analytics.ts` | PostHog wrapper with typed `EventName` union + `track()` function |
| `mockData.ts` | Placeholder data arrays — injected as `placeholderData` in hooks so screens always render instantly |
| `utils.ts` | Pure utility functions — `getInitials`, `formatDate`, `adjustBrightness`, `clamp`, `isValidEmail`, `formatRelativeDate` |
| `i18n.ts` | i18next initialization + language switching logic |

### `contexts/` — React Context Providers
| File | Purpose |
|---|---|
| `SubscriptionContext.tsx` | Provides `isPremium`, `purchase`, `restore`, `refresh` — available anywhere via `useSubscription()` |
| `ToastContext.tsx` | Provides `showToast(message, type)` — animated bottom toasts, 3s auto-dismiss |

### `supabase/` — Backend
| Path | Purpose |
|---|---|
| `migrations/*_init.sql` | Creates `profiles` table with RLS + auto-create trigger on signup |
| `migrations/*_app_domain.sql` | Creates `items`, `tasks`, `notifications`, `activity_feed` + RLS + soft deletes |
| `functions/revenuecat-webhook/` | Deno edge function — syncs `plan_type` on RevenueCat subscription events |

### `.github/workflows/` — CI/CD
| File | Purpose |
|---|---|
| `ci.yml` | Runs `npm ci`, `npm run typecheck`, `npm test` on every push/PR to main |

### `__tests__/` — Testing
| File | Purpose |
|---|---|
| `utils.test.ts` | 14 passing utility tests — `getInitials`, `clamp`, `isValidEmail`, `adjustBrightness`, `formatRelativeDate` |

---

## What You Can Reuse (Keep As-Is)

These parts of the template are production-ready and require **zero changes** for your CalTrack AI app:

### Infrastructure (copy as-is)
- **Supabase auth flow** — 3-zone guard (public → onboarding → authenticated) works perfectly
- **TanStack Query setup** — `queryClient.ts` retry, staleTime, gcTime config is solid
- **Toast system** — `ToastContext` + `useToast()` is polished and plug-and-play
- **Bottom sheet modals** — `AppModal` slide-up pattern is the right UX choice
- **Offline handling** — `OfflineBanner` + `OfflineOverlay` handles both mid-session and launch-offline cases
- **RevenueCat scaffolding** — `purchases.ts`, `SubscriptionContext`, paywall screen all wired
- **RevenueCat webhook** — Supabase edge function syncs subscription state
- **Deep linking** — Android intent filters + iOS associated domains scaffold in `app.json`
- **CI/CD** — GitHub Actions workflow works as-is
- **Jest config** — `jest.config.js` with `moduleNameMapper` for `@/*` alias is correct
- **AsyncStorage settings** — `settings.tsx` persistence pattern works for any toggle preferences
- **Expo splash + icons** — Asset loading pattern is correct
- **i18n setup** — `i18next` config + `react-i18next` provider pattern is solid

### UI Components (extend, don't rewrite)
- `components/ui/Button.tsx` — Already has 5 variants. Use `variant="primary"` for CTAs
- `components/ui/Card.tsx` — Generic surface, use everywhere
- `components/ui/Text.tsx` — Drop-in RN Text replacement, always use instead of raw `Text`
- `components/ui/TextInputField.tsx` — Use for all text inputs
- `components/ui/SettingsRow.tsx` — Use for all icon+label rows in settings/profile
- `components/ui/StatusBadge.tsx` — Use for any status pill

### Hooks Pattern (follow the same shape)
- `useProfile.ts` — Shows how to fetch auth user + profiles table, handle placeholderData
- `useItems.ts` — Shows the `rowToItem()` transformer pattern for snake_case→camelCase
- `useNotifications.ts` — Shows filtering by `user_id` with placeholderData

### Code Conventions (follow strictly)
- **No comments** in code files
- **No `Alert.alert()`** — use `AppModal` bottom sheet
- **No hardcoded colors** — import from `lib/theme.ts`
- **`placeholderData`** in every query — screens never flash empty
- **`track()`** analytics calls on screen mount
- **`useToast()`** for all user feedback

---

## What You Need to Replace

### Branding (1 hour)
| File | Replace |
|---|---|
| `lib/theme.ts` | Change `ACCENT = '#6366f1'` → `'#FF6B6B'`. Update all derived `ACCENT_*` values |
| `tailwind.config.js` | Change `accent: '#6366f1'` → `'#FF6B6B'` |
| `lib/constants.ts` | Change `APP_NAME`, `APP_TAGLINE`, `APP_SCHEME`, `APP_SUPPORT_EMAIL`, `APP_DOCS_URL` |
| `app.json` | Change `name`, `slug`, `scheme`, `bundleIdentifier`, `package`, `owner`, `extra.eas.projectId` |
| `assets/` | Replace all 4 icons (icon.png, splash-icon.png, adaptive-icon.png, favicon.png) |

### Domain Logic (complete rewrite of screens)
| Current | Replace With |
|---|---|
| `app/(onboarding)/index.tsx` | 4-step lifestyle quiz + calorie calculator |
| `app/(tabs)/index.tsx` | Home screen with MacroRings + meal timeline |
| `app/(tabs)/explore.tsx` | Extend with food search + frequent foods + recent meals |
| `app/(tabs)/activity.tsx` | Keep structure, adapt for notifications |
| `app/(tabs)/profile.tsx` | Keep, add streak display |
| `app/detail/[id].tsx` | Delete or repurpose |

### New Screens To Create
| File | Purpose |
|---|---|
| `app/scanner.tsx` | Camera viewfinder → AI analysis → results → save flow |
| `app/diary/[date].tsx` | Daily food diary with collapsible meal sections |
| `app/(tabs)/stats.tsx` | Weekly bar chart + macro averages + export |

### New Components To Create
| File | Purpose |
|---|---|
| `components/ui/MacroRings.tsx` | Animated 3-ring SVG protein/carbs/fat progress |
| `components/ui/BarChart.tsx` | Weekly stacked bar chart (protein/carbs/fat segments) |
| `components/ui/MealCard.tsx` | Meal entry display card |
| `components/ui/FoodItemRow.tsx` | Individual food item with confidence indicator |
| `components/ui/OnboardingStep.tsx` | Reusable onboarding step with progress dots |
| `components/ui/GoalCard.tsx` | Selectable goal card (lose/maintain/build) |
| `components/ui/StreakBadge.tsx` | Animated streak flame/crown badge |
| `components/ui/CameraView.tsx` | Full-screen camera with capture overlay |
| `components/ui/AnalysisPreview.tsx` | Shimmer loading during AI analysis |
| `components/ui/FoodResultCard.tsx` | Detected food item in analysis results |

### New Hooks To Create
| File | Purpose |
|---|---|
| `hooks/useOnboarding.ts` | 4-step state management + calorie calculation |
| `hooks/useMeals.ts` | Meals CRUD — `useMeals(date)`, `useCreateMeal()`, `useDeleteMeal()` |
| `hooks/useFoodItems.ts` | Food items CRUD within meals |
| `hooks/useFoodScanner.ts` | AI image analysis hook with free tier gating |
| `hooks/useStats.ts` | Weekly aggregation — daily calories + macro averages |
| `hooks/useStreak.ts` | Streak calculation — increment/break/restore logic |
| `hooks/useGoals.ts` | Daily target calculation and progress |

### New Libraries To Add
| Package | Purpose |
|---|---|
| `react-native-svg` | Already in template — use for MacroRings + BarChart |
| `expo-haptics` | Already in template — use for tactile feedback |
| `expo-image-picker` | Already in template — use for camera/gallery |

### Database Schema Changes
| Current | Replace With |
|---|---|
| `supabase/migrations/*_init.sql` | Add columns: `goal`, `activity_level`, `daily_calorie_target`, `daily_protein_target`, `daily_carbs_target`, `daily_fat_target`, `onboarding_completed`, `streak_current`, `streak_longest`, `scans_today` |
| `supabase/migrations/*_app_domain.sql` | Delete existing `items/tasks/notifications/activity_feed` tables. Replace with `meals`, `food_items`, `foods` tables |
| New seed data needed | `foods` table needs 500+ entries covering all food categories |

### Files To Modify (not delete, extend)
| File | Changes |
|---|---|
| `app/(tabs)/_layout.tsx` | Add `stats` tab to tab bar |
| `app/_layout.tsx` | May need minor updates for new screen routes |
| `lib/analytics.ts` | Add 30+ new `EventName` union members |
| `lib/mockData.ts` | Replace placeholder data with meals, food items, weekly stats mocks |
| `lib/utils.ts` | Add `calculateTargets()`, `getStreakStatus()`, `getWeekStart()` helpers |
| `package.json` | Verify all needed deps present (they all are in current template) |
| `.github/workflows/ci.yml` | May add coverage reporting step |
| `README.md` | Rewrite for CalTrack AI project |

### Files To Delete
| File | Reason |
|---|---|
| `app/(tabs)/activity.tsx` | Replace with stats tab (or repurpose content) |
| `app/detail/[id].tsx` | Not needed for calorie tracker |
| `hooks/useItems.ts` | Replace with `useMeals.ts` + `useFoodItems.ts` |
| `hooks/useNotifications.ts` | Not needed (or repurpose for meal reminders) |
| `hooks/useActivityFeed.ts` | Not needed |
| `lib/mockData.ts` | Will rewrite with new mock data (keep file, replace content) |

---

## Decision Matrix: Reuse vs Replace

| Template Feature | Decision | Rationale |
|---|---|---|
| Expo Router + file-based routing | **REUSE** | Perfect for tab + stack navigation |
| Supabase auth + RLS | **REUSE** | Passwordless OTP + social login is solid |
| RevenueCat IAP | **REUSE** | Premium gating pattern is exactly what we need |
| TanStack Query + placeholderData | **REUSE** | Eliminates loading flash, proven pattern |
| Bottom sheet modals | **REUSE** | Better UX than center popups |
| Toast system | **REUSE** | Polished, animated, auto-dismiss |
| Offline banner + overlay | **REUSE** | Handles both mid-session and launch-offline |
| PostHog analytics | **REUSE** | Typed events + feature flags |
| AsyncStorage settings | **REUSE** | Persists user preferences |
| Deep linking scaffold | **REUSE** | App scheme + intent filters ready |
| CI/CD workflow | **REUSE** | Typecheck + tests on every push |
| Design system (59 tokens) | **REUSE** | Change 1 hex (`ACCENT`) to rebrand |
| Inter font auto-apply | **REUSE** | Works perfectly |
| NativeWind + Tailwind | **REUSE** | Styling approach is solid |
| 59 color constants | **REUSE** | Just change `ACCENT` value |
| Domain schema (items/tasks) | **REPLACE** | Wrong domain — replace with meals/food_items/foods |
| Home screen (items list) | **REPLACE** | Needs MacroRings + meal timeline |
| Onboarding (name capture) | **REPLACE** | Needs 4-step quiz + calorie math |
| Search screen (items) | **EXTEND** | Add food search + frequent foods |
| Mock data (items) | **REPLACE** | Need meals, food items, weekly stats mocks |
| Profile screen | **REUSE + EXTEND** | Add streak display |
| Settings screen | **REUSE AS-IS** | Works for calorie tracker too |
| Support screen | **REUSE AS-IS** | Generic FAQ + contact |
| Paywall screen | **REUSE AS-IS** | RevenueCat wired, just update feature list text |

---

## Key Architectural Patterns to Preserve

These patterns from the template are critical — do NOT deviate:

### 1. placeholderData in Every Query
Screens NEVER show loading spinners unnecessarily. Mock data renders instantly, then swaps to real data when Supabase responds.


### 2. snake_case → camelCase Transforms
Supabase returns created_at, updated_at, user_id. TS types use createdAt, updatedAt, userId. Every hook has a rowToX() transformer.


### 3. Bottom Sheet Only Modals
NO Alert.alert(). NO Prompt.alert(). NO center popups. ALL user-facing confirmations use AppModal from components/ui/AppModal.tsx.


### 4. Theme Token System
ONE ACCENT hex in lib/theme.ts drives all accent colors. Derived values: ACCENT_LIGHT, ACCENT_DIM, ACCENT_BORDER, ACCENT_GLOW. Also in tailwind.config.js.


### 5. Auth Routing Guard
Stack.Protected in app/_layout.tsx handles all navigation. Three zones: public (landing) → onboarding (first login) → authenticated (tabs). No manual router.replace() needed.


### 6. Subscription Gate Pattern
Every premium screen does: const { isPremium } = useSubscription() then if (!isPremium) return router.replace('/upgrade')


---

## What the Template Gives You for Free

- Complete auth infrastructure (OTP + Google + Apple)
- RevenueCat IAP fully wired (products, offerings, webhook)
- 59-token dark-mode design system
- TanStack Query with retry + caching
- PostHog analytics + feature flags
- Toast notification system
- Bottom sheet modal system
- Offline detection + UI
- CI/CD pipeline (typecheck + tests)
- Jest test infrastructure
- i18n scaffolding
- Deep linking setup
- Safe area + gesture handling

## What You Must Build

- 4 new screens (scanner, diary, stats, enhanced onboarding)
- 10 new components (MacroRings, BarChart, MealCard, FoodItemRow, GoalCard, StreakBadge, CameraView, AnalysisPreview, FoodResultCard, OnboardingStep)
- 7 new hooks (useOnboarding, useMeals, useFoodItems, useFoodScanner, useStats, useStreak, useGoals)
- New Supabase schema (meals, food_items, foods tables + 500+ seed data)
- AI service layer (mock + GPT-4o architecture)
- Streak calculation engine
- Calorie/macro math engine (Mifflin-St Jeor)
- Haptic feedback map
- Full analytics event taxonomy (30+ events)

---

## Estimated Build Time with AI Agent

| Phase | Time | Dependencies |
|---|---|---|
| 0. Pre-flight | 30 min | Star repo + ai-logs/ |
| 1. Branding | 1 hr | — |
| 2. Database | 1 hr | Phase 1 |
| 3. Onboarding | 2-3 hr | Phase 2 |
| 4. Scanner + AI | 3-4 hr | Phase 2 |
| 5. Home Screen | 2-3 hr | Phase 3, 4 |
| 6. Diary | 2 hr | Phase 5 |
| 7. Stats + Streaks | 2-3 hr | Phase 6 |
| 8. Polish | 2 hr | Phase 7 |
| 9. Tests | 1 hr | Phase 8 |
| 10. Submission | 2 hr | Phase 9 |
| **Total** | **19-24 hours** | Sequential |

The template eliminates ~60% of boilerplate. You're building 5 net-new screens + components, not the entire app from scratch.