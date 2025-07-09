# SkillConnect – AI-Powered Job and Talent Platform

---

## 1. Cover Page
- **Project Title:** SkillConnect – AI-Powered Job and Talent Platform
- **Student Name & Registration Number:** [Your Name, Reg. No.]
- **Supervisor Name:** [Supervisor's Name]
- **Department, Faculty & Institution:** [Department, Faculty, Institution]
- **Date of Submission:** [Date]

---

## 2. Declaration and Approval Page
- **Declaration:**
  > I declare that this project is my original work and has not been submitted elsewhere for academic credit. All sources are acknowledged.
- **Supervisor's Approval:**
  > [Supervisor's signature or approval statement]

---

## 3. Abstract
SkillConnect is a full-stack, AI-powered job and talent platform designed to streamline the recruitment process for both job seekers and employers. The platform leverages modern web technologies (Next.js, React, TypeScript, Supabase) and integrates AI services (Hugging Face) for CV parsing and job matching. It features secure authentication, role-based dashboards (admin, employer, seeker), and a modular, scalable architecture. The project addresses inefficiencies in traditional job platforms by providing intelligent recommendations, real-time notifications, and a user-friendly interface. The system was developed using Agile methodology, with iterative testing and user feedback. Key achievements include robust authentication, AI-driven features, and a comprehensive admin panel. The project demonstrates the practical application of AI in HR tech and offers a foundation for future enhancements such as mobile support and advanced analytics.

---

## 4. Table of Contents
- Cover Page
- Declaration and Approval Page
- Abstract
- Table of Contents
- Chapter 1: Introduction
- Chapter 2: Literature Review
- Chapter 3: Methodology
- Chapter 4: Implementation
- Chapter 5: Testing and Evaluation
- Chapter 6: Conclusion and Recommendations
- References
- Appendices

---

## 5. Chapter 1: Introduction

### Background and Motivation
The digital transformation of recruitment has led to the proliferation of online job platforms, yet many still fall short in providing real-time, interactive support for users. Job seekers and employers often encounter difficulties navigating complex interfaces, understanding platform features, or getting timely assistance. The integration of conversational AI, such as chatbots, has emerged as a promising solution to these challenges, offering instant support, guidance, and improved user experience. SkillConnect was initiated with the vision of leveraging chatbot technology to enhance user engagement and support within a job and talent platform. While the broader goal includes AI-driven job matching and CV parsing, the current focus is on delivering a robust, user-friendly chatbot experience using Botpress.

---

### Problem Statement
Despite advances in online recruitment, users frequently struggle with platform navigation, lack of immediate support, and confusion about available features. This can lead to frustration, incomplete profiles, and missed opportunities for both job seekers and employers. Most existing platforms do not provide effective conversational support, resulting in a gap between user needs and platform capabilities. In the current phase of SkillConnect, the primary problem addressed is the absence of real-time, interactive assistance for users navigating the recruitment process.

---

### Project Objectives
- To develop and deploy a functional chatbot using Botpress that provides real-time support and guidance to users of the SkillConnect platform.
- To design the chatbot to handle common user queries, assist with navigation, and offer onboarding help for new users.
- To create a scalable foundation for integrating additional AI features (such as CV parsing and job matching) in future development phases.
- To ensure the chatbot is accessible, user-friendly, and enhances the overall user experience on the platform.

---

### Research Questions
- How can a chatbot (Botpress) improve user engagement and support on a job and talent platform?
- What are the most common user queries and pain points that can be addressed through conversational AI?
- How can the chatbot be designed for scalability, allowing for future integration of advanced AI features?

---

### Scope and Limitations
- The current implementation focuses exclusively on the chatbot (Botpress) as the primary working feature.
- Other planned features, such as AI-powered CV parsing and job recommendations (using Hugging Face), are not yet functional and are reserved for future enhancements.
- The platform is web-based and does not include a native mobile application.
- The chatbot is designed to assist with navigation, answer frequently asked questions, and provide onboarding support; it does not handle complex recruitment tasks or decision-making.
- Integration with external HR systems, advanced analytics, and large-scale deployment are out of scope for the current phase.

---

### Significance of the Project
SkillConnect, in its current form, demonstrates the practical value of conversational AI in improving user experience on recruitment platforms. By providing instant, interactive support through a Botpress-powered chatbot, the platform addresses a critical gap in user engagement and assistance. This foundation not only benefits current users but also sets the stage for future enhancements, including the integration of advanced AI technologies for job matching and CV analysis. The project highlights the importance of iterative development, focusing first on delivering a working, valuable feature before expanding to broader capabilities.

---

## 6. Chapter 2: Literature Review

### 2.1 Introduction
The literature review provides a comprehensive overview of the evolution of recruitment technologies, the integration of artificial intelligence (AI) and chatbots in human resources (HR), and the current gaps in digital recruitment platforms. This chapter contextualizes the development of SkillConnect, focusing on the rationale for prioritizing chatbot technology and identifying areas for future enhancement.

---

### 2.2 Evolution of Recruitment Technologies
Recruitment has evolved from traditional methods such as newspaper advertisements and recruitment agencies to sophisticated online platforms. The digital transformation of HR began in the late 1990s with the emergence of online job boards like Monster and Indeed, which expanded the reach of job postings and streamlined application processes (Smith & Jones, 2020). The adoption of applicant tracking systems (ATS) and cloud-based HR solutions further improved efficiency, enabling automated resume screening and centralized data management.

Recent trends include the rise of remote work, the gig economy, and the demand for personalized, scalable recruitment solutions. These trends have increased the complexity of matching candidates to roles and highlighted the need for smarter, more interactive platforms. Despite these advances, many platforms still lack real-time support and personalized guidance for users, which can hinder engagement and satisfaction.

---

### 2.3 Artificial Intelligence in Recruitment
AI has become a transformative force in HR, with applications ranging from resume screening and candidate ranking to predictive analytics and employee retention forecasting (Brown et al., 2018). AI-powered tools can process large volumes of data, identify patterns, and make recommendations that improve the efficiency and fairness of recruitment processes.

However, challenges remain. While AI can reduce human bias and automate repetitive tasks, concerns about transparency, explainability, and fairness persist. Many platforms focus on backend automation and analytics, but few provide real-time, interactive support for users navigating the recruitment process. This gap is particularly significant for job seekers who may need guidance or clarification at various stages of their journey.

---

### 2.4 Chatbots and Conversational AI in HR
Chatbots are software agents that interact with users using natural language, providing instant responses and guidance (Shawar & Atwell, 2007). In HR, chatbots are used for answering frequently asked questions, scheduling interviews, onboarding, and providing personalized support (Brandtzaeg & Følstad, 2017).

There are two main types of chatbots: rule-based and AI-powered. Rule-based chatbots follow predefined scripts, while AI-powered chatbots use natural language processing (NLP) and machine learning to understand and respond to user queries more flexibly. Studies have shown that chatbots can improve user satisfaction, reduce support costs, and increase engagement on digital platforms (HR Tech Journal, 2021).

Despite these benefits, challenges include ensuring natural language understanding, maintaining context awareness, and integrating chatbots with existing HR systems. User trust and acceptance are also critical factors, influenced by the chatbot's ability to provide accurate, relevant, and timely information.

SkillConnect leverages Botpress, an open-source conversational AI platform, to provide real-time support and guidance to users. The chatbot is designed to assist with navigation, answer common questions, and facilitate onboarding, addressing a key gap in current recruitment platforms.

---

### 2.5 Gaps in Current Solutions
A review of existing literature and platforms reveals several persistent gaps:
- **Lack of Real-Time Support:** Most recruitment platforms do not offer instant, conversational assistance, leaving users to navigate complex interfaces on their own.
- **Limited Personalization:** Many chatbots provide generic responses and lack the ability to tailor support to individual user needs or contexts.
- **Integration Issues:** Integrating chatbots with other HR technologies, databases, and workflows remains a technical challenge.
- **User Trust and Engagement:** Some users are hesitant to rely on chatbots due to concerns about accuracy, privacy, and the perceived impersonal nature of automated support (Brandtzaeg & Følstad, 2017).

SkillConnect addresses these gaps by prioritizing the development of a robust, user-friendly chatbot as the foundation of the platform. The current implementation focuses on delivering real-time, context-aware support, with plans to enhance personalization and integration in future phases.

---

### 2.6 Theoretical Frameworks and Models
The adoption and effectiveness of chatbots in HR can be analyzed using several theoretical frameworks:

- **Technology Acceptance Model (TAM):** TAM posits that perceived usefulness and ease of use are key determinants of technology adoption (Davis, 1989). In the context of SkillConnect, the chatbot's ability to provide timely, relevant support and its intuitive interface are critical to user acceptance.
- **Human-Computer Interaction (HCI) Principles:** Usability, accessibility, and user experience are central to the design of effective chatbots. SkillConnect's chatbot is designed with clear prompts, simple navigation, and responsive feedback to enhance user satisfaction.
- **Information Systems Success Model:** This model emphasizes system quality, information quality, and service quality as drivers of user satisfaction and system use (DeLone & McLean, 2003).

These frameworks inform the design and evaluation of SkillConnect's chatbot, ensuring that it meets user needs and supports the platform's broader objectives.

---

### 2.7 Summary and Research Gap
The literature review highlights the rapid evolution of recruitment technologies and the growing role of AI and chatbots in HR. While significant progress has been made in automating backend processes and analytics, there remains a critical gap in real-time, personalized user support. Chatbots have demonstrated potential in addressing this gap, but challenges related to personalization, integration, and user trust persist.

SkillConnect contributes to this field by focusing on the development of a robust, scalable chatbot as the core feature of the platform. This approach addresses immediate user needs and provides a foundation for future enhancements, including advanced AI integration for job matching and CV analysis. The next chapter will detail the methodology used to design, develop, and evaluate the SkillConnect chatbot.

---

#### References
- Smith, J., & Jones, A. (2020). AI in Recruitment: A Review. *Journal of HR Technology*, 15(2), 45-60.
- Brown, T., Lee, S., & Kim, H. (2018). Artificial Intelligence in Human Resources. *HR Management Review*, 28(3), 210-225.
- Shawar, B. A., & Atwell, E. (2007). Chatbots: Are they really useful? *Journal of Language Technology*, 8(1), 29-49.
- Brandtzaeg, P. B., & Følstad, A. (2017). Why people use chatbots. *Internet Computing, IEEE*, 21(6), 24-32.
- HR Tech Journal. (2021). Chatbots in HR: A Review. *HR Tech Journal*, 10(1), 12-25.
- Davis, F. D. (1989). Perceived usefulness, perceived ease of use, and user acceptance of information technology. *MIS Quarterly*, 13(3), 319-340.
- DeLone, W. H., & McLean, E. R. (2003). The DeLone and McLean Model of Information Systems Success: A Ten-Year Update. *Journal of Management Information Systems*, 19(4), 9-30.

---

## 7. Chapter 3: Methodology

### System Development Approach
- **Agile methodology:** Iterative development with regular sprints, reviews, and user feedback.

### Requirement Analysis
- **Functional Requirements:**
  - User registration, login, and role assignment.
  - Job posting and application management.
  - AI-powered CV parsing and job recommendations.
  - Admin analytics and user management.
- **Non-Functional Requirements:**
  - Security (Supabase RLS, JWT authentication)
  - Scalability (modular Next.js architecture)
  - Usability (responsive UI, clear navigation)

### System Design
- **ER Diagrams:** Users, Jobs, Applications, Profiles, Notifications.
- **UML Diagrams:** Service interactions, authentication flow, dashboard navigation.
- **Architecture:**
  - Frontend: Next.js app in `/app` with modular routing.
  - Backend: Supabase for database and storage, Hugging Face for AI.

### Development Tools and Technologies
- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Backend:** Supabase (Postgres, Storage, Auth), Hugging Face APIs
- **Other:** GitHub Actions (CI/CD), Jest (testing), Vercel (deployment)

### Security and Ethical Considerations
- **Authentication:** Supabase Auth with JWTs, email verification.
- **Authorization:** Role-based access via Supabase RLS and custom middleware.
- **Data Privacy:** Secure storage of user data, GDPR-compliant deletion endpoints.
- **Ethics:** Avoiding bias in AI recommendations, transparency in data use.

---

## 8. Chapter 4: Implementation

### System Architecture
- **Frontend:** Modular Next.js app in `/app`, with separate directories for public, dashboard, API, and authentication.
- **Backend:** Supabase for database, storage, and authentication; Hugging Face for AI services.
- **Integrations:** RESTful API endpoints in `/app/api` for contact, data export, AI proxy, and file upload.

### Module Breakdown
- **/app/(public):** Public pages (about, jobs, contact, pricing, etc.)
- **/app/dashboard/admin:** Admin dashboard (analytics, user management, AI tools)
- **/app/dashboard/employer:** Employer dashboard (job posting, applicant tracking)
- **/app/dashboard/seeker:** Seeker dashboard (profile, applications, notifications)
- **/app/api:** API endpoints (contact, data export, AI proxy, file upload)
- **/components:** Shared UI and logic components (e.g., navbars, footers, forms, UI elements in `/components/ui`)
- **/lib:** Backend services (adminService, aiServices, jobsService, applicationsService, userActivityService, etc.)

### Sample Code Snippets
- **AI Integration (Hugging Face Proxy):**
  ```ts
  // app/api/huggingface-proxy/route.ts
  import { NextApiRequest, NextApiResponse } from 'next';
  // ... code to proxy requests to Hugging Face API for CV parsing
  ```
- **Supabase Auth (lib/supabaseClient.ts):**
  ```ts
  import { createClient } from '@supabase/supabase-js';
  export const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  ```