Build CalTrack AI — a fully functional mobile calorie tracker cloning Cal AI (4.8★, 322K ratings, top revenue AI health app on App Store by Viral Development LLC). Users photograph any meal and instantly get AI-powered nutritional breakdowns: calories, protein, carbs, fat. Plus daily food diary, animated macro progress rings, and streak tracking.

Deadline: June 4, 2026 | Prize: $50 top prize

Judging order: Screenshots → Loom walkthrough → AI logs → Code quality → Reflection

Tech Stack — DO NOT CHANGE THE FOUNDATION
Work from the 8xsocial/template-mobile Expo template. Use EXACTLY these versions:

Layer	Package	Version
Framework	expo	~55.0.14
Runtime	react-native	0.83.4
Language	TypeScript	~5.9
Routing	expo-router	~55.0.12
Styling	nativewind + tailwindcss	^4.2 / ^3.4
Auth + DB	@supabase/supabase-js	^2.100
Data fetching	@tanstack/react-query	^5.99
Subscriptions	react-native-purchases	^9.15
Error tracking	@sentry/react-native	~7.11
Analytics	posthog-react-native	^4.39
i18n	i18next + react-i18next	^26 / ^17
Animations	react-native-reanimated	4.2.1
Icons	lucide-react-native + @expo/vector-icons	latest
Testing	jest + jest-expo	^29 / ^55
Camera/Image	expo-image-picker, expo-image	~55
Storage	@react-native-async-storage/async-storage	2.2.0
Bottom sheets	@gorhom/bottom-sheet	^5.2.8
Fonts	@expo-google-fonts/inter	^0.4.2
SVG	react-native-svg	15.15.3
Haptics	expo-haptics	~55.0.14
Template conventions you MUST follow:

