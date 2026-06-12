# CalTrack AI — Feature Specification

## Must-Have Features

### 1. Auth

| Feature | Description |
|---|---|
| Email OTP | Passwordless one-time passcode login via Supabase |
| Google OAuth | Sign in with Google button wired to Supabase Auth |
| Apple OAuth | Sign in with Apple button wired to Supabase Auth |
| Session persistence | Auto-login on app restart via Supabase session |
| Onboarding guard | 3-zone auth routing: public → onboarding → authenticated |
| Profile creation | Auto-create profile row on first login via Supabase trigger |

**Implementation:**
- Uses existing Supabase auth from template
- `app/(auth)/login.tsx` with OTP + social buttons
- `app/(onboarding)/index.tsx` for 4-step lifestyle quiz
- Dev skip tap bypasses auth in development

---

### 2. Camera Upload

| Feature | Description |
|---|---|
| Live camera viewfinder | Full-screen camera with `expo-image-picker` |
| Flash toggle | Front/back camera + flash control |
| Gallery picker | Upload existing photos from device library |
| Capture button | Large centered white ring (72px outer, 56px inner) |
| Guide frame | White rectangle overlay showing suggested photo area |
| Haptic feedback | Medium impact on photo capture |
| Permission handling | Graceful fallback if camera denied |

**Implementation:**
- `expo-image-picker` for camera/gallery access
- `expo-image` for optimized image rendering
- `components/ui/CameraView.tsx` — full-screen camera overlay
- Quality: 1.0, aspect: `[4, 3]`, media types: `["images"]`

**iOS permissions:**
```xml
NSCameraUsageDescription
NSPhotoLibraryUsageDescription
NSPhotoLibraryAddUsageDescription
```

**Android permissions:**
```xml
CAMERA
READ_EXTERNAL_STORAGE
WRITE_EXTERNAL_STORAGE
INTERNET
```

---

### 3. AI Analysis

| Feature | Description |
|---|---|
| Food recognition | Identify all visible food items in photo |
| Portion estimation | Estimate serving size for each detected item |
| Macro breakdown | Calories, protein (g), carbs (g), fat (g) per item |
| Confidence score | AI certainty indicator: high (>0.9), medium (>0.7), low (<0.7) |
| Batch analysis | Process entire meal photo, not just single items |
| Results editable | User can adjust name, portion, macros before saving |
| Free tier limit | 3 scans/day for free users |
| Premium unlimited | Unlimited scans for premium subscribers |
| Mock mode | Realistic nutrition database for demo (30+ foods) |
| Real API ready | GPT-4o Vision architecture swappable in `lib/aiService.ts` |

**Mock AI Database (included):**
- Chicken breast, salmon, eggs, rice, pasta, bread, oatmeal
- Broccoli, avocado, banana, apple, orange
- Cheese, milk, yogurt, almonds, peanut butter
- Pizza, burger, fries, soda, coffee, protein shake
- +20 more common foods

**Real API Architecture (ready to activate):**
- Endpoint: `POST https://api.openai.com/v1/chat/completions`
- Model: `gpt-4o` with vision
- Prompt: Structured JSON extraction of all visible foods with macros
- Fallback: Mock data if API fails

**Free tier flow:**
1. User opens scanner
2. Takes/selects photo
3. `useFoodScanner` checks `scansToday >= 3` and `!isPremium`
4. If limit reached: bottom sheet "Daily limit reached. Upgrade to Premium for unlimited scans!"
5. Tap Upgrade → navigates to `/upgrade`

---

### 4. Diary

| Feature | Description |
|---|---|
| Daily food log | All meals grouped by type (breakfast, lunch, dinner, snack) |
| Running calorie total | Real-time sum of all logged calories |
| Macro totals | Sum of protein, carbs, fat for the day |
| Progress bars | Horizontal bars showing current/target for each macro |
| Meal sections | Collapsible sections per meal type with colored headers |
| Food items | Name, portion, calories, macros per item |
| Date navigation | Browse previous/next days, "Today" quick return |
| Add meal FAB | Floating action button with options: Scan, Search, Custom, Quick Add |
| Swipe to delete | Left-swipe reveals delete, with confirmation bottom sheet |
| Edit items | Tap edit to adjust name, portion, macros via bottom sheet |
| Empty states | Dashed border prompts for unlogged meals |
| Pull to refresh | Invalidate meals query, reload from Supabase |
| Meal type toggle | Segmented control: Breakfast / Lunch / Dinner / Snack |

**Data model:**
```
meals table
  - id, user_id, meal_type, meal_date
  - total_calories, total_protein, total_carbs, total_fat
  - created_at, updated_at, deleted_at

food_items table
  - id, meal_id, name, portion
  - calories, protein, carbs, fat
  - source (ai_scan | barcode | manual | search)
  - image_uri, created_at, deleted_at
```

---

### 5. Charts

