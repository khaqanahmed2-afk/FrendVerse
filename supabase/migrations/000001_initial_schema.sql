-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Table: users (extends Supabase auth.users)
create table public.users (
  id uuid references auth.users not null primary key,
  email text,
  name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: templates
create table public.templates (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  slug text not null unique,
  status text not null check (status in ('available', 'locked')) default 'locked',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Insert default templates
insert into public.templates (name, slug, status) values
  ('Golden Memories', 'golden-memories', 'available'),
  ('Polaroid Memories', 'polaroid-memories', 'locked'),
  ('Scrapbook', 'scrapbook', 'locked'),
  ('Vintage Letter', 'vintage-letter', 'locked'),
  ('Retro Journal', 'retro-journal', 'locked'),
  ('Anime Memories', 'anime-memories', 'locked'),
  ('Minimal Love', 'minimal-love', 'locked');

-- Table: music_tracks
create table public.music_tracks (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  url text, -- nullable because placeholder tracks might not have a URL
  status text not null check (status in ('available', 'coming_soon', 'no_music')) default 'coming_soon',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Insert placeholder music
insert into public.music_tracks (name, status) values
  ('No Music', 'no_music'),
  ('Coming Soon', 'coming_soon');

-- Table: cards
create table public.cards (
  id uuid default uuid_generate_v4() primary key,
  slug text not null unique,
  user_id uuid references public.users(id), -- nullable, in case guest mode is allowed
  your_name text not null,
  friend_name text not null,
  recipient_name text not null,
  custom_message text,
  hidden_message text,
  music_id uuid references public.music_tracks(id),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: shares
create table public.shares (
  id uuid default uuid_generate_v4() primary key,
  card_id uuid references public.cards(id) not null,
  views integer default 0 not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: analytics
create table public.analytics (
  id uuid default uuid_generate_v4() primary key,
  card_id uuid references public.cards(id) not null,
  opens integer default 0 not null,
  shares integer default 0 not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Row Level Security (RLS)

-- Users table
alter table public.users enable row level security;
create policy "Users can view their own profile" on public.users for select using (auth.uid() = id);
create policy "Users can update their own profile" on public.users for update using (auth.uid() = id);

-- Templates table
alter table public.templates enable row level security;
create policy "Templates are viewable by everyone" on public.templates for select using (true);

-- Music tracks table
alter table public.music_tracks enable row level security;
create policy "Music tracks are viewable by everyone" on public.music_tracks for select using (true);

-- Cards table
alter table public.cards enable row level security;
create policy "Cards are viewable by everyone" on public.cards for select using (true);
create policy "Users can insert their own cards" on public.cards for insert with check (auth.uid() = user_id OR auth.uid() IS NULL);

-- Shares table
alter table public.shares enable row level security;
create policy "Shares are viewable by everyone" on public.shares for select using (true);
create policy "Anyone can insert a share" on public.shares for insert with check (true);

-- Analytics table
alter table public.analytics enable row level security;
create policy "Analytics are viewable by everyone" on public.analytics for select using (true);
create policy "Anyone can update analytics" on public.analytics for update using (true);
create policy "Anyone can insert analytics" on public.analytics for insert with check (true);
