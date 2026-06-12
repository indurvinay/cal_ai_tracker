-- Calorie tracker schema: meals, meal_items, goals, streaks, weight_logs
-- Extends profiles with calorie-specific fields.

-- ── Extend profiles ──────────────────────────────────────────────────────────

alter table public.profiles add column if not exists daily_calorie_goal integer default 2000;
alter table public.profiles add column if not exists weight_kg decimal(5,2);
alter table public.profiles add column if not exists height_cm decimal(5,2);
alter table public.profiles add column if not exists birth_date date;
alter table public.profiles add column if not exists activity_level text check (activity_level in ('sedentary', 'light', 'moderate', 'active', 'very_active'));
alter table public.profiles add column if not exists timezone text default 'UTC';

-- ── Enums ────────────────────────────────────────────────────────────────────

create type meal_type as enum ('breakfast', 'lunch', 'dinner', 'snack');
create type goal_status as enum ('active', 'completed', 'failed');

-- ── Meals ────────────────────────────────────────────────────────────────────

create table meals (
    id          uuid primary key default gen_random_uuid(),
    user_id     uuid references auth.users(id) on delete cascade not null,
    name        text,
    meal_type   meal_type not null,
    logged_at   timestamptz not null default now(),
    created_at  timestamptz not null default now(),
    updated_at  timestamptz not null default now()
);

alter table meals enable row level security;

create policy "Users can read own meals"
    on meals for select using (auth.uid() = user_id);

create policy "Users can insert own meals"
    on meals for insert with check (auth.uid() = user_id);

create policy "Users can update own meals"
    on meals for update using (auth.uid() = user_id);

create trigger set_meals_updated_at
    before update on meals
    for each row execute function set_updated_at();

-- ── Meal Items ────────────────────────────────────────────────────────────────

create table meal_items (
    id          uuid primary key default gen_random_uuid(),
    meal_id     uuid references meals(id) on delete cascade not null,
    user_id     uuid references auth.users(id) on delete cascade not null,
    name        text not null,
    grams       decimal(8,2) not null,
    calories    integer not null,
    protein_g   decimal(6,2),
    carbs_g     decimal(6,2),
    fat_g       decimal(6,2),
    image_url   text,
    created_at  timestamptz not null default now(),
    updated_at  timestamptz not null default now()
);

alter table meal_items enable row level security;

create policy "Users can read own meal items"
    on meal_items for select using (auth.uid() = user_id);

create policy "Users can insert own meal items"
    on meal_items for insert with check (auth.uid() = user_id);

create policy "Users can update own meal items"
    on meal_items for update using (auth.uid() = user_id);

create trigger set_meal_items_updated_at
    before update on meal_items
    for each row execute function set_updated_at();

-- ── Goals ────────────────────────────────────────────────────────────────────

create table goals (
    id              uuid primary key default gen_random_uuid(),
    user_id         uuid references auth.users(id) on delete cascade not null,
    target_calories integer not null,
    protein_target  integer,
    carbs_target    integer,
    fat_target      integer,
    goal_type       text check (goal_type in ('daily', 'weekly', 'monthly')),
    status          goal_status not null default 'active',
    start_date      date not null default current_date,
    end_date        date,
    created_at      timestamptz not null default now(),
    updated_at      timestamptz not null default now()
);

alter table goals enable row level security;

create policy "Users can read own goals"
    on goals for select using (auth.uid() = user_id);

create policy "Users can insert own goals"
    on goals for insert with check (auth.uid() = user_id);

create policy "Users can update own goals"
    on goals for update using (auth.uid() = user_id);

create trigger set_goals_updated_at
    before update on goals
    for each row execute function set_updated_at();

-- ── Streaks ────────────────────────────────────────────────────────────────────

create table streaks (
    id              uuid primary key default gen_random_uuid(),
    user_id         uuid references auth.users(id) on delete cascade not null,
    current_streak  integer not null default 0,
    longest_streak  integer not null default 0,
    last_logged_at  date,
    streak_start    date,
    created_at      timestamptz not null default now(),
    updated_at      timestamptz not null default now()
);

alter table streaks enable row level security;

create policy "Users can read own streaks"
    on streaks for select using (auth.uid() = user_id);

create policy "Users can insert own streaks"
    on streaks for insert with check (auth.uid() = user_id);

create policy "Users can update own streaks"
    on streaks for update using (auth.uid() = user_id);

create trigger set_streaks_updated_at
    before update on streaks
    for each row execute function set_updated_at();

-- ── Weight Logs ─────────────────────────────────────────────────────────────────

create table weight_logs (
    id          uuid primary key default gen_random_uuid(),
    user_id     uuid references auth.users(id) on delete cascade not null,
    weight_kg   decimal(5,2) not null,
    logged_at   timestamptz not null default now(),
    created_at  timestamptz not null default now()
);

alter table weight_logs enable row level security;

create policy "Users can read own weight logs"
    on weight_logs for select using (auth.uid() = user_id);

create policy "Users can insert own weight logs"
    on weight_logs for insert with check (auth.uid() = user_id);

create policy "Users can update own weight logs"
    on weight_logs for update using (auth.uid() = user_id);