| Feature | Description |
|---|---|
| Weekly bar chart | 7-day stacked bars showing daily calorie intake |
| Macro segments | Each bar stacked: blue (protein), amber (carbs), coral (fat) |
| Y-axis labels | 0, 500, 1000, 1500, 2000, 2500 kcal |
| Animated bars | Grow from bottom on mount with staggered delay |
| Tap interaction | Tap any bar → tooltip with exact values for that day |
| Week selector | Horizontal scrollable day strip with today highlighted |
| Summary stats | Avg daily calories, best day, current streak |
| Export (premium) | CSV/PDF report generation gated behind subscription |

**Implementation:**
- `react-native-svg` with `Rect` components
- `react-native-reanimated` `useAnimatedProps` for smooth entry
- `hooks/useStats.ts` aggregates meals by day
- `components/ui/BarChart.tsx`

---

### 6. Macro Rings

| Feature | Description |
|---|---|
| 3-ring SVG chart | Concentric circular progress for protein, carbs, fat |
| Outer ring | Protein — blue `#3B82F6`, track `#1E3A5F` |
| Middle ring | Carbs — amber `#F59E0B`, track `#3D2E0A` |
| Inner ring | Fat — coral `#EF4444`, track `#3D1515` |
| Center display | Total calories consumed / target |
| Animated entry | Rings animate from 0 to current value on mount using spring physics |
| Labels | Each ring shows "P: 45g / 150g" format |
| Calorie circle | SVG circular progress around the rings showing total kcal |
| Remaining text | "{X} kcal remaining" or "Over by {X} kcal" in red |

**Implementation:**
- `components/ui/MacroRings.tsx`
- SVG `Circle` with `strokeDasharray` + `strokeDashoffset`
- `react-native-reanimated` for ring animation
- Ring stroke width: 14px, gap: 8px
- Default size: 220x220

---

### 7. Goals

| Feature | Description |
|---|---|
| Calorie target | Daily calorie goal calculated from user profile |
| Macro targets | Daily protein, carbs, fat gram targets |
| Mifflin-St Jeor | BMR calculation: male/female formulas |
| TDEE multiplier | Activity-based: sedentary (×1.2), light (×1.375), moderate (×1.55), very active (×1.725) |
| Goal adjustment | Lose: -500 kcal, Maintain: 0, Build: +300 kcal |
| Macro split | Protein 30%, Carbs 40%, Fat 30% of calories |
| Progress tracking | Real-time progress bars vs targets on home + diary |
| Custom goals | Premium users can override calculated targets |

**Calculation Formula:**
```
BMR (male)   = 10 × weight_kg + 6.25 × height_cm - 5 × age + 5
BMR (female) = 10 × weight_kg + 6.25 × height_cm - 5 × age - 161
TDEE         = BMR × activity_multiplier
Target       = TDEE + goal_adjustment

Protein (g) = target × 0.30 ÷ 4
Carbs   (g) = target × 0.40 ÷ 4
Fat     (g) = target × 0.30 ÷ 9
```

**Stored in Supabase `profiles` table:**
```sql
goal                TEXT DEFAULT 'maintain'
activity_level      TEXT DEFAULT 'sedentary'
daily_calorie_target INTEGER DEFAULT 2000
daily_protein_target INTEGER DEFAULT 150
daily_carbs_target   INTEGER DEFAULT 250
daily_fat_target     INTEGER DEFAULT 65
```

---

### 8. Streaks

| Feature | Description |
|---|---|
| Current streak | Consecutive days meeting calorie/macro goals |
| Longest streak | All-time best streak stored permanently |
| Streak rules | Increment if: ≥1 meal logged AND calories within ±200 of target. Break if: no meals OR over target by >200 |
| Reset time | Midnight local time |
| Streak badges | 1-6 days 🔥 "On Fire", 7-29 days 🔥🔥 "Unstoppable!", 30+ days 👑 "Legend!" |
| Milestones | Celebration at [7, 14, 21, 30, 60, 90, 180, 365] days |
| Confetti animation | Full-screen confetti on milestone using `react-native-reanimated` + `react-native-svg` |
| Haptic feedback | Heavy impact on milestone reached |
| Streak restore | $0.99 IAP to restore broken streak (max 3/month) |
| Reminder widget | Warning if no meal logged today: "Log a meal to keep your streak alive!" |

**Implementation:**
- `hooks/useStreak.ts` — calculates current/longest streak from meal history
- `components/ui/StreakBadge.tsx` — animated flame/crown badge
- RevenueCat consumable: iOS `com.caltrackai.streak_restore`, Android `streak_restore`
- Supabase `profiles` columns: `streak_current`, `streak_longest`, `streak_last_date`

---

## Supporting Features (Required for Must-Haves to Work)