Path alias: @/* maps to project root
Theme tokens: lib/theme.ts has 59 color constants — ONE ACCENT hex controls entire app. NEVER hardcode colors.
Typography: Inter auto-applied via components/ui/Text.tsx. Never hardcode fontFamily.
Data hooks: All in hooks/ use TanStack Query with placeholderData from lib/mockData.ts. Screens NEVER flash empty.
DB types: Supabase returns snake_case, TS uses camelCase. Use transformer functions (rowToX) in hooks.
Modals: ALL use bottom-sheet AlertModal from components/ui/AppModal.tsx. NO Alert.alert() anywhere in the app.
Toasts: useToast() from contexts/ToastContext.tsx for all user feedback.
Auth flow: public → onboarding → authenticated (3-zone guard via Stack.Protected). Dev skip tap bypasses auth.
Subscription entitlement: premium. Gate food scanning behind it.
ZERO comments in any code file. Self-documenting code only.
Design System
Brand color: #FF6B6B (coral red)

ACCENT:           #FF6B6B
ACCENT_LIGHT:     #FF8E8E
ACCENT_DIM:       rgba(255,107,107,0.12)
ACCENT_BORDER:    rgba(255,107,107,0.30)
ACCENT_GLOW:      rgba(255,107,107,0.20)
BACKGROUND:       #0D0D0D
SURFACE:          #1A1A1A
SURFACE_ELEVATED: #242424
BORDER:           #2A2A2A
TEXT_PRIMARY:     #FFFFFF
TEXT_SECONDARY:   #9CA3AF
TEXT_MUTED:       #6B7280
SUCCESS:          #10B981
WARNING:          #F59E0B
PROTEIN:          #3B82F6  (blue)
CARBS:            #F59E0B  (amber)
FAT:              #EF4444  (coral)
Dark mode ONLY. All screens must look polished in dark theme. The template already has userInterfaceStyle: "dark".

Font: Inter only. Weights: 400, 500, 600, 700.

Screens To Build — Complete Specifications
SCREEN 1: Enhanced Onboarding (4-step lifestyle quiz)
File: app/(onboarding)/index.tsx — REPLACE the existing minimal version

Step 1 — Welcome

App logo centered, tagline "Your AI-powered calorie companion"
CTA button: "Get Started"
Step 2 — Goal Selection

Title: "What's your goal?"
3 large selectable cards:
🔥 Lose Weight (calorie deficit) — red accent
⚖️ Maintain Weight (balanced) — blue accent
💪 Build Muscle (calorie surplus) — green accent
Cards are 2-per-row grid. Selected card gets accent border + glow.
Step 3 — Activity Level

Title: "How active are you?"
4 selectable options with icons:
🛋️ Sedentary — "Little to no exercise, desk job" — multiplier ×1.2
🚶 Lightly Active — "1-3 days light exercise" — ×1.375
🏃 Moderately Active — "3-5 days moderate exercise" — ×1.55
💪 Very Active — "6-7 days intense training" — ×1.725
Step 4 — Your Plan is Ready!

Show calculated values:
Daily calorie target: XXXX kcal
Protein: XXg (30%)
Carbs: XXg (40%)
Fat: XXg (30%)
CTA: "Start Tracking"
Trigger confetti animation on this screen via react-native-reanimated
Calculations to implement (Mifflin-St Jeor):

BMR male = 10 × weight_kg + 6.25 × height_cm - 5 × age + 5
BMR female = 10 × weight_kg + 6.25 × height_cm - 5 × age - 161
TDEE = BMR × activity_multiplier
Goal adjustment: lose = -500, maintain = 0, build = +300
Daily target = TDEE + adjustment

Macros:
  Protein = target × 0.30 / 4  (grams)
  Carbs   = target × 0.40 / 4  (grams)
  Fat     = target × 0.30 / 9  (grams)
Data storage: Save all values to profiles table columns: goal, activity_level, daily_calorie_target, daily_protein_target, daily_carbs_target, daily_fat_target, onboarding_completed = true

SCREEN 2: Home / Today Tab (STAR SCREEN)
File: app/(tabs)/index.tsx — COMPLETE REWRITE

Layout top to bottom:

A. Header

Good morning, Alex! 👋                    ⚙️
Greeting changes based on time of day. Settings gear icon navigates to settings.

B. Daily Summary Card (prominent, full-width)

┌───────────────────────────────────────────────────────┐
│  TODAY                                                │
│                                                        │
│   ┌──────────┐  1,240 / 2,000 kcal                   │
│   │          │  ████████████░░░░  62%                 │
│   │  RING    │                                        │
│   │  (SVG)   │  Remaining: 760 kcal                   │
│   │ animated │                                        │
│   └──────────┘  [ + Add Meal ]                        │
│                                                        │
│   P  45g / 150g    🔥 7 day streak!                   │
│   C 180g / 250g                                        │
│   F  35g /  65g                                        │
└───────────────────────────────────────────────────────┘
Left side: 3-ring SVG component (animated MacroRings.tsx):

Outer ring: Protein — blue #3B82F6, track #1E3A5F
Middle ring: Carbs — amber #F59E0B, track #3D2E0A
Inner ring: Fat — coral #EF4444, track #3D1515
Each ring shows current / target grams label below
Rings animate from 0 to current value on mount using react-native-reanimated spring animation
Center shows total calories text
Right side: Calorie circle (SVG circular progress), total/target, remaining, Add Meal button.

C. Quick Action Buttons

[ 📷 Scan Meal ]  [ 🔍 Search ]  [ 📋 Recent ]
3 equal columns. Scan Meal is primary (accent colored).

D. Meals Timeline Grouped by meal type: Breakfast, Lunch, Dinner, Snack. Each section has colored header icon:

Breakfast: Sunrise icon, amber #F59E0B
Lunch: Sun icon, green #10B981
Dinner: Moon icon, indigo #6366F1
Snack: Cookie icon, pink #EC4899
Each meal card shows: meal type icon + name, total calories, food items count, macro summary (P/C/F grams). Expanded state shows each food item with name, portion, individual macros. Edit (pencil) and Delete (trash with confirmation) buttons.

Empty state: "Dinner" section shows dashed border with "Tap to log dinner".

E. Streak Widget Bottom of timeline: "🔥 7 day streak!" with warning "Log a meal today to keep your streak alive!" if no meal logged today.

Pull-to-refresh invalidates ['meals'] query.

SCREEN 3: Camera / AI Food Scanner (CORE FEATURE)
File: app/scanner.tsx — CREATE NEW

This is the killer feature. Make it polished.

Flow:

View 1 — Camera Viewfinder (fullscreen)

Full-screen camera with expo-image-picker camera type
Top bar: ← Back | Flash toggle | Gallery picker
Bottom: Large white capture button (72px outer, 56px inner circle), centered above safe area
Thin white guide rectangle in center showing suggested photo area
Haptic feedback on capture
View 2 — Analysis Preview

Shows uploaded photo (rounded corners)
Status: "AI is identifying your meal..."
Animated shimmer progress bar (1.5–3 seconds)
"3 items detected" text
3 skeleton food-item cards shimmering while processing
View 3 — Results Screen

┌─────────────────────────────────────────┐
│  🍽️ Your Meal Analysis                   │
│                                          │
│  ┌────────────────────────────────────┐  │
│  │  Grilled Chicken Breast            │  │
│  │  150g                               │  │
│  │  248 kcal · 46g P · 0g C · 5g F    │  │
│  │  ● High confidence                  │  │
│  │  [Edit]  [Remove]                   │  │
│  ├────────────────────────────────────┤  │
│  │  White Rice                         │  │
│  │  1 cup cooked                       │  │
│  │  205 kcal · 4g P · 45g C · 0.4g F  │  │
│  │  ● High confidence                  │  │
│  │  [Edit]  [Remove]                   │  │
│  ├────────────────────────────────────┤  │
│  │  Steamed Broccoli                   │  │
│  │  1 cup                              │  │
│  │  55 kcal · 3.7g P · 11g C · 0.6g F │  │
│  │  ● High confidence                  │  │
│  │  [Edit]  [Remove]                   │  │
│  ├────────────────────────────────────┤  │
│  │  TOTAL: 508 kcal                    │  │
│  │  P: 53.7g · C: 56g · F: 6g         │  │
│  └────────────────────────────────────┘  │
│                                          │
│  Assign to: [ Breakfast ▼ ]              │
│                                          │
│  [       Save to Diary       ]           │
└─────────────────────────────────────────┘
Confidence indicator: green dot = >0.9, yellow = >0.7, red = <0.7

Edit opens bottom sheet to adjust name, portion, calories, macros. Remove removes item with undo toast.

AI Integration — implement BOTH mock AND real API architecture:

Create lib/aiService.ts:

// INTERFACE
interface FoodAnalysisResult {
  items: Array<{
    name: string
    estimated_portion: string
    calories: number
    protein: number
    carbs: number
    fat: number
    confidence: number
  }>
  rawImageUri: string
  scannedAt: string
}

// MOCK MODE (default, for demo)
// Return realistic data from predefined nutrition database
// 1.5-3 second random delay
// Confidence scores 0.75-0.95

// REAL API ARCHITECTURE (ready to swap in)
// Endpoint: POST https://api.openai.com/v1/chat/completions
// Model: gpt-4o
// Send image as base64 + prompt
// Prompt: "Analyze this food image. Identify ALL visible food items. For each:
// name (simple common name), estimated_portion, calories, protein (g), carbs (g), fat (g), confidence (0-1).
// Return ONLY JSON: { items: [...] }"
// Fallback: if API fails, return mock data with toast "Analysis may be less accurate. Please verify."
Create hooks/useFoodScanner.ts:

export function useFoodScanner() {
  const { isPremium } = useSubscription()
  const queryClient = useQueryClient()
  const { showToast } = useToast()
  const router = useRouter()
  
  return useMutation({
    mutationFn: async (imageUri: string): Promise<FoodAnalysisResult> => {
      if (!isPremium && scansToday >= 3) {
        throw new Error('SCAN_LIMIT_REACHED')
      }
      const result = await aiService.analyzeImage(imageUri)
      await supabase.from('scans').insert({ user_id, image_uri: result.rawImageUri, items_count: result.items.length })
      return result
    },
    onSuccess: (data) => {
      track('food_scanned', { item_count: data.items.length })
      showToast(`Analyzed! ${data.items.length} items found`, 'success')
    },
    onError: (error) => {
      if (error.message === 'SCAN_LIMIT_REACHED') {
        showToast('Daily scan limit reached. Upgrade for unlimited!', 'info')
        router.replace('/upgrade')
      } else {
        showToast('Analysis failed. Please try again.', 'error')
        track('food_scanned_failed', { error: error.message })
      }
    }
  })
}
Mock AI database (minimum 30+ foods for realistic demo):

const FOOD_DB = {
  'chicken breast': { calories: 165, protein: 31, carbs: 0, fat: 3.6, portions: ['100g','150g','200g','1 breast'] },
  'white rice (cooked)': { calories: 205, protein: 4.2, carbs: 45, fat: 0.4, portions: ['1 cup','1/2 cup'] },
  'broccoli': { calories: 55, protein: 3.7, carbs: 11, fat: 0.6, portions: ['1 cup','100g'] },
  'egg (large)': { calories: 78, protein: 6, carbs: 0.6, fat: 5, portions: ['1 large','2 large'] },
  'bread (white)': { calories: 265, protein: 9, carbs: 50, fat: 3.2, portions: ['2 slices','1 slice'] },
  'banana': { calories: 105, protein: 1.3, carbs: 27, fat: 0.4, portions: ['1 medium','1 large'] },
  'salmon (grilled)': { calories: 208, protein: 20, carbs: 0, fat: 13, portions: ['100g','150g'] },
  'pasta (cooked)': { calories: 158, protein: 5.8, carbs: 31, fat: 0.9, portions: ['1 cup'] },
  'cheese (cheddar)': { calories: 402, protein: 25, carbs: 1.3, fat: 33, portions: ['30g','1 slice'] },
  'avocado': { calories: 160, protein: 2, carbs: 9, fat: 15, portions: ['1/2 fruit','1 whole'] },
  'oatmeal (cooked)': { calories: 154, protein: 5.4, carbs: 27, fat: 2.6, portions: ['1 cup'] },
  'almonds': { calories: 164, protein: 6, carbs: 6, fat: 14, portions: ['28g (23 nuts)'] },
  // ... add 20+ more
}
Free tier limit: 3 scans per day. After limit: show bottom sheet "Daily limit reached. Upgrade to Premium for unlimited scans!" with Upgrade button. Premium = unlimited.

Save flow: User selects meal type → taps "Save to Diary" → creates meals record + food_items records in Supabase → navigates to diary → shows toast "Meal logged! +508 kcal today" → updates home screen via query invalidation.

SCREEN 4: Daily Food Diary
File: app/diary/[date].tsx — CREATE NEW

Layout:

Date header:

<  Monday, June 1, 2026  >
Navigation arrows to move between dates. "Today" button to return.

Summary card:

┌──────────────────────────────────────┐
│  Today's Summary                      │
│                                        │
│  1,240 / 2,000 kcal    760 remaining  │
│                                        │
│  Protein ████████████░░  45/150g      │
│  Carbs   ████████░░░░░ 180/250g      │
│  Fat     ██████░░░░░░░  35/65g       │
│                                        │
│  Over by 120 kcal  ← show in red      │
└──────────────────────────────────────┘
Horizontal progress bars for each macro. Blue = protein, amber = carbs, coral = fat.

Meal sections (collapsible):

▼ Breakfast (320 kcal)                          [ + Add ]
├── 🥞 Scrambled Eggs — 2 large
│   182 kcal · 12g P · 2g C · 14g F    [✏️] [🗑️]
├── 🍞 Whole Wheat Toast — 2 slices
│   160 kcal · 8g P · 28g C · 2g F    [✏️] [🗑️]
└── 🧃 Orange Juice — 1 cup
    78 kcal · 2g P · 18g C · 0g F     [✏️] [🗑️]

▼ Lunch (580 kcal)
├── ...

▶ Dinner (0 kcal)
└── Tap to add food

▶ Snack
└── Tap to add food
Each section: colored header bar, meal type icon, total calories, expand/collapse arrow. Inside: list of FoodItemRow components. Dashed-border "Add food" button at bottom of each section.

Floating Action Button (bottom-right):

Plus icon
Opens bottom sheet with options:
📷 Scan Meal (opens camera)
🔍 Search Food (opens search)
✏️ Add Custom (manual entry form)
📋 Quick Add (user's frequent foods)
Swipe-to-delete:

Swipe left on any food item reveals trash icon
Tap trash → bottom sheet confirmation: "Remove {food_name} from {meal_type}?" → Remove / Cancel
Deleting recalculates meal totals and updates home screen
Pull-to-refresh: Invalidates meals query.

SCREEN 5: Weekly Stats Tab
File: app/(tabs)/stats.tsx — CREATE NEW, add to tab layout

Layout:

Week selector (horizontal scroll strip):

  M    T    W    T    F    S    S
 26   27   28   29   30    1    2
 ○    ○    ○    ●    ○    ○    ○
Today highlighted with accent circle. Scroll left/right to change week.

Bar Chart (stacked vertical bars using react-native-svg):

       Protein  Carbs  Fat
2200█                    ← y-axis kcal labels
1800█
1400█        ██
1000█  ██    ██    ██    ██
 600█  ██    ██    ██    ██    ██
 200█  ██    ██    ██    ██    ██    ██
      M(Mon)  T     W     T     F     S     S
      May 26  May27 ...                    Jun 1
Each bar is stacked: blue bottom = protein, amber middle = carbs, coral top = fat. Bars animate growing from bottom on mount (staggered). Tap bar → tooltip with exact values.

Summary cards (3-column grid):

┌──────────┐ ┌──────────┐ ┌──────────┐
│ Avg Daily │ │ Best Day  │ │ Streak   │
│ 1,680kcal │ │ Mon 1,920 │ │ 7 days 🔥│
└──────────┘ └──────────┘ └──────────┘
Macro averages:

Protein  ████████░░  142g/day
Carbs    ██████░░░░  185g/day
Fat      █████░░░░░   58g/day
Gate export behind premium: "Export Report" button → if not premium, show bottom sheet prompting upgrade.

SCREEN 6: Streak & Goals Tracking
File: app/(tabs)/goals.tsx — CREATE NEW (or integrate into profile tab)

Streak display:

🔥 CURRENT STREAK: 7 Days

Your longest: 14 days

Today's goal: 2,000 kcal
Progress: ████████████░░░░  72%

Log a meal today to keep the streak alive!
Streak rules:

Streak increases if: user logs ≥1 meal AND calories within ±200 kcal of daily target
Streak breaks if: no meals logged all day OR calories exceed target by >200 kcal
Reset time: midnight local time
Streak badges:

1–6 days: 🔥 Orange flame, label "On Fire"
7–29 days: 🔥🔥 Red flame, label "Unstoppable!"
30+ days: 👑 Gold crown, label "Legend!"
Streak restore:

Broken streaks can be restored via $0.99 IAP (consumable product)
Max 3 restores per month
Button: "Restore Streak ($0.99)"
Shows bottom sheet: "This will restore your {X} day streak. Proceed?"
RevenueCat product IDs: iOS com.caltrackai.streak_restore, Android streak_restore
Celebration on milestones: [7, 14, 21, 30, 60, 90, 180, 365] days → full-screen confetti animation + badge unlock screen + heavy haptic feedback using react-native-reanimated + react-native-svg.

SCREEN 7: Search & Explore Tab (extend existing)
File: app/(tabs)/explore.tsx — EXTEND existing

Search bar:

Placeholder: "Search 500+ foods..."
300ms debounce
Rounded, surface background, search icon, clear button
Results (from Supabase foods table):

Food name + serving + calories + macros
Tap → bottom sheet to add to today's meals with quantity adjustment
Frequent foods (top of screen):

Query: user's most-logged food items from food_items table
Display: horizontal scroll chips with icon + name + calories
Recent meals:

Query: meals user logged in last 7 days
Display: full meal cards with all food items
Tap → "Re-log" creates a COPY of entire meal for today instantly
Complete Supabase Schema
Update supabase/migrations/20260418000000_app_domain.sql with these additions:

-- Enhance profiles table
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS goal TEXT DEFAULT 'maintain' CHECK (goal IN ('lose','maintain','build'));
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS activity_level TEXT DEFAULT 'sedentary' CHECK (activity_level IN ('sedentary','light','moderate','very_active'));
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS daily_calorie_target INTEGER DEFAULT 2000;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS daily_protein_target INTEGER DEFAULT 150;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS daily_carbs_target INTEGER DEFAULT 250;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS daily_fat_target INTEGER DEFAULT 65;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS onboarding_completed BOOLEAN DEFAULT FALSE;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS streak_current INTEGER DEFAULT 0;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS streak_longest INTEGER DEFAULT 0;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS streak_last_date DATE;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS scans_today INTEGER DEFAULT 0;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS scans_last_reset DATE DEFAULT CURRENT_DATE;

-- Meals table
CREATE TABLE meals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) NOT NULL,
  meal_type TEXT NOT NULL CHECK (meal_type IN ('breakfast','lunch','dinner','snack')),
  meal_date DATE NOT NULL DEFAULT CURRENT_DATE,
  total_calories DECIMAL(6,1) DEFAULT 0,
  total_protein DECIMAL(5,1) DEFAULT 0,
  total_carbs DECIMAL(5,1) DEFAULT 0,
  total_fat DECIMAL(5,1) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- Food items within meals
CREATE TABLE food_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meal_id UUID REFERENCES meals(id) NOT NULL,
  name TEXT NOT NULL,
  portion TEXT NOT NULL,
  calories DECIMAL(6,1) NOT NULL,
  protein DECIMAL(5,1) DEFAULT 0,
  carbs DECIMAL(5,1) DEFAULT 0,
  fat DECIMAL(5,1) DEFAULT 0,
  source TEXT DEFAULT 'ai_scan' CHECK (source IN ('ai_scan','barcode','manual','search')),
  image_uri TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- Pre-populated food database for search
CREATE TABLE foods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  serving TEXT NOT NULL,
  calories DECIMAL(6,1) NOT NULL,
  protein DECIMAL(5,1) DEFAULT 0,
  carbs DECIMAL(5,1) DEFAULT 0,
  fat DECIMAL(5,1) DEFAULT 0,
  category TEXT DEFAULT 'other' CHECK (category IN ('protein','grains','vegetables','fruits','dairy','snacks','beverages','other')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS policies
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE food_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE foods ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own meals" ON meals FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users manage own food_items" ON food_items FOR ALL USING (EXISTS (SELECT 1 FROM meals WHERE meals.id = food_items.meal_id AND meals.user_id = auth.uid()));
CREATE POLICY "Anyone can search foods" ON foods FOR SELECT USING (true);

-- Indexes
CREATE INDEX idx_meals_user_date ON meals(user_id, meal_date);
CREATE INDEX idx_food_items_meal ON food_items(meal_id);
CREATE INDEX idx_foods_name ON foods(name);

-- Seed 500+ foods (insert comprehensive list)
INSERT INTO foods (name, serving, calories, protein, carbs, fat, category) VALUES
  ('Chicken Breast (grilled)', '100g', 165, 31, 0, 3.6, 'protein'),
  ('Salmon (grilled)', '100g', 208, 20, 0, 13, 'protein'),
  ('Egg (large, whole)', '1 large', 78, 6, 0.6, 5, 'protein'),
  ('White Rice (cooked)', '1 cup', 205, 4.2, 45, 0.4, 'grains'),
  ('Pasta (cooked)', '1 cup', 158, 5.8, 31, 0.9, 'grains'),
  ('Bread (white)', '2 slices', 265, 9, 50, 3.2, 'grains'),
  ('Oatmeal (cooked)', '1 cup', 154, 5.4, 27, 2.6, 'grains'),
  ('Broccoli (steamed)', '1 cup', 55, 3.7, 11, 0.6, 'vegetables'),
  ('Avocado', '1/2 fruit', 160, 2, 9, 15, 'vegetables'),
  ('Banana', '1 medium', 105, 1.3, 27, 0.4, 'fruits'),
  ('Apple', '1 medium', 95, 0.5, 25, 0.3, 'fruits'),
  ('Cheddar Cheese', '30g', 120, 7, 0.5, 10, 'dairy'),
  ('Milk (whole)', '1 cup', 149, 8, 12, 8, 'dairy'),
  ('Greek Yogurt (plain)', '170g', 100, 17, 6, 0.7, 'dairy'),
  ('Almonds', '28g', 164, 6, 6, 14, 'snacks'),
  ('Protein Shake (whey)', '1 scoop', 120, 24, 3, 1, 'snacks'),
  ('Peanut Butter', '2 tbsp', 188, 8, 6, 16, 'snacks'),
  ('Olive Oil', '1 tbsp', 119, 0, 0, 14, 'other'),
  -- ... continue inserting until you have 500+ entries covering all categories
Requirement: The foods table MUST have 500+ seeded entries. Not 50. Not 100. 500+. Cover proteins, grains, vegetables, fruits, dairy, snacks, beverages, and other.

New Components to Build
Create all in components/ui/:

1. MacroRings.tsx — 3-ring animated SVG circular progress

interface MacroRingProps {
  protein: { current: number; target: number }
  carbs: { current: number; target: number }
  fat: { current: number; target: number }
  calories: { current: number; target: number }
  size?: number  // default 220
}
Animate rings from 0 to current value on mount using react-native-reanimated spring
Ring stroke width: 14px
Gap between rings: 8px
Labels below each ring: "P: 45g" / "C: 180g" / "F: 35g"
Use useDerivedValue + useAnimatedProps for smooth animation
2. BarChart.tsx — Weekly stacked bar chart

interface WeeklyBarChartProps {
  data: Array<{ date: string; calories: number; protein: number; carbs: number; fat: number }>
}
Stacked bars: blue (protein) bottom, amber (carbs) middle, coral (fat) top
Y-axis: 0, 500, 1000, 1500, 2000, 2500 kcal
Bars animate from height 0 to target on mount (staggered delay)
Tap bar: tooltip overlay showing exact values
Use react-native-svg with Rect + useAnimatedProps
3. MealCard.tsx — Meal entry display component

interface MealCardProps {
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
  foodItems: FoodItem[]
  onPress?: () => void
  onEdit?: (item: FoodItem) => void
  onDelete?: (item: FoodItem) => void
  expanded?: boolean
}
4. FoodItemRow.tsx — Individual food item in meal

interface FoodItemRowProps {
  name: string
  portion: string
  calories: number
  protein: number
  carbs: number
  fat: number
  confidence?: number
  onEdit?: () => void
  onDelete?: () => void
}
Shows confidence dot if provided (green/yellow/red based on 0.9/0.7 threshold)
Edit and delete icons on right side
5. OnboardingStep.tsx — Reusable onboarding screen wrapper

interface OnboardingStepProps {
  step: number
  totalSteps: number
  children: React.ReactNode
}
Progress dots at top (filled = completed/current, empty = upcoming)
Animated transition between steps using react-native-reanimated
6. GoalCard.tsx — Selectable card for goal/activity selection

interface GoalCardProps {
  icon: string
  title: string
  description: string
  color: string
  selected: boolean
  onPress: () => void
}
Large card with icon, title, description
Selected state: accent border + subtle glow + checkmark
Haptic feedback on press
7. StreakBadge.tsx — Animated streak indicator

8. CameraView.tsx — Full-screen camera with capture overlay

9. AnalysisPreview.tsx — Photo + shimmer progress during AI analysis

10. FoodResultCard.tsx — Detected food item card in analysis results

New Hooks to Build
Create all in hooks/:

useOnboarding.ts — Manage onboarding step state + completion

export function useOnboarding() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState({ goal: '', activityLevel: '', weight: 0, height: 0, age: 0, gender: '' })
  const { user } = useUser()
  const queryClient = useQueryClient()
  
  const complete = async () => {
    const targets = calculateTargets(data)
    await supabase.from('profiles').update({ ...targets, onboarding_completed: true }).eq('id', user.id)
    queryClient.invalidateQueries({ queryKey: ['profile'] })
  }
}
useMeals.ts — Meals CRUD

export function useMeals(date?: string) {
  return useQuery({
    queryKey: ['meals', date],
    queryFn: async () => {
      const { data } = await supabase.from('meals').select('*, food_items(*)').eq('meal_date', date || new Date().toISOString().split('T')[0]).order('created_at')
      return data?.map(rowToMeal) ?? []
    },
    placeholderData: mockMeals
  })
}

export function useCreateMeal() { /* mutation */ }
export function useDeleteMeal() { /* mutation */ }
export function useUpdateMeal() { /* mutation */ }
useFoodItems.ts — Food items CRUD

