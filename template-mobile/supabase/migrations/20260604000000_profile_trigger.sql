-- ============================================================================
-- Profile Auto-Creation Trigger
-- Creates public.profiles row automatically on auth.users signup
-- ============================================================================

-- Auto-create profile on signup with default values for calorie tracking
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
    insert into public.profiles (id, email, onboarding_completed)
    values (new.id, new.email, false)
    on conflict (id) do nothing;
    return new;
end;
$$;

-- Trigger on auth.users insert
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute procedure public.handle_new_user();

-- Enable the trigger
-- Note: Supabase may require additional permissions for auth schema access
-- Grant necessary permissions if trigger fails:
-- grant usage on schema public to postgres;
-- grant insert on table public.profiles to postgres;