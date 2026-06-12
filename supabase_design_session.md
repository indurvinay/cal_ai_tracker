# Database Design Session

**Date:** 2026-06-02

## Requirements

- `meals` — Meal entries grouped by type (breakfast, lunch, dinner, snack)
- `meal_items` — Individual food items within meals
- `goals` — User calorie and macro targets
- `streaks` — Consecutive logging streak tracking
- `profiles` — User biometrics and preferences

## Schema

Implemented in `supabase/migrations/20260602000000_calorie_tracker.sql` and standalone `supabase_schema.sql`.

### profiles
Extended from `auth.users` with:
- `daily_calorie_target`, `daily_protein_target`, `daily_carbs_target`, `daily_fat_target`
- `goal` (lose/maintain/build), `activity_level` (sedentary/light/moderate/very_active)
- `onboarding_completed`, `streak_current`, `streak_longest`, `streak_last_date`
- `scans_today`, `scans_last_reset`
- Auto-created on signup via `handle_new_user` trigger

### meals
- `user_id` → profiles
- `meal_type` enum: breakfast, lunch, dinner, snack
- `meal_date`, `total_calories`, `total_protein`, `total_carbs`, `total_fat`
- `deleted_at` soft delete

### meal_items
- `meal_id` → meals (ON DELETE CASCADE)
- `name`, `portion`, `calories`, `protein`, `carbs`, `fat`
- `source` enum: ai_scan, barcode, manual, search
- `image_uri`, `deleted_at`

### daily_logs
- `user_id`, `log_date` (UNIQUE constraint)
- `water_intake_ml`, `recorded_weight_kg`

### foods
- Static search corpus with `name`, `serving`, `calories`, `protein`, `carbs`, `fat`
- `category` enum: protein, grains, vegetables, fruits, dairy, snacks, beverages, other
- Public read access

## Security

Row Level Security enabled on all user tables:
- Users can read/update/delete only their own records
- `foods` table readable by all (public search)
- Indexes on `meals(user_id, meal_date)`, `meal_items(meal_id)`, `foods(name)`

## Decisions

- meals and meal_items tables required with CASCADE delete
- Goals and streaks stored on profiles for performance
- RLS enabled on all tables
- Mifflin-St Jeor for BMR calculation during onboarding