export function useFoodItems(mealId: string) { /* query */ }
export function useCreateFoodItem() { /* mutation */ }
export function useDeleteFoodItem() { /* mutation */ }
useFoodScanner.ts — AI scan hook (spec detailed above)

useStats.ts — Weekly aggregation

export function useWeeklyStats() {
  return useQuery({
    queryKey: ['weekly_stats'],
    queryFn: async () => {
      const startDate = getWeekStart(new Date())
      const { data } = await supabase.from('meals').select('*').gte('meal_date', startDate).lte('meal_date', new Date())
      return aggregateByDay(data)
    },
    placeholderData: mockWeeklyStats
  })
}
useStreak.ts — Streak calculation and management

export function useStreak() {
  const { data: profile } = useProfile()
  
  const currentStreak = profile?.streak_current ?? 0
  const longestStreak = profile?.streak_longest ?? 0
  
  const checkStreak = async (todayCalories: number) => {
    const target = profile?.daily_calorie_target ?? 2000
    const withinTarget = Math.abs(todayCalories - target) <= 200
    const hasMeals = todayCalories > 0
    
    if (hasMeals && withinTarget) {
      // increment or maintain streak
    } else if (!hasMeals || todayCalories - target > 200) {
      // break streak
    }
  }
}
Use transformer functions pattern from template:

