# Calorie AI Tracker - Database Design Document

Date: 2026-06-02

## Overview

This document describes the Supabase PostgreSQL schema for the Calorie AI Tracker application, designed for tracking daily calorie intake, meal logging, goal setting, and streak monitoring.

## Key Product Features

- **Integrated Secure Authentication**: Dynamic sign-up workflows, secure local-first sessions, instant profile bootstrapping
- **AI Food Recognition & Vision Plates**: Identifies meals, estimates portion sizes, categorizes food families, tags nutrient composition
- **Granular Daily Meal Diary**: Segmented logging for breakfast, lunch, dinner, snacks with micro-ingredient index
- **Responsive Deficit Analytics**: Animated circular progress rings tracking calories, proteins, carbs, fats
- **Daily Target Goals**: Real-time BMR calculation customized for deficits, weight maintenance, or muscle development
- **Daily Streaks Registry**: Day-to-day logging habit loop for continuous physical accountability

## Schema Design

### Profiles Extension

Extends the base `auth.users` profiles table with calorie-specific fields:

| Column | Type | Description |
|--------|------|-------------|
| `daily_calorie_goal` | integer | User's daily calorie target (default: 2000) |
| `weight_kg` | decimal(5,2) | User's weight in kilograms |
| `height_cm` | decimal(5,2) | User's height in centimeters |
| `birth_date` | date | User's birth date for age calculation |
| `activity_level` | text | Activity level enum: sedentary, light, moderate, active, very_active |
| `timezone` | text | User's timezone (default: UTC) |

### Tables

#### Meals

Stores meal entries grouped by type and user:

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid (PK) | Unique meal identifier |
| `user_id` | uuid (FK) | References auth.users(id) |
| `name` | text | Optional meal name |
| `meal_type` | meal_type | Enum: breakfast, lunch, dinner, snack |
| `logged_at` | timestamptz | When meal was logged (default: now()) |

#### Meal Items

Individual food items within a meal:

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid (PK) | Unique food item identifier |
| `meal_id` | uuid (FK) | References meals(id) |
| `user_id` | uuid (FK) | References auth.users(id) |
| `name` | text (NOT NULL) | Food name |
| `grams` | decimal(8,2) (NOT NULL) | Portion size in grams |
| `calories` | integer (NOT NULL) | Total calories |
| `protein_g` | decimal(6,2) | Protein in grams |
| `carbs_g` | decimal(6,2) | Carbohydrates in grams |
| `fat_g` | decimal(6,2) | Fat in grams |
| `image_url` | text | Optional food image URL |

#### Goals

User's calorie and macro targets:

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid (PK) | Unique goal identifier |
| `user_id` | uuid (FK) | References auth.users(id) |
| `target_calories` | integer (NOT NULL) | Calorie target |
| `protein_target` | integer | Protein target in grams |
| `carbs_target` | integer | Carbs target in grams |
| `fat_target` | integer | Fat target in grams |
| `goal_type` | text | Enum: daily, weekly, monthly |
| `status` | goal_status | Enum: active, completed, failed |
| `start_date` | date | Goal start date (default: current_date) |
| `end_date` | date | Goal end date (optional) |

#### Streaks

Tracks consecutive daily logging:

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid (PK) | Unique streak identifier |
| `user_id` | uuid (FK) | References auth.users(id) |
| `current_streak` | integer (NOT NULL) | Current consecutive days (default: 0) |
| `longest_streak` | integer (NOT NULL) | Highest streak achieved (default: 0) |
| `last_logged_at` | date | Last logging date |
| `streak_start` | date | Streak start date |

#### Weight Logs

Tracks daily weight entries:

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid (PK) | Unique log identifier |
| `user_id` | uuid (FK) | References auth.users(id) |
| `weight_kg` | decimal(5,2) (NOT NULL) | Weight in kilograms |
| `logged_at` | timestamptz | When logged (default: now()) |
| `created_at` | timestamptz | Record creation time |

## Row Level Security (RLS)

All tables have RLS enabled with user-isolated policies:
- Users can read their own records only
- Users can insert records for themselves
- Users can update their own records

## Migration

File: `supabase/migrations/20260602000000_calorie_tracker.sql`

Run with: `supabase db reset` (local) or `supabase db push` (remote)

## Gemini Response

🌟 Summary of Accomplishments
Database Design Document: Created /supabase_schema_calorie_tracker.sql documenting the design layout, requirements, and decisions taken.
SQL Schema Integration: Designed schema configurations for calorie tracking domain tables.
Key Table Decisions:
profiles: Extended with calorie-specific fields for personalized tracking. Auto-instantiates for new signups via secure sign-up PostgreSQL trigger.
meals: Tracks grouped meal occurrences (Breakfast, Lunch, Dinner, Snack) with meal type enum and names.
meal_items: Enables itemized food listings, portion measurements with gram units, calorie count, and image pathways for visual reference.
goals: Manages daily calorie targets, macro targets (protein, carbs, fat), and goal date ranges.
streaks: Tracks consecutive logging streaks with streak start/end dates and current streak count.
RLS & Security Enforcement: Configured customized Row Level Security (RLS) policies on all tables.

## Decisions Taken

- meals table required
- meal_items table required
- goals table required
- streaks table required
- RLS enabled on all tables