### Search & Explore
- Search 500+ pre-seeded food database
- 300ms debounce on search input
- Frequent foods chips (user's most-logged items)
- Recent meals (last 7 days) with re-log button
- Tap food → bottom sheet to add to today's meals

### Subscription / Paywall
- Free tier: 3 AI scans/day
- Premium: unlimited scans + all features
- Monthly ($9.99) and yearly ($29.99 promo / $79.99 regular)
- Restore purchases button
- Promo code redemption
- `useSubscription()` hook for gating

### Onboarding (Extended)
- 4-step wizard: Welcome → Goal → Activity → Plan Ready
- Mifflin-St Jeor calorie calculator
- Confetti animation on completion
- Profile upsert to Supabase

### Settings
- AsyncStorage-persisted toggles
- Dark mode (always on)
- Units preference (metric/imperial)
- Notification preferences
- Sign out with confirmation bottom sheet

### Offline Support
- Mid-session banner: "You're offline. Changes will sync when connected."
- Full-screen overlay on app launch if offline
- TanStack Query caches meals for 5 minutes
- Queue mutations, auto-retry on reconnect

### Analytics
- 30+ typed events via PostHog
- Automatic screen tracking on every navigation
- Feature flags for safe rollouts

### Error Tracking
- Sentry wired, disabled in dev
- Captures crashes + non-fatal errors

### Notifications
- Meal reminders (push notifications via Expo Notifications)
- Streak at risk alerts
- Premium feature unlocks

---

## Feature Matrix: Free vs Premium

| Feature | Free | Premium |
|---|---|---|
| AI food scans | 3/day | Unlimited |
| Basic food search | ✓ | ✓ |
| Manual meal logging | ✓ | ✓ |
| Daily diary | ✓ | ✓ |
| Macro progress rings | ✓ | ✓ |
| Weekly statistics | ✓ | ✓ |
| Streak tracking | ✓ | ✓ |
| Barcode scanner | ✗ | ✓ |
| Nutrition label scanner | ✗ | ✓ |
| Monthly/yearly stats | ✗ | ✓ |
| Export CSV/PDF | ✗ | ✓ |
| Water intake tracking | ✓ | ✓ |
| Water reminders | ✗ | ✓ |
| Step counter | ✗ | ✓ |
| Custom macro targets | ✓ | ✓ |
| Advanced analytics | ✗ | ✓ |
| Streak restore | 0/month | 3/month |
| Ad-free | ✓ | ✓ |
| Priority support | ✗ | ✓ |

---

## User Flows

### Flow 1: First-Time User
```
Open app
  → Landing page (public)
  → Tap "Get Started"
  → Login (OTP or Google/Apple)
  → Onboarding: Welcome → Goal → Activity → Plan Ready
  → Home screen with calculated targets
  → Tap "Scan Meal"
  → Camera opens → capture photo
  → AI analysis (mock or GPT-4o)
  → Results: review detected foods
  → Tap "Save to Diary"
  → Meal appears in diary + home totals update
  → Streak starts at 1
```

### Flow 2: Returning User
```
Open app
  → Auto-login via persisted session
  → Home screen (skips onboarding)
  → See yesterday's streak
  → Tap "Scan Meal" or "Search"
  → Log breakfast
  → Pull to refresh → stats update
  → Check weekly chart on Stats tab
```

### Flow 3: Free User Hits Limit
```
Open scanner
  → Capture photo
  → useFoodScanner checks: scansToday = 3, isPremium = false
  → Throws SCAN_LIMIT_REACHED
  → Toast: "Daily scan limit reached. Upgrade for unlimited scans!"
  → Navigate to /upgrade
  → Bottom sheet: Monthly $9.99 or Yearly $29.99
  → Tap purchase → RevenueCat handles IAP
  → On success: isPremium = true, unlocks unlimited scans
```

### Flow 4: Streak Milestone
```
Log 7th consecutive day within target
  → useStreak detects milestone: 7 days
  → Full-screen confetti animation
  → Badge unlock: "🔥 Unstoppable!"
  → Heavy haptic feedback
  → Toast: "7 day streak! You're unstoppable!"
  → Profile streak_longest updated
```

---

## Non-Functional Requirements

| Requirement | Spec |
|---|---|
| Performance | Home screen renders in <500ms with placeholderData |
| Offline | App loads without network (Supabase degrades gracefully) |
| Dark mode | 100% dark mode, no light mode |
| Animations | 60fps on all transitions and SVG charts |
| Type safety | `tsc --noEmit` passes with 0 errors |
| Test coverage | Hooks + key components have unit tests |
| CI/CD | Typecheck + tests run on every push |
| Accessibility | VoiceOver labels, sufficient contrast, reduce motion support |
| Haptics | Feedback on every primary user action |
| Analytics | Every screen + key action tracked |

---

## Out of Scope (Not in This Build)

- Barcode scanner (premium scaffolded, not implemented)
- Nutrition label OCR (premium scaffolded)
- Water intake tracking UI (backend ready)
- Step counter integration (HealthKit/Google Fit scaffolded)
- Social features (groups, sharing)
- Recipe builder
- Meal planning
- Wearable app
- Web dashboard
- Fasting timer
- Supplement tracking

---

## Reference Apps

| App | What to Study |
|---|---|
| Cal AI (primary) | Macro rings, scanner UX, diary layout, streak design |
| MenuFit | Restaurant meal search, healthy eating out focus |
| MeAgain | Food re-logging, frequent foods |
| Oasis | Streak psychology, celebration animations |

Primary reference: **Cal AI by Viral Development LLC**
- App Store ID: 6480417616
- Rating: 4.8★ (322K ratings)
- Category: Health & Fitness
- Business model: Subscription ($9.99/mo, $29.99/yr promo)
