create extension if not exists "pgcrypto";

create table if not exists public.playlists (
  id uuid primary key default gen_random_uuid(),
  youtube_playlist_id text not null unique,
  title text not null,
  thumbnail_url text,
  video_count integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  youtube_video_id text not null unique,
  playlist_id uuid not null references public.playlists(id) on delete cascade,
  title text not null,
  thumbnail_url text,
  is_short boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_playlists_youtube_playlist_id
  on public.playlists (youtube_playlist_id);

create index if not exists idx_videos_youtube_video_id
  on public.videos (youtube_video_id);

create index if not exists idx_videos_playlist_id
  on public.videos (playlist_id);

alter table public.playlists enable row level security;
alter table public.videos enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'playlists'
      and policyname = 'Allow read playlists for authenticated users'
  ) then
    create policy "Allow read playlists for authenticated users"
      on public.playlists
      for select
      to authenticated
      using (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'videos'
      and policyname = 'Allow read videos for authenticated users'
  ) then
    create policy "Allow read videos for authenticated users"
      on public.videos
      for select
      to authenticated
      using (true);
  end if;
end
$$;
