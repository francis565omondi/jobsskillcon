import { supabase } from './supabaseClient';

// Save (favorite) a job for a user
export async function saveJob(jobId: string, userId: string) {
  return supabase.from('saved_jobs').insert([{ job_id: jobId, user_id: userId }]);
}

// Unsave (unfavorite) a job for a user
export async function unsaveJob(jobId: string, userId: string) {
  return supabase.from('saved_jobs').delete().match({ job_id: jobId, user_id: userId });
}

// Check if a job is saved by the user
export async function isJobSaved(jobId: string, userId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('saved_jobs')
    .select('id')
    .eq('job_id', jobId)
    .eq('user_id', userId)
    .single();
  return !!data && !error;
}

// List all saved jobs for a user (returns job IDs)
export async function getSavedJobs(userId: string): Promise<string[]> {
  const { data, error } = await supabase
    .from('saved_jobs')
    .select('job_id')
    .eq('user_id', userId);
  if (error || !data) return [];
  return data.map((row: { job_id: string }) => row.job_id);
} 