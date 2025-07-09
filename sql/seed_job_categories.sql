-- Insert sample job categories
insert into job_categories (
  slug, name, description, image_url, stats, featured_companies, skills, certifications, resources, faqs
) values
(
  'it',
  'Information Technology',
  'Jobs related to software development, IT support, and more.',
  'https://example.com/it.png',
  'IT sector employs 12% of the workforce globally.',
  '["Google", "Microsoft", "Amazon"]',
  '["JavaScript", "Python", "Cloud Computing"]',
  '["AWS Certified Solutions Architect"]',
  '[{"title": "How to start a career in IT", "url": "https://example.com/it-career"}]',
  '[{"question": "Do I need a degree to work in IT?", "answer": "Not always, but it helps."}]'
),
(
  'healthcare',
  'Healthcare',
  'Jobs in hospitals, clinics, and healthcare organizations.',
  'https://example.com/healthcare.png',
  'Healthcare is one of the fastest-growing sectors worldwide.',
  '["Mayo Clinic", "Cleveland Clinic", "Johns Hopkins"]',
  '["Patient Care", "Medical Knowledge", "Empathy"]',
  '["Registered Nurse (RN)", "Board Certified Physician"]',
  '[{"title": "Nursing careers explained", "url": "https://example.com/nursing-careers"}]',
  '[{"question": "Is healthcare a stable career?", "answer": "Yes, it is in high demand."}]'
);

-- Insert sample job roles for IT
insert into job_roles (
  category_id, title, short_description, requirements, average_salary, career_path, open_positions
) select id, 'Software Engineer', 'Develops and maintains software applications.', 'Degree in Computer Science, experience with JavaScript', 80000, 'Junior Developer → Senior Developer → Tech Lead', 12 from job_categories where slug = 'it';

insert into job_roles (
  category_id, title, short_description, requirements, average_salary, career_path, open_positions
) select id, 'IT Support Specialist', 'Provides technical support and troubleshooting.', 'Diploma in IT, good communication skills', 50000, 'Support Specialist → Systems Admin', 5 from job_categories where slug = 'it';

-- Insert sample job roles for Healthcare
insert into job_roles (
  category_id, title, short_description, requirements, average_salary, career_path, open_positions
) select id, 'Nurse', 'Provides patient care in hospitals and clinics.', 'Registered Nurse (RN) license', 60000, 'Nurse → Senior Nurse → Nurse Manager', 20 from job_categories where slug = 'healthcare';

insert into job_roles (
  category_id, title, short_description, requirements, average_salary, career_path, open_positions
) select id, 'Pharmacist', 'Dispenses medications and advises patients.', 'Pharmacy degree, state license', 90000, 'Pharmacist → Pharmacy Manager', 3 from job_categories where slug = 'healthcare'; 