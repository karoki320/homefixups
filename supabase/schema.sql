-- ============================================================
-- HOMEFIXUPS HARDWARE — Supabase Schema
-- Run this entire file in: supabase.com → your project → SQL Editor → Run
-- ============================================================

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ─── PROFILES ───────────────────────────────────────────────
-- Extends Supabase auth.users automatically via trigger
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text not null default '',
  phone       text,
  role        text not null default 'customer' check (role in ('customer','admin','staff')),
  avatar_url  text,
  created_at  timestamptz default now()
);

-- Auto-create profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', split_part(new.email,'@',1)));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─── CATEGORIES ─────────────────────────────────────────────
create table if not exists public.categories (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  slug        text unique not null,
  description text,
  image_url   text,
  sort_order  int default 0,
  is_active   boolean default true,
  created_at  timestamptz default now()
);

-- ─── PRODUCTS ───────────────────────────────────────────────
create table if not exists public.products (
  id             uuid primary key default uuid_generate_v4(),
  name           text not null,
  slug           text unique not null,
  description    text,
  category_id    uuid references public.categories(id) on delete set null,
  price          numeric(12,2) not null,
  original_price numeric(12,2),
  sku            text unique,
  stock          int default 0,
  low_stock_threshold int default 5,
  images         text[] default '{}',
  specifications jsonb default '{}',
  features       text[] default '{}',
  tags           text[] default '{}',
  is_featured    boolean default false,
  is_new         boolean default false,
  is_active      boolean default true,
  avg_rating     numeric(3,2) default 0,
  review_count   int default 0,
  created_at     timestamptz default now(),
  updated_at     timestamptz default now()
);

-- ─── ORDERS ─────────────────────────────────────────────────
create table if not exists public.orders (
  id               uuid primary key default uuid_generate_v4(),
  order_number     text unique not null,
  user_id          uuid references public.profiles(id) on delete set null,
  status           text default 'pending'
                     check (status in ('pending','confirmed','processing','shipped','delivered','cancelled')),
  payment_status   text default 'pending'
                     check (payment_status in ('pending','paid','refunded','failed')),
  payment_method   text check (payment_method in ('mpesa','card','bank_transfer')),
  subtotal         numeric(12,2) not null,
  shipping_fee     numeric(12,2) default 0,
  discount_amount  numeric(12,2) default 0,
  total            numeric(12,2) not null,
  shipping_address jsonb not null,
  notes            text,
  mpesa_ref        text,
  paid_amount      numeric(12,2),
  created_at       timestamptz default now(),
  updated_at       timestamptz default now()
);

-- ─── ORDER ITEMS ────────────────────────────────────────────
create table if not exists public.order_items (
  id           uuid primary key default uuid_generate_v4(),
  order_id     uuid references public.orders(id) on delete cascade,
  product_id   uuid references public.products(id) on delete set null,
  product_name text not null,
  product_sku  text,
  quantity     int not null check (quantity > 0),
  unit_price   numeric(12,2) not null,
  total_price  numeric(12,2) not null
);

-- ─── REVIEWS ────────────────────────────────────────────────
create table if not exists public.reviews (
  id          uuid primary key default uuid_generate_v4(),
  product_id  uuid references public.products(id) on delete cascade,
  user_id     uuid references public.profiles(id) on delete cascade,
  rating      int not null check (rating between 1 and 5),
  title       text,
  body        text,
  is_approved boolean default false,
  created_at  timestamptz default now()
);

-- Update product avg_rating when a review is approved/deleted
create or replace function public.update_product_rating()
returns trigger language plpgsql as $$
begin
  update public.products
  set
    avg_rating   = (select coalesce(avg(rating),0) from public.reviews where product_id = coalesce(new.product_id, old.product_id) and is_approved = true),
    review_count = (select count(*) from public.reviews where product_id = coalesce(new.product_id, old.product_id) and is_approved = true)
  where id = coalesce(new.product_id, old.product_id);
  return coalesce(new, old);
end;
$$;

drop trigger if exists trg_update_rating on public.reviews;
create trigger trg_update_rating
  after insert or update or delete on public.reviews
  for each row execute procedure public.update_product_rating();

