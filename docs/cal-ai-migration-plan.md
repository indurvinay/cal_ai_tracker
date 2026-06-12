# Cal AI Feature Migration Plan

Date: 2026-06-03

## Entity Mapping

### Existing Template Entities → Cal AI Entities

| Template Entity | Cal AI Entity | Status |
|-----------------|---------------|--------|
| `profiles` | `profiles` | EXTEND (keep + add fields) |
| `items` | `NOT USED` | DELETE (no equivalent) |
| `tasks` | `NOT USED` | DELETE (no equivalent) |
| `activity_feed` | `NOT USED` | DELETE (no equivalent) |
| `notifications` | `NOT USED` | DELETE (no equivalent) |

### New Cal AI Entities

| Entity | Description | Table Dependency |
|--------|-------------|-----------------|
| `meals` | Breakfast/lunch/dinner/snack entries | meals |
| `meal_items` | Individual food items with nutrition | meal_items |
| `daily_goals` | Daily calorie/macro targets | goals |
| `streaks` | Consecutive logging counter | streaks |
| `weight_logs` | Weight tracking history | NEW TABLE REQUIRED |

---

## 1. Files to Modify

### Database Layer
- **`supabase/migrations/20260602000000_calorie_tracker.sql`** (NEW)
  - Already created: meals, meal_items, goals, streaks tables
  - Add: weight_logs table, daily_logs table

- **`lib/mockData.ts`**
  - Replace `itemSummaries`, `taskItems`, `activityItems`, `notificationItems` with:
    - `mockMeals` (array of daily meals)
    - `mockMealItems` (array of food items)
    - `mockGoals` (array of user goals)
    - `mockStreaks` (streak state)
    - `mockWeightLogs` (historical weight entries)

- **`hooks/useItems.ts`**
  - Rename to `hooks/useMeals.ts`
  - Replace `useItems()` with `useMeals()`, `useTodayMeals()`
  - Replace `useItemTasks()` with `useMealItems()`

- **`hooks/useActivityFeed.ts`**
  - Rename to `hooks/useWeightLogs.ts`
  - Replace activity queries with weight_logs queries

- **`hooks/useProfile.ts`**
  - Extend to include profile.calorie-related fields from profiles table

- **`lib/constants.ts`**
  - Update `APP_NAME` to "Cal AI" or "Calorie Tracker"
  - Add `APP_TAGLINE` related to calorie tracking

### Screen Layer
- **`app/(tabs)/index.tsx`** (Home/Dashboard)
  - Replace "Recent Items" section with "Today's Meals"
  - Replace "Quick Stats" cards with calorie/macro progress
  - Replace "Recent Activity" with meal history timeline
  - Integrate streak display with fire icon

- **`app/(tabs)/explore.tsx`**
  - Rename to `app/(tabs)/history.tsx` (meal history)
  - Show calendar view of past meals

- **`app/(tabs)/activity.tsx`**
  - Rename to `app/(tabs)/analytics.tsx` (calorie analytics)
  - Show weekly/monthly charts, weight trends

- **`app/(tabs)/profile.tsx`**
  - Extend with weight entry history
  - Add goal configuration
  - Show streak statistics

- **`app/(onboarding)/index.tsx`**
  - Extend with physical metrics (weight, height, birth_date)
  - Add activity level selection
  - Add daily calorie goal calculation/display

### New Screens Required
- **`app/(tabs)/add-meal.tsx`**
  - Meal type selector (breakfast/lunch/dinner/snack)
  - Food item entry form with gram/calorie inputs
  - Camera integration for food photos

- **`app/(tabs)/camera-scan.tsx`**
  - AI food recognition interface
  - Image capture and processing

- **`app/(tabs)/weight-entry.tsx`**
  - Weight logging form
  - Historical weight chart

---

## 2. Files to Keep

### Core Infrastructure (UNCHANGED)
- `lib/supabase.ts` - Supabase client (keep)
- `lib/queryClient.ts` - TanStack Query client (keep)
- `lib/theme.ts` - Theme tokens (keep, update ACCENT)
- `lib/analytics.ts` - PostHog analytics (keep, add events)
- `lib/featureFlags.ts` - Feature flags (keep)
- `lib/utils.ts` - Utility functions (keep)
- `lib/i18n.ts` - Internationalization (keep)
- `lib/purchases.ts` - RevenueCat (keep for premium)
- `lib/useNetworkStatus.ts` - Network status (keep)

### UI Components (KEEP ALL)
- `components/ui/Text.tsx` - Typography component
- `components/ui/Button.tsx` - Button variants
- `components/ui/Card.tsx` - Surface card
- `components/ui/TextInputField.tsx` - Input fields
- `components/ui/AppModal.tsx` - Bottom sheet modals
- `components/ui/StatusBadge.tsx` - Status pills (reusable for meal types)
- `components/ui/SettingsRow.tsx` - Settings list rows
- `components/OfflineBanner.tsx` - Offline indicator
- `components/OfflineOverlay.tsx` - Full offline screen

