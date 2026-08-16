import { UserProfile, CoachMessage } from '../types';

export function generateCareerCoachResponse(userMessage: string, user: UserProfile): {
  text: string;
  suggestedFollowUps: string[];
  actionLink?: { label: string; route: string };
} {
  const msg = userMessage.toLowerCase().trim();

  if (msg.includes('what jobs') || msg.includes('what can i do') || msg.includes('fit my skills')) {
    return {
      text: `Based on your profile, **${user.name}**, your core skills in **${user.skills.slice(0, 4).join(', ')}** make you an excellent fit for:

1. **Content Writer & Copy Specialist** (e.g. *TechNova Africa* — 91% Match)
2. **Social Media & Community Assistant** (e.g. *KoraBrand Studio* — 88% Match)
3. **Communications & PR Officer** (e.g. *Apex Health Initiative* — 84% Match)
4. **Digital Marketing Intern / Assistant** (e.g. *PayFlex Solutions* — 78% Match)

💡 **Coach Tip:** Nigerian startups and agencies are prioritizing versatile communicators who understand visual Canva creation alongside storytelling. Adding basic **SEO** to your toolkit will push your match rate above 95%!`,
      suggestedFollowUps: [
        'How can I improve my CV for tech roles?',
        'What is the easiest way to learn SEO in Nigeria?',
        'How do I negotiate salary for entry-level roles in Naira?',
      ],
      actionLink: {
        label: 'View Recommended Jobs',
        route: '/jobs',
      },
    };
  }

  if (msg.includes('cv') || msg.includes('resume') || msg.includes('improve my cv')) {
    return {
      text: `Here is a high-impact checklist to make your CV stand out to Nigerian and global recruiters:

• **Lead with a 3-sentence Value Statement:** Highlight your B.Sc. Mass Communication foundation + hands-on experience in content creation and social engagement.
• **Quantify your outcomes:** Instead of *"Wrote blog posts"*, write *"Authored 12+ tech newsletters generating a 34% open rate and grew social community engagement by 45%"*.
• **Group your tech stack cleanly:** Tools (Canva, Buffer, Mailchimp, WordPress, Google Workspace) & Core Competencies (Copywriting, SEO basics, Research).
• **Include Live Links:** Add a hyperlink to your Notion/Medium portfolio or Google Drive folder so hiring managers can inspect your writing within 5 seconds.`,
      suggestedFollowUps: [
        'What should I include in my content writing portfolio?',
        'Am I ready for full-time remote roles?',
        'What should I learn next?',
      ],
      actionLink: {
        label: 'Explore Career Roadmap',
        route: '/roadmap',
      },
    };
  }

  if (msg.includes('learn') || msg.includes('skill gap') || msg.includes('what should i learn')) {
    return {
      text: `Looking closely at your current target of **${user.targetRole}**, the top 2 skill gaps preventing you from unlocking higher-paying roles are:

1. **Search Engine Optimization (SEO):** Learning keyword research, search intent, and meta tag structuring transforms you from just a writer into an organic growth driver. *(~2.5 hours free on YouTube)*.
2. **Google Analytics 4 (GA4):** Being able to show founders how many page views, clicks, and conversions your articles generated gives you massive leverage during salary negotiations.

Both free courses are ready for you in the Learning Hub!`,
      suggestedFollowUps: [
        'Take me to the SEO course',
        'How long does it take to learn GA4?',
        'What jobs can I do with my skills?',
      ],
      actionLink: {
        label: 'Open Learning Hub',
        route: '/learning',
      },
    };
  }

  if (msg.includes('data analyst') || msg.includes('become a data analyst') || msg.includes('switch to data')) {
    return {
      text: `Switching from Mass Communication into **Data Analytics** in Nigeria is very achievable with a structured 3-month roadmap:

1. **Month 1 (Advanced Excel & Sheets):** Master Pivot Tables, XLOOKUP, conditional formulas, and data cleaning.
2. **Month 2 (SQL):** Learn to query relational databases with freeCodeCamp's free interactive terminal.
3. **Month 3 (Power BI + Storytelling):** Build 3 dashboards analyzing Nigerian data (e.g. food inflation, fintech transactions) and present business takeaways.

Your mass communication background is actually a superpower here because top data analysts are hired for **data storytelling**!`,
      suggestedFollowUps: [
        'Show me free Excel and SQL courses',
        'What is entry level salary for data analysts in Nigeria?',
        'What jobs can I do right now?',
      ],
      actionLink: {
        label: 'View Data Courses',
        route: '/learning',
      },
    };
  }

  if (msg.includes('ready') || msg.includes('am i ready')) {
    return {
      text: `**Yes, Amaka!** Your Career Readiness Score is currently **68 / 100**, which means you are already qualified for entry-level **Content Writer**, **Social Media Assistant**, and **Communications** roles.

You have proven skills in Writing, Canva, and Social Media from your freelance experience. You do not need to be 100% ready to apply — if you meet 60%+ of the requirements in an entry-level job description, submit your application!`,
      suggestedFollowUps: [
        'Show me jobs with 85%+ match score',
        'How should I prepare for my TechNova interview?',
        'How do I answer "Tell me about yourself"?',
      ],
      actionLink: {
        label: 'Explore Job Matches',
        route: '/jobs',
      },
    };
  }

  if (msg.includes('interview') || msg.includes('technova') || msg.includes('prepare')) {
    return {
      text: `To ace your upcoming **TechNova Africa** interview for the Content Writer role:

1. **Research their product:** Understand that they operate in the fintech/SaaS ecosystem in West Africa. Mention 1-2 trends in African digital payments.
2. **Structure your answers with the STAR method:** (Situation, Task, Action, Result).
3. **Prepare a sample answer for your writing process:** E.g., *"First I research the audience pain points, outline the core thesis, draft the hook, and edit for brevity and tone."*
4. **Ask thoughtful questions at the end:** E.g., *"What is TechNova's primary organic growth goal for Q4, and how will content contribute?"*`,
      suggestedFollowUps: [
        'What salary should I ask for?',
        'What are common entry-level interview questions in Nigeria?',
        'Review my application status',
      ],
      actionLink: {
        label: 'View Application Tracker',
        route: '/applications',
      },
    };
  }

  // Default thoughtful response
  return {
    text: `That's a great question, **${user.name}**. As an early-career professional in Nigeria, the fastest way to accelerate your opportunities is combining your natural storytelling & communication strengths with high-demand digital skills like SEO and analytics.

Would you like advice on optimizing your job search strategy, preparing for an upcoming interview, or exploring courses to bridge your skill gaps?`,
    suggestedFollowUps: [
      'What jobs can I do with my skills?',
      'How can I improve my CV?',
      'What should I learn next?',
      'Am I ready for this job?',
    ],
  };
}
