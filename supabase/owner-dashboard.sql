-- Spice Route: the tables behind the owner's area.
-- Paste ALL of this in Supabase > SQL Editor > New query, then press Run.
-- It deletes nothing, and running it twice is safe.

-- 1. Bookings get a status and remember where they came from
alter table public.bookings
  add column if not exists status text not null default 'New',
  add column if not exists source text not null default 'Website';

alter table public.bookings drop constraint if exists bookings_status_check;
alter table public.bookings add constraint bookings_status_check
  check (status in ('New', 'Confirmed', 'Arrived', 'No-show', 'Cancelled'));

create index if not exists bookings_date_index on public.bookings (booking_date);

-- 2. The menu
create table if not exists public.dishes (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 80),
  description text not null default '' check (char_length(description) <= 160),
  price integer not null check (price > 0),
  category text not null check (category in ('dinner', 'brunch', 'drinks')),
  photo text,
  visible boolean not null default true,
  sold_out_on date,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Opening hours, closed days and the words on the page
create table if not exists public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- 4. Lock the tables. No rule is added on purpose: only our own server,
--    with the secret key, can read or change them.
alter table public.bookings enable row level security;
alter table public.dishes enable row level security;
alter table public.site_content enable row level security;

revoke all on public.dishes, public.site_content from anon, authenticated;
grant select, insert, update, delete
  on public.bookings, public.dishes, public.site_content to service_role;

-- 5. A place for the owner's photos. Everybody can see them, only our server can add them.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 1500000, array['image/jpeg'])
on conflict (id) do nothing;

-- 6. The menu as it is today. Skipped if there are dishes already.
insert into public.dishes (name, description, price, category, photo, position)
select * from (values
  ('Pepper soup mussels', 'Scotch bonnet broth, grilled bread', 9500, 'dinner', '/photos/mussels.jpg', 1),
  ('Ofada rice and ayamase', 'Slow-cooked beef, green pepper sauce', 11000, 'dinner', '/photos/peppers.jpg', 2),
  ('Jollof risotto', 'Grilled prawns, smoked tomato oil', 13500, 'dinner', '/photos/risotto.jpg', 3),
  ('Suya-spiced lamb chops', 'Yaji butter, roasted plantain', 14500, 'dinner', '/photos/lamb.jpg', 4),
  ('Plantain pancakes', 'Honey, suya-spiced nuts', 7000, 'brunch', '/photos/pancakes.jpg', 5),
  ('Moi moi frittata', 'Smoked fish, fresh herbs', 7500, 'brunch', '/photos/frittata.jpg', 6),
  ('Akara benedict', 'Poached eggs, pepper hollandaise', 8500, 'brunch', '/photos/benedict.jpg', 7),
  ('Chapman', 'Citrus, grenadine, bitters', 3000, 'drinks', '/photos/chapman.jpg', 8),
  ('Zobo spritz', 'Hibiscus, ginger, sparkling water', 3500, 'drinks', '/photos/zobo.jpg', 9),
  ('Cold-brew coffee', 'Tigernut milk, brown sugar', 3500, 'drinks', '/photos/coffee.jpg', 10)
) as start_menu
where not exists (select 1 from public.dishes);

-- 7. The hours and words as they are today. Skipped if they are there already.
insert into public.site_content (key, value) values
  ('hours', '[{"open":true,"from":"12:00","to":"22:00"},{"open":true,"from":"12:00","to":"22:00"},{"open":true,"from":"12:00","to":"22:00"},{"open":true,"from":"12:00","to":"22:00"},{"open":true,"from":"12:00","to":"22:00"},{"open":true,"from":"10:00","to":"23:00"},{"open":true,"from":"10:00","to":"23:00"}]'::jsonb),
  ('closed_days', '[]'::jsonb),
  ('paused', 'false'::jsonb),
  ('words', '{
  "eyebrow": "Nigerian-fusion dining in Wuse 2, Abuja",
  "headline": "Where Abuja Gathers for Dinner and Brunch",
  "lead": "Familiar Nigerian flavours cooked with global technique, for dinner dates, family tables and slow weekend brunches.",
  "story": "Spice Route Kitchen began with a simple idea: the food people grew up on, cooked with the care and technique of a modern kitchen.\n\nWe follow the flavours of the old trade routes, from suya spice and smoked fish to hibiscus and tigernut, and bring them to one table in Wuse 2.",
  "values": [
    "Familiar flavours, carefully cooked",
    "Warm service for every table",
    "Fair prices, clearly shown"
  ],
  "events": [
    {
      "title": "Celebrations",
      "description": "Birthdays, anniversaries and engagement dinners, with a set menu and a dedicated host."
    },
    {
      "title": "Corporate dinners",
      "description": "Team dinners, client meetings and year-end gatherings, with a quiet space and a fixed price per guest."
    },
    {
      "title": "Family gatherings",
      "description": "Long tables for family occasions, with sharing platters and a children''s menu."
    }
  ],
  "faqs": [
    {
      "question": "How do I book a table?",
      "answer": "Fill in the booking form on this page and send your request. Our assistant can also help you choose a date and time and fill in part of the form for you."
    },
    {
      "question": "Do you host private events?",
      "answer": "Yes. We host celebrations, corporate dinners and family gatherings."
    }
  ],
  "address": "Wuse 2, Abuja",
  "whatsapp": "2340000000000",
  "heroPhoto": "",
  "eventsPhoto": "/photos/table.jpg"
}'::jsonb)
on conflict (key) do nothing;

-- The answer should be: 10 dishes, 4 texts
select
  (select count(*) from public.dishes) as dishes,
  (select count(*) from public.site_content) as texts;
