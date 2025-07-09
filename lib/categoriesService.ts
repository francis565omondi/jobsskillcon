import { supabase } from './supabaseClient';

export async function getAllCategories() {
  const res = await fetch('/api/categories');
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
}

export async function getCategoryWithRoles(slug: string) {
  const { data, error } = await supabase
    .from('job_categories')
    .select(`
      id, slug, name, description, image_url, stats, featured_companies, skills, certifications, resources, faqs,
      job_roles(id, title, short_description, requirements, average_salary, career_path, open_positions)
    `)
    .eq('slug', slug)
    .single();
  if (error) throw error;
  return data;
} 