### Auth Layer (KEEP AS-IS)
- `app/(auth)/login.tsx` - Passwordless + OAuth
- `app/(auth)/_layout.tsx` - Auth layout
- `app/_layout.tsx` - Root layout with providers
- `supabase/migrations/20260101000000_init.sql` - Profiles + trigger
- `supabase/functions/revenuecat-webhook/index.ts` - Subscription sync

### Context Layer (KEEP AS-IS)
- `contexts/ToastContext.tsx` - Toast system
- `contexts/SubscriptionContext.tsx` - Premium state

---

## 3. Files to Delete

### Template-Specific (NOT USED IN CAL AI)
- `hooks/useItems.ts` → becomes `hooks/useMeals.ts`
- `hooks/useActivityFeed.ts` → becomes `hooks/useWeightLogs.ts`
- `hooks/useNotifications.ts` → not needed
- `supabase/migrations/20260418000000_app_domain.sql` - items/tasks/notifications schema

### Mock Data to Remove
Remove from `lib/mockData.ts`:
- `ItemSummary`, `TaskItem`, `ActivityItem`, `NotificationItem` types
- `itemSummaries`, `taskItems`, `activityItems`, `notificationItems` arrays
- `insightCards` → replace with calorie insight data
- All related helper functions (`getItemById`, `getItemTasks`, `statusLabel`)

---

## 4. Folder Structure Changes

### Current Structure → Target Structure

```
template-mobile/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx      → home dashboard (calorie progress)
│   │   ├── add-meal.tsx   → NEW: meal logging screen
│   │   ├── camera-scan.tsx  → NEW: AI food recognition
│   │   ├── history.tsx    → RENAMED: explore.tsx → meal history
│   │   ├── analytics.tsx  → RENAMED: activity.tsx → calorie analytics
│   │   ├── weight-entry.tsx → NEW: weight logging
│   │   ├── profile.tsx    → extend with weight history
│   │   └── _layout.tsx    → KEEP
│   ├── (auth)/            → KEEP AS-IS
│   ├── (onboarding)/      → EXTEND with metrics
│   ├── upgrade.tsx        → KEEP (premium features)
│   ├── settings.tsx       → KEEP
│   ├── support.tsx        → KEEP
│   └── _layout.tsx        → KEEP
├── components/ui/           → KEEP ALL
├── contexts/              → KEEP AS-IS
├── hooks/
│   ├── useMeals.ts        → RENAMED: useItems.ts
│   ├── useMealItems.ts    → RENAMED: useTasks.ts → meal items
│   ├── useWeightLogs.ts   → NEW: weight history hook
│   └── useProfile.ts      → EXTEND: add calorie fields
├── lib/
│   ├── mockData.ts        → REPLACE: add meal/goals/weight mocks
│   └── [other files]      → KEEP AS-IS
├── supabase/
│   ├── migrations/
│   │   ├── 20260101000000_init.sql     → KEEP (profiles)
│   │   ├── 20260602000000_calorie_tracker.sql → NEW (meals/meal_items/goals/streaks)
│   │   └── 20260418000000_app_domain.sql → DELETE (items/tasks)
│   └── functions/
│       └── revenuecat-webhook/ → KEEP AS-IS
└── __tests__/            → KEEP
```

---

## 5. Database Tables Required

### Existing Tables (KEEP + EXTEND)
| Table | Action | Notes |
|-------|--------|-------|
| `profiles` | Extend | Add: daily_calorie_goal, weight_kg, height_cm, birth_date, activity_level |

### New Tables (REQUIRED)
| Table | Purpose | Key Columns | RLS |
|-------|---------|-------------|-----|
| `meals` | Meal entries by date/type | user_id, meal_type, logged_at | Yes |
| `meal_items` | Individual food items | meal_id, user_id, name, grams, calories | Yes |
| `goals` | User calorie/macro targets | user_id, target_calories, goal_type, status | Yes |
| `streaks` | Logging streak tracking | user_id, current_streak, longest_streak | Yes |
| `weight_logs` | Historical weight entries | user_id, weight_kg, logged_at | Yes |

### Tables to Remove
| Table | Reason |
|-------|--------|
| `items` | Not applicable to calorie tracking |
| `tasks` | Not applicable to calorie tracking |
| `activity_feed` | Not applicable to calorie tracking |
| `notifications` | Not applicable to calorie tracking |

---

## Migration Order

1. **Phase 1**: Database
   - Apply `20260602000000_calorie_tracker.sql` migration
   - Extend profiles table via ALTER TABLE

2. **Phase 2**: Hooks
   - Create `useMeals.ts` and `useMealItems.ts`
   - Update `mockData.ts` with calorie mock data

3. **Phase 3**: Screens
   - Modify home dashboard for calorie display
   - Add meal logging screens
   - Rename/rework history and analytics tabs

4. **Phase 4**: Cleanup
   - Delete unused hooks and migrations
   - Remove template-specific mock data