-- ─── PROMOTIONS ─────────────────────────────────────────────
create table if not exists public.promotions (
  id                uuid primary key default uuid_generate_v4(),
  code              text unique,
  name              text not null,
  type              text not null check (type in ('percentage','fixed','free_shipping')),
  value             numeric(10,2) not null default 0,
  min_order_amount  numeric(12,2) default 0,
  max_uses          int,
  used_count        int default 0,
  is_active         boolean default true,
  expires_at        timestamptz,
  created_at        timestamptz default now()
);

-- ─── BLOG POSTS ─────────────────────────────────────────────
create table if not exists public.blog_posts (
  id           uuid primary key default uuid_generate_v4(),
  title        text not null,
  slug         text unique not null,
  excerpt      text,
  body         text,
  content      text,
  author_id    uuid references public.profiles(id) on delete set null,
  cover_image  text,
  category     text,
  tags         text[] default '{}',
  is_published boolean default false,
  published_at timestamptz,
  view_count   int default 0,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

-- ─── NEWSLETTER ─────────────────────────────────────────────
create table if not exists public.newsletter_subscribers (
  id            uuid primary key default uuid_generate_v4(),
  email         text unique not null,
  is_active     boolean default true,
  subscribed_at timestamptz default now()
);

-- ─── INDEXES ────────────────────────────────────────────────
create index if not exists idx_products_category  on public.products(category_id);
create index if not exists idx_products_featured  on public.products(is_featured) where is_featured = true;
create index if not exists idx_products_active    on public.products(is_active)   where is_active   = true;
create index if not exists idx_orders_user        on public.orders(user_id);
create index if not exists idx_orders_status      on public.orders(status);
create index if not exists idx_reviews_product    on public.reviews(product_id);

-- ─── ROW LEVEL SECURITY ─────────────────────────────────────
alter table public.profiles   enable row level security;
alter table public.orders      enable row level security;
alter table public.order_items enable row level security;
alter table public.reviews     enable row level security;

-- Profiles: users can read/update their own
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);

-- Admins can see all profiles
create policy "profiles_admin_all"  on public.profiles for all
  using ((select role from public.profiles where id = auth.uid()) in ('admin','staff'));

-- Orders: users see own orders; admins see all
create policy "orders_select_own"   on public.orders for select using (auth.uid() = user_id);
create policy "orders_insert_own"   on public.orders for insert with check (auth.uid() = user_id);
create policy "orders_admin_all"    on public.orders for all
  using ((select role from public.profiles where id = auth.uid()) in ('admin','staff'));

-- Order items: follow order visibility
create policy "order_items_select"  on public.order_items for select
  using (exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or (select role from public.profiles where id = auth.uid()) in ('admin','staff'))));

-- Reviews: public read approved; authenticated users can insert
create policy "reviews_select"      on public.reviews for select using (is_approved = true or auth.uid() = user_id);
create policy "reviews_insert"      on public.reviews for insert with check (auth.uid() = user_id);

-- ─── SEED: Categories ───────────────────────────────────────
insert into public.categories (name, slug, description, sort_order) values
  ('Bathroom Accessories', 'bathroom',    'Modern bathroom fittings and accessories', 1),
  ('Kitchen Sinks',        'kitchen',     'Premium stainless and ceramic sinks',      2),
  ('Shower Systems',       'shower',      'Complete shower solutions and rain heads',  3),
  ('Taps & Mixers',        'taps',        'Single & double lever taps, digital mixers',4),
  ('Toilets & Bidets',     'toilets',     'Wall-hung, floor-mounted and smart toilets',5),
  ('Hardware Accessories', 'accessories', 'General hardware fittings',                6)
on conflict (slug) do nothing;

-- ─── SEED: Sample Products ──────────────────────────────────
-- (Run AFTER categories are inserted so category_id references work)
do $$
declare
  shower_id  uuid := (select id from public.categories where slug = 'shower');
  taps_id    uuid := (select id from public.categories where slug = 'taps');
  kitchen_id uuid := (select id from public.categories where slug = 'kitchen');
  bath_id    uuid := (select id from public.categories where slug = 'bathroom');
