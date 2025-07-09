import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';
import { AIServices } from '@/lib/aiServices';

export async function POST(req: NextRequest) {
  try {
    const { profile } = await req.json();
    if (!profile) {
      return NextResponse.json({ error: 'Missing profile data' }, { status: 400 });
    }

    // Fetch all active jobs
    const { data: jobs, error } = await supabase
      .from('jobs')
      .select('*')
      .eq('status', 'active');
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // For each job, compute match score using AI
    const recommendations = await Promise.all(
      (jobs || []).map(async (job) => {
        const match = await AIServices.matchJobToResume(
          job.description + ' ' + (job.requirements || []).join(' '),
          profile.resume || '',
          profile.skills || [],
          profile.experience || ''
        );
        return {
          id: job.id,
          title: job.title,
          company: job.company,
          location: job.location,
          salary_min: job.salary_min,
          salary_max: job.salary_max,
          job_type: job.type,
          description: job.description,
          requirements: job.requirements,
          posted_date: job.created_at,
          match_score: match.score,
          reasons: match.reasons,
          skill_gaps: match.skillGaps,
          recommendations: match.recommendations,
        };
      })
    );

    // Sort by match score descending
    recommendations.sort((a, b) => b.match_score - a.match_score);

    return NextResponse.json({ jobs: recommendations });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 });
  }
} 