function rowToMeal(row: any): Meal {
  return {
    id: row.id,
    userId: row.user_id,
    mealType: row.meal_type,
    mealDate: row.meal_date,
    totalCalories: Number(row.total_calories),
    totalProtein: Number(row.total_protein),
    totalCarbs: Number(row.total_carbs),
    totalFat: Number(row.total_fat),
    foodItems: (row.food_items ?? []).map(rowToFoodItem),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}
Complete Implementation Order (follow exactly)
Phase 0: Pre-flight (30 minutes)

 Star https://github.com/8xsocial/template-mobile
 mkdir ai-logs — create logs folder immediately
 Clone template, npm install, verify app runs: npx expo start
 First commit: git add . && git commit -m "feat: initial commit from template"
Phase 1: Branding (1 hour)

 app.json: Change name → "CalTrack AI", slug → "caltrack-ai", scheme → "caltrack"
 lib/constants.ts: Set APP_NAME, APP_TAGLINE, APP_SCHEME, support contacts
 lib/theme.ts: Set ACCENT = '#FF6B6B' and update all derived values
 tailwind.config.js: Add accent: '#FF6B6B' to colors
 Update app icons in assets/ (use Expo default placeholders for now)
 Commit: git commit -m "feat: CalTrack AI branding"
Phase 2: Database (1 hour)

 Update supabase/migrations/20260418000000_app_domain.sql with all new tables and columns
 Run supabase db reset to apply
 Run npm run typecheck — verify 0 errors
 Commit: git commit -m "feat: add meals, food_items, foods tables + RLS"
Phase 3: Onboarding Rewrite (2-3 hours)

 Replace app/(onboarding)/index.tsx with 4-step quiz
 Create components/ui/OnboardingStep.tsx, GoalCard.tsx
 Create hooks/useOnboarding.ts
 Wire goal/activity data to Supabase profile update
 Test: fresh login → complete onboarding → lands on home with correct targets
 Commit: git commit -m "feat: 4-step onboarding with calorie calculation"
Phase 4: Scanner + AI (3-4 hours)

 Create lib/aiService.ts with mock database (30+ foods minimum)
 Create hooks/useFoodScanner.ts
 Create components/ui/CameraView.tsx, AnalysisPreview.tsx, FoodResultCard.tsx
 Create app/scanner.tsx — full camera → analyze → results → save flow
 Test: open scanner, take photo, see mock analysis, save meal, verify in diary
 Commit: git commit -m "feat: AI food scanner with camera + mock analysis"
Phase 5: Home Screen (2-3 hours)

 Create components/ui/MacroRings.tsx — animated SVG rings
 Create components/ui/MealCard.tsx, FoodItemRow.tsx
 Complete rewrite app/(tabs)/index.tsx
 Create hooks/useMeals.ts, hooks/useFoodItems.ts
 Wire meals to home screen, verify totals update
 Test: add meal → home shows correct calories and ring animation
 Commit: git commit -m "feat: home screen with macro rings + meal timeline"
Phase 6: Diary View (2 hours)

 Create app/diary/[date].tsx
 Add date navigation, summary card, collapsible meal sections
 Add FAB

 Phase 6: Diary View (2 hours) — CONTINUED

 Add swipe-to-delete with bottom sheet confirmation
 Add pull-to-refresh
 Test: navigate to diary, verify meals display, delete item, verify recalculation
 Commit: git commit -m "feat: daily food diary with meal management"
Phase 7: Stats + Streaks (2-3 hours)

 Create app/(tabs)/stats.tsx, add to _layout.tsx
 Create components/ui/BarChart.tsx — weekly stacked bars
 Create hooks/useStats.ts — aggregate meals by day
 Create hooks/useStreak.ts — streak calculation
 Create components/ui/StreakBadge.tsx
 Test: log meals across multiple days → verify bar chart + streak updates
 Commit: git commit -m "feat: weekly stats bar chart + streak tracking"
Phase 8: Polish + Animations (2 hours)

 Add skeleton loading states to all screens
 Animate MacroRings on mount (spring)
 Add haptic feedback on: camera capture, scan success, meal saved, streak milestone, delete, premium CTA
 Smooth page transitions (scanner → results → save)
 Confetti animation for streak milestones (7, 14, 30, 60, 90 days)
 Ensure ALL modals use bottom sheet — remove any Alert.alert() if found
 Test on iOS simulator AND Android emulator
 Commit: git commit -m "feat: animations, haptics, and polish"
Phase 9: Tests + CI (1 hour)

 Write tests: __tests__/useMeals.test.ts, __tests__/useFoodScanner.test.ts, __tests__/MacroRings.test.ts
 npm run typecheck — 0 errors
 npm test — all passing
 Verify .github/workflows/ci.yml runs correctly
 Commit: git commit -m "test: add unit tests for new hooks and components"
Phase 10: AI Logs + Submission (2 hours)

 Copy ALL AI conversation transcripts into ai-logs/ (Claude: ~/.claude/projects/.../ .jsonl files; Cursor: Export chat; Windsurf: Copy thread)
 Commit: git commit -m "chore: add AI development logs"
 Update README.md with project description, setup instructions, features list
 Capture 10-15 screenshots of all major screens (landing, onboarding, home, scanner, results, diary, stats, profile, upgrade)
 Record Loom walkthrough (3-5 min): intro + full end-to-end demo
 Write REFLECTION.md — honest write-up of what was easy, difficult, what you'd change
 Push to public GitHub: git remote add origin https://github.com/YOUR_USERNAME/cal-track-ai.git && git push -u origin main
 Verify repo is PUBLIC
Critical Rules — ZERO TOLERANCE
Rule	Enforcement
No hardcoded colors	Every color must come from lib/theme.ts or tailwind.config.js accent tokens
No comments in code	No //, no /* */, no TODO, no FIXME anywhere in any file
No Alert.alert()	ALL modals must use AppModal bottom sheet from components/ui/AppModal.tsx
No empty screens	Every screen must have placeholderData showing mock content instantly
TypeScript strict	npm run typecheck must return 0 errors before every commit
Tests pass	npm test must pass before every commit
AI logs mandatory	ai-logs/ folder must exist in repo root and contain transcripts. Missing = REJECTED
Public repo	Must be github.com/username/repo — no private, no ZIP
Dark mode only	No light mode fallback. Template already set to userInterfaceStyle: "dark"
Track analytics	Every new screen adds its name to EventName union in lib/analytics.ts
Haptics on key actions	Camera capture, scan success, meal saved, streak milestone
Bottom sheets only	No center popups. No Alert.alert(). No Prompt.alert().
Self-documenting code	Variable names and function names must make comments unnecessary
Analytics Event Names — Add ALL of These
Open lib/analytics.ts and add to the EventName union type:

export type EventName =
  | 'screen_viewed'
  | 'onboarding_step_1_viewed'
  | 'onboarding_step_2_viewed'
  | 'onboarding_step_3_viewed'
  | 'onboarding_step_4_viewed'
  | 'onboarding_completed'
  | 'food_scanned'
  | 'food_scanned_success'
  | 'food_scanned_failed'
  | 'food_scanned_limit_reached'
  | 'meal_logged'
  | 'meal_deleted'
  | 'meal_edited'
  | 'food_searched'
  | 'food_added_from_search'
  | 'meal_relogged'
  | 'scan_limits_reached'
  | 'upgrade_viewed'
  | 'upgrade_cta_tapped'
  | 'purchase_completed'
  | 'purchase_restored'
  | 'streak_milestone_reached'
  | 'streak_restore_purchased'
  | 'streak_broken'
  | 'stats_viewed'
  | 'stats_export_tapped'
  | 'settings_opened'
  | 'sign_out_tapped'
Every screen mount must call: track('screen_viewed', { screen_name: 'home' })

Haptic Feedback Map
Use expo-haptics on ALL of these:

import * as Haptics from 'expo-haptics'

// Camera capture
Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)

