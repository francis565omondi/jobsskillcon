import { createClient } from '@supabase/supabase-js';
import { sendEmail } from './emailService';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function updateApplicationStatus(applicationId: string, status: string, customMessage?: string) {
  // Update status in Supabase
  const { data: application, error } = await supabase
    .from('applications')
    .update({ status })
    .eq('id', applicationId)
    .select('*, job:jobs(title, company), applicant_email, applicant_name')
    .single();

  if (error) throw new Error(error.message);

  // Send email to seeker
  if (application?.applicant_email) {
    await sendEmail({
      to: application.applicant_email,
      subject: `Update on your application for ${application.job.title}`,
      html: `<p>Dear ${application.applicant_name || 'applicant'},<br><br>
        Your application for <b>${application.job.title}</b> at <b>${application.job.company}</b> has been <b>${status}</b>.<br>
        ${customMessage ? `<br>${customMessage}<br>` : ''}
        <br>Thank you for using SkillConnect!</p>`
    });
  }

  return application;
} 