begin
  insert into public.products (name, slug, description, category_id, price, original_price, sku, stock, images, specifications, features, tags, is_featured, is_new) values
  (
    'Luxury Rain Shower System',
    'luxury-rain-shower-system',
    'Experience spa-like luxury with our premium rain shower system. Features a 30cm overhead rain head, handheld shower, and thermostatic mixer valve for precise temperature control.',
    shower_id, 45000, 55000, 'HFU-SHW-001', 12,
    array['https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800','https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800'],
    '{"Material":"Stainless Steel 304","Finish":"Brushed Nickel","Rain Head Size":"300×300mm","Valve Type":"Thermostatic","Warranty":"5 years"}'::jsonb,
    array['Anti-limescale nozzles','Thermostatic control','Pause function','Easy-clean design'],
    array['shower','rain','thermostatic','luxury'], true, true
  ),
  (
    'Digital Shower Mixer',
    'digital-shower-mixer',
    'Smart digital mixer with LED temperature display. Control water temperature precisely to the degree.',
    taps_id, 28500, 32000, 'HFU-MIX-001', 8,
    array['https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800'],
    '{"Material":"Brass body, Chrome finish","Display":"LED Digital","Temperature Range":"20–55°C","Warranty":"3 years"}'::jsonb,
    array['LED temperature display','Anti-scald protection','Easy installation','Memory function'],
    array['mixer','digital','temperature'], true, false
  ),
  (
    'Premium Undermount Kitchen Sink',
    'premium-undermount-kitchen-sink',
    'Double bowl undermount kitchen sink crafted from 18-gauge stainless steel. Sound-deadening pads included.',
    kitchen_id, 18500, 22000, 'HFU-KIT-001', 20,
    array['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800'],
    '{"Material":"18 Gauge Stainless Steel 304","Finish":"Brushed Satin","Size":"800×480×220mm","Warranty":"10 years"}'::jsonb,
    array['Sound-deadening pads','Rust-resistant','Strainer included'],
    array['kitchen','sink','stainless steel'], true, false
  ),
  (
    'Waterfall Basin Tap',
    'waterfall-basin-tap',
    'Contemporary waterfall basin tap with single lever control. Creates a stunning visual centrepiece for any bathroom basin.',
    taps_id, 8500, 10000, 'HFU-TAP-001', 40,
    array['https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800'],
    '{"Material":"Brass","Finish":"Chrome","Flow Rate":"8 L/min","Warranty":"5 years"}'::jsonb,
    array['Waterfall spout','Single lever','Ceramic disc cartridge'],
    array['tap','waterfall','basin'], true, false
  ),
  (
    'Frameless Glass Shower Enclosure',
    'frameless-glass-shower-enclosure',
    'Luxury frameless glass shower enclosure with 10mm tempered safety glass. Anti-fingerprint coating. Custom sizes available.',
    shower_id, 78000, 90000, 'HFU-SHW-002', 3,
    array['https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800'],
    '{"Glass":"10mm Tempered Safety Glass","Finish":"Brushed Nickel","Size":"900×900×2000mm","Warranty":"10 years"}'::jsonb,
    array['Frameless design','Anti-fingerprint glass','Custom sizes available'],
    array['shower','enclosure','frameless','luxury'], true, true
  ),
  (
    'Bathroom Accessory Set 7-piece',
    'bathroom-accessory-set-7-piece',
    'Complete 7-piece bathroom set: soap dispenser, toothbrush holder, tumbler, soap dish, toilet brush, toilet paper holder, and towel ring.',
    bath_id, 9800, 12500, 'HFU-BAT-001', 18,
    array['https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800'],
    '{"Material":"Stainless Steel 304","Finish":"Brushed Nickel","Pieces":"7","Warranty":"3 years"}'::jsonb,
    array['Rust-proof','Easy to mount','Matching set'],
    array['accessories','set','bathroom'], false, false
  )
  on conflict (slug) do nothing;
end
$$;
