-- Create job_categories table with detailed fields
create table if not exists job_categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, -- for URL (e.g., 'it', 'healthcare')
  name text not null,
  description text,
  image_url text,
  stats text,
  featured_companies jsonb,
  skills jsonb,
  certifications jsonb,
  resources jsonb,
  faqs jsonb,
  created_at timestamp with time zone default now()
);

-- Create job_roles table
create table if not exists job_roles (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references job_categories(id) on delete cascade,
  title text not null,
  short_description text,
  requirements text,
  average_salary numeric,
  career_path text,
  open_positions integer,
  created_at timestamp with time zone default now()
); 