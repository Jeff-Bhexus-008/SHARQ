create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  username text unique,
  avatar_url text,
  bio text,
  website text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  description text,
  category text not null,
  thumbnail_url text,
  stream_id text,
  playback_url text,
  status text not null default 'draft' check (status in ('draft', 'processing', 'published', 'rejected')),
  visibility text not null default 'private' check (visibility in ('public', 'followers', 'private')),
  video_url text,
  duration_seconds integer,
  view_count bigint not null default 0,
  like_count bigint not null default 0,
  comment_count bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references public.videos (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  body text not null check (length(trim(body)) > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.video_likes (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references public.videos (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (video_id, user_id)
);

create table if not exists public.follows (
  id uuid primary key default gen_random_uuid(),
  follower_id uuid not null references auth.users (id) on delete cascade,
  creator_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (follower_id, creator_id)
);

create table if not exists public.saved_videos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  video_id uuid not null references public.videos (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, video_id)
);

create table if not exists public.video_views (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references public.videos (id) on delete cascade,
  user_id uuid references auth.users (id) on delete set null,
  viewed_at timestamptz not null default now()
);

create index if not exists idx_videos_creator_id on public.videos (creator_id);
create index if not exists idx_videos_status_visibility on public.videos (status, visibility, published_at desc);
create index if not exists idx_videos_category on public.videos (category);
create index if not exists idx_comments_video_id on public.comments (video_id, created_at desc);
create index if not exists idx_likes_video_id on public.video_likes (video_id);
create index if not exists idx_follows_creator_id on public.follows (creator_id);
create index if not exists idx_saved_videos_user_id on public.saved_videos (user_id);
create index if not exists idx_video_views_video_id on public.video_views (video_id, viewed_at desc);

alter table public.profiles enable row level security;
alter table public.videos enable row level security;
alter table public.comments enable row level security;
alter table public.video_likes enable row level security;
alter table public.follows enable row level security;
alter table public.saved_videos enable row level security;
alter table public.video_views enable row level security;

create policy "Public profiles are viewable" on public.profiles
  for select using (true);

create policy "Users can update their own profile" on public.profiles
  for update using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users can insert their own profile" on public.profiles
  for insert with check (auth.uid() = id);

create policy "Anyone can read published public videos" on public.videos
  for select using (status = 'published' and visibility = 'public');

create policy "Users can read their own draft or private videos" on public.videos
  for select using (auth.uid() = creator_id);

create policy "Users can insert their own videos" on public.videos
  for insert with check (auth.uid() = creator_id);

create policy "Users can update their own videos" on public.videos
  for update using (auth.uid() = creator_id)
  with check (auth.uid() = creator_id);

create policy "Users can delete their own videos" on public.videos
  for delete using (auth.uid() = creator_id);

create policy "Public can read comments on public videos" on public.comments
  for select using (
    exists (
      select 1 from public.videos v
      where v.id = comments.video_id
        and v.status = 'published'
        and v.visibility = 'public'
    )
  );

create policy "Users can insert comments on public videos" on public.comments
  for insert with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.videos v
      where v.id = comments.video_id
        and v.status = 'published'
        and v.visibility in ('public', 'followers')
    )
  );

create policy "Users can update their own comments" on public.comments
  for update using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own comments" on public.comments
  for delete using (auth.uid() = user_id);

create policy "Anyone can read likes on public videos" on public.video_likes
  for select using (
    exists (
      select 1 from public.videos v
      where v.id = video_likes.video_id
        and v.status = 'published'
        and v.visibility = 'public'
    )
  );

create policy "Users can manage their own likes" on public.video_likes
  for insert with check (auth.uid() = user_id)
  for update using (auth.uid() = user_id)
  with check (auth.uid() = user_id)
  for delete using (auth.uid() = user_id);

create policy "Anyone can read follows" on public.follows
  for select using (true);

create policy "Users can manage their own follows" on public.follows
  for insert with check (auth.uid() = follower_id)
  for update using (auth.uid() = follower_id)
  with check (auth.uid() = follower_id)
  for delete using (auth.uid() = follower_id);

create policy "Users can read saved videos" on public.saved_videos
  for select using (auth.uid() = user_id);

create policy "Users can manage their own saved videos" on public.saved_videos
  for insert with check (auth.uid() = user_id)
  for update using (auth.uid() = user_id)
  with check (auth.uid() = user_id)
  for delete using (auth.uid() = user_id);

create policy "Users can insert view events" on public.video_views
  for insert with check (auth.uid() = user_id or user_id is null);

create policy "Users can read their own view events" on public.video_views
  for select using (auth.uid() = user_id or auth.uid() is null);

create trigger set_public_profiles_updated_at
before update on public.profiles
for each row execute procedure moddatetime(updated_at);

create trigger set_public_videos_updated_at
before update on public.videos
for each row execute procedure moddatetime(updated_at);
