# Reflection - Cal AI Tracker Development

**Date**: 2026-06-04

## What was easy

- Using Expo Router's file-based navigation made screen creation and routing straightforward
- Supabase authentication with OTP was pre-configured in the template
- Auto-profile creation trigger (handle_new_user) streamlined user onboarding
- TanStack Query patterns from the template made data fetching hooks consistent
- UI components (Button, Card, Text) from the template provided a unified design system
- Row Level Security (RLS) policies were simple to replicate across tables

## What was difficult

- Designing a normalized database schema that efficiently handles meals, meal_items, and daily aggregations
- Implementing BMR calculation logic accurately across different genders and activity levels
- Managing form state across multiple onboarding steps without prop drilling
- Ensuring TypeScript types align between mock data, hooks, and database schema
- Updating the auth guard to read onboarding status from profiles table instead of user metadata
- Coordinating database migrations with existing template schema

## What I learned

- Production-level mobile architecture using React Native + Expo Router + Supabase
- PostgreSQL triggers and RLS policies for secure multi-tenant data isolation
- BMR (Basal Metabolic Rate) calculation formulas (Mifflin-St Jeor equation)
- Expo Router's Stack.Protected guard pattern for conditional navigation
- Animated transitions with react-native-reanimated for smooth UI interactions
- TypeScript generic patterns for type-safe form state management

## Future Improvements

- Barcode scanning for quick food entry
- Offline mode with AsyncStorage sync when online
- Personalized meal recommendations using AI analysis
- Wearable device integration for automatic activity tracking
- Photo analysis with computer vision for automatic calorie estimation
- Social sharing features for progress comparison
- Integration with health apps (Apple Health, Google Fit)
- Dark mode and custom theming options
- Multi-language support via i18next