// Scan success
Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)

// Meal saved
Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)

// Streak milestone
Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy)

// Delete/remove
Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)

// Premium upgrade prompt
Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
Final Validation Gate
Before submitting, run ALL of these:

npm run typecheck        # Must show 0 errors
npm test                 # Must show all tests passing
npx expo start           # App must launch without red errors
Then manually verify:

Open app → lands on landing page (or skips to home in dev mode)
Complete onboarding → home screen shows with calculated targets
Tap "Scan Meal" → camera opens → capture photo → see analysis results → save → appears in diary
Home screen updates: calories increase, macro rings animate
Pull to refresh on home, search, stats tabs → data updates
Stats tab shows bar chart with 7 days of data
Streak increments correctly when meal logged within target
Free tier: after 3 scans, upgrade prompt appears
All modals slide from bottom — NO center popups
Every interactive element gives haptic feedback
Ready to Build
Start with Phase 0 right now. Create the ai-logs/ folder before touching any code. Then work through each phase sequentially — each phase depends on the previous one being complete.

When you paste this into your AI coding agent, it will build the entire app following these exact specs. If the agent asks for clarification, refer back to this document — every detail is already specified here.

Build order: Phase 0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10

No shortcuts. No skipped steps. Judges check everything in order — screenshots first, then logs, then code.