-- ============================================================================
-- Calorie AI Tracker - Supabase PostgreSQL Schema
-- Production-ready schema with RLS, indexes, and triggers
-- ============================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================================
-- ENUM TYPES
-- ============================================================================

create type gender_type as enum ('male', 'female', 'other');

create type activity_level_type as enum ('sedentary', 'light', 'moderate', 'active', 'very_active');

create type goal_type as enum ('weight_loss', 'weight_maintenance', 'muscle_gain');

create type meal_type as enum ('breakfast', 'lunch', 'dinner', 'snack');

-- ============================================================================
-- PROFILES TABLE (extends auth.users)
-- ============================================================================

create table public.profiles (
    id                 uuid        primary key references auth.users(id) on delete cascade,
    display_name       text,
    avatar_url         text,
    email              text,
    gender             gender_type,
    birth_date         date,
    height_cm          decimal(5,2),
    weight_kg          decimal(5,2),
    activity_level     activity_level_type,
    goal_type          goal_type,
    daily_calorie_goal integer     default 2000,
    bmr                integer,
    timezone           text        default 'UTC',
    onboarding_completed boolean    default false,
    current_streak     integer     default 0,
    longest_streak     integer     default 0,
    last_logged_date   date,
    created_at         timestamptz default now(),
    updated_at         timestamptz default now()
);

comment on table public.profiles is 'User profile with calorie tracking metadata, extended from auth.users.';

-- ============================================================================
-- DAILY LOGS TABLE
-- ============================================================================

create table public.daily_logs (
    id                uuid        primary key default gen_random_uuid(),
    user_id           uuid        references auth.users(id) on delete cascade not null,
    log_date          date        not null default current_date,
    water_intake_ml   integer     default 0,
    recorded_weight_kg decimal(5,2),
    total_calories    integer     default 0,
    total_protein     integer     default 0,
    total_carbs       integer     default 0,
    total_fat         integer     default 0,
    created_at        timestamptz default now(),
    updated_at        timestamptz default now()
);

-- ============================================================================
-- MEALS TABLE
-- ============================================================================

create table public.meals (
    id          uuid        primary key default gen_random_uuid(),
    user_id     uuid        references auth.users(id) on delete cascade not null,
    meal_type   meal_type   not null,
    name        text,
    logged_at   timestamptz not null default now(),
    total_calories integer  default 0,
    created_at  timestamptz default now(),
    updated_at  timestamptz default now()
);

-- ============================================================================
-- MEAL ITEMS TABLE
-- ============================================================================

create table public.meal_items (
    id          uuid        primary key default gen_random_uuid(),
    meal_id     uuid        references meals(id) on delete cascade not null,
    user_id     uuid        references auth.users(id) on delete cascade not null,
    name        text        not null,
    grams       decimal(8,2) not null,
    calories    integer     not null,
    protein_g   decimal(6,2),
    carbs_g     decimal(6,2),
    fat_g       decimal(6,2),
    category    text,
    image_url   text,
    confidence_score decimal(3,2),
    created_at  timestamptz default now(),
    updated_at  timestamptz default now()
);

-- ============================================================================
-- INDEXES
-- ============================================================================

-- Profiles indexes
create index idx_profiles_user_id on public.profiles(id);
create index idx_profiles_onboarding on public.profiles(onboarding_completed);
create index idx_profiles_streak on public.profiles(current_streak desc);

-- Daily logs indexes
create index idx_daily_logs_user_date on public.daily_logs(user_id, log_date);
create index idx_daily_logs_date on public.daily_logs(log_date);

-- Meals indexes
create index idx_meals_user_logged on public.meals(user_id, logged_at desc);
create index idx_meals_user_date on public.meals(user_id, meal_type);

-- Meal items indexes
create index idx_meal_items_meal on public.meal_items(meal_id);
create index idx_meal_items_user on public.meal_items(user_id);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Profiles RLS
alter table public.profiles enable row level security;

create policy "Profiles are publicly readable"
    on public.profiles for select
    using (true);

create policy "Users can update own profile"
    on public.profiles for update
    using (auth.uid() = id);

create policy "Users can insert own profile"
    on public.profiles for insert
    with check (auth.uid() = id);

-- Daily Logs RLS
alter table public.daily_logs enable row level security;

create policy "Users can read own daily logs"
    on public.daily_logs for select
    using (auth.uid() = user_id);

create policy "Users can insert own daily logs"
    on public.daily_logs for insert
    with check (auth.uid() = user_id);

create policy "Users can update own daily logs"
    on public.daily_logs for update
    using (auth.uid() = user_id);

-- Meals RLS
alter table public.meals enable row level security;

create policy "Users can read own meals"
    on public.meals for select
    using (auth.uid() = user_id);

create policy "Users can insert own meals"
    on public.meals for insert
    with check (auth.uid() = user_id);

create policy "Users can update own meals"
    on public.meals for update
    using (auth.uid() = user_id);

create policy "Users can delete own meals"
    on public.meals for delete
    using (auth.uid() = user_id);

-- Meal Items RLS
alter table public.meal_items enable row level security;

create policy "Users can read own meal items"
    on public.meal_items for select
    using (auth.uid() = user_id);

create policy "Users can insert own meal items"
    on public.meal_items for insert
    with check (auth.uid() = user_id);

create policy "Users can update own meal items"
    on public.meal_items for update
    using (auth.uid() = user_id);

create policy "Users can delete own meal items"
    on public.meal_items for delete
    using (auth.uid() = user_id);

-- ============================================================================
-- TRIGGERS
-- ============================================================================

-- Auto-update updated_at timestamp
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

-- Apply updated_at triggers
create trigger trg_profiles_updated_at
    before update on public.profiles
    for each row execute function public.set_updated_at();

create trigger trg_daily_logs_updated_at
    before update on public.daily_logs
    for each row execute function public.set_updated_at();

create trigger trg_meals_updated_at
    before update on public.meals
    for each row execute function public.set_updated_at();

create trigger trg_meal_items_updated_at
    before update on public.meal_items
    for each row execute function public.set_updated_at();

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
    insert into public.profiles (id, email)
    values (new.id, new.email)
    on conflict (id) do nothing;
    return new;
end;
$$;

create trigger on_auth_user_created
    after insert on auth.users
    for each row execute procedure public.handle_new_user();

-- ============================================================================
-- DATABASE NOTES
-- ============================================================================

-- Apply with: supabase db reset (local) or supabase db push (remote)
-- Enable email auth in Supabase dashboard: Authentication > Providers > Email