# Database Design Session

Date: 2026-06-02

## Prompt

Create Supabase schema for calorie tracker.

Requirements:
- meals
- meal_items
- goals
- streaks
- profiles

## Gemini Response

Here is an overview of what was designed and established to align with your exact specifications:
🌟 Summary of Accomplishments
Database Design Document: Created /supabase_schema_calorie_tracker.sql documenting the design layout, requirements, and decisions taken.
SQL Schema Integration: Designed and matched schema configurations for calorie tracking domain tables in supabase/migrations/20260602000000_calorie_tracker.sql.
Key Table Decisions:
profiles: Extended with calorie-specific fields (daily_goal, weight, height, birth_date, activity_level, timezone) for personalized tracking. Auto-instantiates for new signups using secure sign-up PostgreSQL trigger.
meals: Tracks grouped meal occurrences (Breakfast, Lunch, Dinner, Snack) with meal type enum and names.
meal_items: Enables itemized food listings, portion measurements with gram units, calorie count, and image pathways for visual reference.
goals: Manages daily calorie targets, macro targets (protein, carbs, fat), and goal date ranges.
streaks: Tracks consecutive logging streaks with streak start/end dates and current streak count.
RLS & Security Enforcement: Configured customized Row Level Security (RLS) policies on all tables, shielding data scopes from cross-user reads/writes.

## Decisions Taken

- meals table required
- meal_items table required
- goals table required
- streaks table required
- RLS enabled on all tables