-- Schema do banco de dados para Supabase/PostgreSQL.

create extension if not exists pgcrypto;

create table if not exists public.categories (
    id uuid primary key default gen_random_uuid(),
    name text not null check (length(trim(name)) > 0),
    description text,
    icon text,
    display_order integer not null default 0 check (display_order >= 0),
    active boolean not null default true
);

create table if not exists public.products (
    id uuid primary key default gen_random_uuid(),
    category_id uuid not null,
    title text not null check (length(trim(title)) > 0),
    description text,
    price numeric(10, 2) not null check (price >= 0),
    image text,
    available boolean not null default true,
    active boolean not null default true,

    constraint products_category_id_fkey
        foreign key (category_id)
        references public.categories (id)
        on update cascade
        on delete restrict
);

create index if not exists categories_display_order_idx
    on public.categories (display_order);

create index if not exists products_category_id_idx
    on public.products (category_id);

create index if not exists products_active_available_idx
    on public.products (active, available);
