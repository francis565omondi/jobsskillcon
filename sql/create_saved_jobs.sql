-- Create saved_jobs table for job favoriting
create table if not exists saved_jobs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users not null,
  job_id uuid references jobs(id) not null,
  created_at timestamp with time zone default now(),
  unique (user_id, job_id)
);

-- Enable Row Level Security
alter table saved_jobs enable row level security;

-- Policy: Users can view their own saved jobs
create policy "Users can view their saved jobs" on saved_jobs
  for select using (auth.uid() = user_id);

-- Policy: Users can save jobs
create policy "Users can save jobs" on saved_jobs
  for insert with check (auth.uid() = user_id);

-- Policy: Users can unsave jobs
create policy "Users can unsave jobs" on saved_jobs
  for delete using (auth.uid() = user_id); 