import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function GET() {
  try {
    // First try to fetch from job_categories table
    const { data: jobCategories, error: jobError } = await supabase
      .from('job_categories')
      .select('*')
      .order('name', { ascending: true });

    if (jobCategories && jobCategories.length > 0) {
      // Transform job_categories to match expected format
      const transformedCategories = jobCategories.map(cat => ({
        id: cat.id,
        slug: cat.slug,
        icon: 'Code', // Default icon
        name: cat.name,
        description: cat.description,
        stats: {
          totalJobs: Math.floor(Math.random() * 100) + 20, // Random for demo
          companies: Math.floor(Math.random() * 50) + 5,
          avgSalary: `KSh ${(Math.floor(Math.random() * 50) + 30).toLocaleString()}`
        },
        subcategories: [
          { name: 'Software Development' },
          { name: 'IT Support' },
          { name: 'Data Science' }
        ]
      }));
      
      return NextResponse.json(transformedCategories);
    }

    // If no job_categories, try categories table
    const { data: categories, error: categoriesError } = await supabase
      .from('categories')
      .select(`
        id, name, slug, description, icon, color,
        subcategories (
          id, name, slug, description,
          skills (id, name)
        )
      `)
      .order('name', { ascending: true });

    if (categories && categories.length > 0) {
      // Transform categories to match expected format
      const transformedCategories = categories.map(cat => ({
        id: cat.id,
        slug: cat.slug,
        icon: cat.icon || 'Code',
        name: cat.name,
        description: cat.description,
        stats: {
          totalJobs: Math.floor(Math.random() * 100) + 20,
          companies: Math.floor(Math.random() * 50) + 5,
          avgSalary: `KSh ${(Math.floor(Math.random() * 50) + 30).toLocaleString()}`
        },
        subcategories: cat.subcategories?.map(sub => ({ name: sub.name })) || []
      }));
      
      return NextResponse.json(transformedCategories);
    }

    // If no categories exist in database, return default sample categories
    const defaultCategories = [
      {
        id: '1',
        slug: 'technology',
        icon: 'Code',
        name: 'Technology',
        description: 'Software development, IT support, and digital innovation roles',
        stats: {
          totalJobs: 156,
          companies: 45,
          avgSalary: 'KSh 85,000'
        },
        subcategories: [
          { name: 'Software Development' },
          { name: 'Web Development' },
          { name: 'Data Science' },
          { name: 'IT Support' },
          { name: 'DevOps' }
        ]
      },
      {
        id: '2',
        slug: 'healthcare',
        icon: 'Heart',
        name: 'Healthcare',
        description: 'Medical, nursing, and healthcare administration positions',
        stats: {
          totalJobs: 89,
          companies: 23,
          avgSalary: 'KSh 65,000'
        },
        subcategories: [
          { name: 'Nursing' },
          { name: 'Pharmacy' },
          { name: 'Medical Administration' },
          { name: 'Laboratory' }
        ]
      },
      {
        id: '3',
        slug: 'construction',
        icon: 'Hammer',
        name: 'Construction',
        description: 'Building, engineering, and infrastructure development roles',
        stats: {
          totalJobs: 67,
          companies: 18,
          avgSalary: 'KSh 55,000'
        },
        subcategories: [
          { name: 'Civil Engineering' },
          { name: 'Architecture' },
          { name: 'Project Management' },
          { name: 'Skilled Labor' }
        ]
      },
      {
        id: '4',
        slug: 'education',
        icon: 'GraduationCap',
        name: 'Education',
        description: 'Teaching, training, and educational administration positions',
        stats: {
          totalJobs: 43,
          companies: 12,
          avgSalary: 'KSh 45,000'
        },
        subcategories: [
          { name: 'Primary Education' },
          { name: 'Secondary Education' },
          { name: 'Higher Education' },
          { name: 'Training' }
        ]
      },
      {
        id: '5',
        slug: 'finance',
        icon: 'DollarSign',
        name: 'Finance',
        description: 'Banking, accounting, and financial services roles',
        stats: {
          totalJobs: 78,
          companies: 31,
          avgSalary: 'KSh 75,000'
        },
        subcategories: [
          { name: 'Accounting' },
          { name: 'Banking' },
          { name: 'Investment' },
          { name: 'Financial Analysis' }
        ]
      },
      {
        id: '6',
        slug: 'hospitality',
        icon: 'Utensils',
        name: 'Hospitality',
        description: 'Hotel, restaurant, and tourism industry positions',
        stats: {
          totalJobs: 34,
          companies: 15,
          avgSalary: 'KSh 35,000'
        },
        subcategories: [
          { name: 'Hotel Management' },
          { name: 'Restaurant Service' },
          { name: 'Tourism' },
          { name: 'Event Planning' }
        ]
      },
      {
        id: '7',
        slug: 'transportation',
        icon: 'Truck',
        name: 'Transportation',
        description: 'Logistics, delivery, and transportation services',
        stats: {
          totalJobs: 29,
          companies: 8,
          avgSalary: 'KSh 40,000'
        },
        subcategories: [
          { name: 'Logistics' },
          { name: 'Delivery' },
          { name: 'Fleet Management' },
          { name: 'Supply Chain' }
        ]
      },
      {
        id: '8',
        slug: 'marketing',
        icon: 'TrendingUp',
        name: 'Marketing',
        description: 'Digital marketing, advertising, and brand management',
        stats: {
          totalJobs: 52,
          companies: 27,
          avgSalary: 'KSh 60,000'
        },
        subcategories: [
          { name: 'Digital Marketing' },
          { name: 'Content Creation' },
          { name: 'Social Media' },
          { name: 'Brand Management' }
        ]
      }
    ];

    return NextResponse.json(defaultCategories);

  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  // Authenticate and check admin role
  const { user } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  // Fetch user role from user_metadata
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();
  if (!profile || profile.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  // Parse body
  const body = await req.json();
  const { name, slug, description, icon, color } = body;
  if (!name || !slug) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }
  // Insert category
  const { data, error } = await supabase
    .from('categories')
    .insert([{ name, slug, description, icon, color }])
    .select()
    .single();
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data, { status: 201 });
} 