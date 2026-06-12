# CalTrack AI — AI-Powered Nutrition & Habit Tracker

![CalTrack AI Banner](./screenshotss/caltrack_ai_banner.png)

An elegant, premium mobile and web ecosystem for automated nutrition tracking. Snap a photo of your meal, get a full itemized macro breakdown via Google Gemini, and build healthy logging habits with streaks and interactive metrics.

---

## 🚀 Key Features

* **📷 AI Food Recognition & Vision Plates** — Upload or snap a photo of any meal to get an instant, itemized breakdown of calories, protein, carbs, fat, fiber, sugar, sodium, and cholesterol, complete with AI confidence scores and nutrition tips.
* **🌀 Animated Macro Rings** — Beautiful, real-time SVG progress visualization rings for daily targets (Protein, Carbs, Fats) with micro-animations.
* **🎛️ Mifflin-St Jeor Biometric Calculator** — Interactive onboarding wizard that calculates BMR, TDEE, and daily macro ratios based on user age, gender, height, weight, activity level, and targets (Deficit, Maintenance, Surplus).
* **🔒 Passwordless Gmail OTP Auth** — Secure email sign-in with built-in email normalization (strips '+' and '.' alias variations) and anti-brute force client lockout.
* **📊 Weekly Stacked Analytics** — Custom interactive stacked bar charts showing macro and calorie intake histories.
* **🔥 Consistency Streak Tracker** — Daily logging accountability loop with progressive milestones and visual indicator badges.

---

## 📱 App Showcase

| Welcome Screen | OTP Authentication | Biometric Onboarding |
|:---:|:---:|:---:|
| <img src="./screenshotss/Splash%20screen.png" width="220" alt="Splash Screen" /> | <img src="./screenshotss/log%20in.png" width="220" alt="Login OTP Screen" /> | <img src="./screenshotss/User%20Activity.png" width="220" alt="Activity Selection" /> |

| User Goals | Dashboard & Macro Rings | Camera Scan |
|:---:|:---:|:---:|
| <img src="./screenshotss/User%20Goal.png" width="220" alt="Goal Setup" /> | <img src="./screenshotss/Dashboard.png" width="220" alt="Dashboard View" /> | <img src="./screenshotss/AI%20scan%20with%20camera.png" width="220" alt="Camera View" /> |

| AI Meal Analysis | Weekly Analytics | Profile & Settings |
|:---:|:---:|:---:|
| <img src="./screenshotss/AI%20Analysis.png" width="220" alt="AI Scan Breakdown" /> | <img src="./screenshotss/Stats.png" width="220" alt="Stacked Bar Analytics" /> | <img src="./screenshotss/User%20Profile.png" width="220" alt="Biometric Profile" /> |

---

## 🛠️ Technology Stack

| Platform / Layer | Technologies Used |
|---|---|
| **Mobile Client** | React Native, Expo SDK ~55, TypeScript, Expo Router |
| **Styling & Theme** | Tailwind CSS (Nativewind), Custom Dark Theme |
| **State & Data** | TanStack React Query, React Context, Axios |
| **Animations** | React Native Reanimated, React Native SVG |
| **API Proxy** | Express.js, TypeScript, GoogleGenAI (Gemini 3.5 Flash) |
| **Database & Auth** | Supabase, PostgreSQL, Row Level Security (RLS) |
| **Infrastructure** | RevenueCat (Billing), PostHog (Analytics), Sentry (Monitoring) |

---

## 📂 Project Structure

```
├── calorie-ai-tracker/      # Web Client & API Proxy (Express)
│   ├── src/                 # React Vite Code
│   ├── server.ts            # Express server (Gemini API routes)
│   └── package.json
│
├── template-mobile/         # Mobile App Workspace (Expo)
│   ├── app/                 # Expo Router App (Tabs, Auth, Onboarding)
│   ├── components/          # Reusable Native UI & Macro Rings
│   ├── contexts/            # React Auth, Toast, Onboarding contexts
│   └── package.json
│
├── screenshotss/            # Repository visual resources & screenshots
├── supabase_schema.sql      # Database configuration & triggers
└── README.md                # Project documentation
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js 20 LTS
- Supabase CLI & Docker (or a cloud Supabase project)

### 1. Backend & Web Client Configuration
```bash
# Navigate to backend directory
cd calorie-ai-tracker

# Install packages
npm install

# Configure environments (.env file)
# GEMINI_API_KEY=your_key_here

# Run backend (Port 3000)
npm run dev
```

### 2. Mobile Client Configuration
```bash
# Navigate to mobile directory
cd template-mobile

# Install packages
npm install --legacy-peer-deps

# Start Metro Bundler
npx expo start
```
*Press `a` for Android emulator, `i` for iOS simulator, or scan the Metro QR code inside the Expo Go app.*

---

## 🔒 Database Schema (Supabase PostgreSQL)

The backend runs on PostgreSQL with Row Level Security enabled. Key structures:
* **`profiles`**: User biometric records. Integrates automatically with `auth.users` via triggers upon email signups.
* **`daily_logs`**: Performance-optimized cached aggregates of calories, macros, and water intake records.
* **`meals`**: Logged meal categories (Breakfast, Lunch, Dinner, Snack).
* **`meal_items`**: Portion sizes (in grams), macros, calories, and AI confidence estimates.

---

## 📜 License
This project is licensed under the MIT License.
