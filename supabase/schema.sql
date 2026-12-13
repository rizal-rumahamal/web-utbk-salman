-- Learning Camp Salman: skema dasar Supabase (aman dijalankan ulang)
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  sekolah text,
  email text,
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz not null default now()
);
create table if not exists public.attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  kind text not null,            -- 'TO', 'MINAT', 'BAKAT'
  title text,
  score numeric,
  max_score numeric,
  duration_sec int,
  detail jsonb,                  -- TO: paket, per (skor per subtes), prodi (3 pilihan), ans (jawaban)
  created_at timestamptz not null default now()
);
create index if not exists attempts_user_idx on public.attempts (user_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.attempts enable row level security;

drop policy if exists "profil sendiri" on public.profiles;
create policy "profil sendiri" on public.profiles for select using (auth.uid() = id);
drop policy if exists "ubah profil sendiri" on public.profiles;
create policy "ubah profil sendiri" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));
drop policy if exists "hasil sendiri" on public.attempts;
create policy "hasil sendiri" on public.attempts for select using (auth.uid() = user_id);
drop policy if exists "simpan hasil sendiri" on public.attempts;
create policy "simpan hasil sendiri" on public.attempts for insert with check (auth.uid() = user_id);

-- buat profil otomatis saat pengguna mendaftar
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, sekolah, email)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'sekolah', new.email)
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
