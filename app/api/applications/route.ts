import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { sendEmail } from '@/lib/emailService';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // Use service role for server-side
);

export async function POST(req: NextRequest) {
  const data = await req.json();

  // 1. Save application to Supabase
  const { data: application, error } = await supabase
    .from('applications')
    .insert([
      {
        applicant_id: data.applicant_id,
        applicant_name: data.applicant_name,
        job_id: data.job_id,
        applicant_email: data.applicant_email,
        status: data.status || 'submitted',
        cover_letter: data.cover_letter,
        experience: data.experience,
        expected_salary: data.expected_salary,
        available_start_date: data.available_start_date,
        additional_info: data.additional_info,
        cv_url: data.cv_url,
        applicant_phone: data.applicant_phone,
        portfolio_url: data.portfolio_url,
        cv_filename: data.cv_filename,
        linkedin_url: data.linkedin_url,
      }
    ])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // 2. Get employer email and job details
  const { data: job, error: jobError } = await supabase
    .from('jobs')
    .select('id, title, company, employer_id, employer:profiles(email, full_name)')
    .eq('id', data.job_id)
    .single();

  if (jobError || !job?.employer?.email) {
    return NextResponse.json({ error: 'Could not find employer email.' }, { status: 500 });
  }

  // 3. Send email to employer
  await sendEmail({
    to: job.employer.email,
    subject: `New Application for ${job.title}`,
    html: `<p>You have a new application for <b>${job.title}</b> at <b>${job.company}</b>.<br>
      <b>Applicant:</b> ${data.applicant_name} (${data.applicant_email})<br>
      <b>Cover Letter:</b> ${data.cover_letter || 'N/A'}<br>
      <b>Experience:</b> ${data.experience || 'N/A'}<br>
      <b>Expected Salary:</b> ${data.expected_salary || 'N/A'}<br>
      <b>Phone:</b> ${data.applicant_phone || 'N/A'}<br>
      <b>LinkedIn:</b> ${data.linkedin_url || 'N/A'}<br>
      <b>Portfolio:</b> ${data.portfolio_url || 'N/A'}<br>
      <b>CV:</b> <a href="${data.cv_url}">${data.cv_filename || 'Download CV'}</a><br>
      <br><a href="https://your-skillconnect-site.com/dashboard/employer/applicants">View in Dashboard</a></p>`
  });

  // 4. Send confirmation email to seeker
  await sendEmail({
    to: data.applicant_email,
    subject: `Your Application for ${job.title} was received`,
    html: `<p>Thank you for applying for <b>${job.title}</b> at <b>${job.company}</b>.<br>
      The employer has received your application and will contact you if shortlisted.<br>
      <br>Best of luck!<br>SkillConnect Team</p>`
  });

  return NextResponse.json({ success: true, application });
} 