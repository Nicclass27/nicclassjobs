import { JobOpportunity, UserProfile, JobMatchBreakdown } from '../types';

export function calculateJobMatch(job: JobOpportunity, user: UserProfile): JobMatchBreakdown {
  const userSkillsSet = new Set(user.skills.map((s) => s.toLowerCase().trim()));
  const jobSkills = job.skills || [];
  
  const matchingSkills: string[] = [];
  const missingSkills: string[] = [];

  jobSkills.forEach((skill) => {
    const sLower = skill.toLowerCase().trim();
    if (userSkillsSet.has(sLower) || user.skills.some(us => us.toLowerCase().includes(sLower) || sLower.includes(us.toLowerCase()))) {
      matchingSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  // 1. Skills Score (Weight: 45%)
  const skillRatio = jobSkills.length > 0 ? matchingSkills.length / jobSkills.length : 0.8;
  const skillsScore = Math.min(100, Math.round(skillRatio * 100));

  // 2. Experience Score (Weight: 25%)
  let experienceScore = 75;
  const expSummary = (user.experienceYears + ' ' + user.experienceSummary).toLowerCase();
  if (job.experienceLevel === 'Entry Level' || job.experienceLevel === 'Internship') {
    experienceScore = 95;
  } else if (job.experienceLevel === 'Junior') {
    experienceScore = expSummary.includes('1 year') || expSummary.includes('2 year') || expSummary.includes('freelance') ? 90 : 70;
  } else {
    experienceScore = 65;
  }

  // 3. Career Interest Score (Weight: 15%)
  const userInterests = user.careerInterests.map((i) => i.toLowerCase());
  const categoryLower = job.category.toLowerCase();
  const titleLower = job.title.toLowerCase();
  
  const hasInterestMatch = userInterests.some(interest => 
    categoryLower.includes(interest) || 
    titleLower.includes(interest) ||
    interest.includes(categoryLower) ||
    (interest.includes('content') && titleLower.includes('content')) ||
    (interest.includes('marketing') && titleLower.includes('marketing')) ||
    (interest.includes('social') && titleLower.includes('social'))
  );
  const interestScore = hasInterestMatch ? 95 : 60;

  // 4. Location / Work Preference Score (Weight: 15%)
  let locationScore = 70;
  if (job.isRemote && (user.workPreference === 'Remote' || user.workPreference === 'Any' || user.workPreference === 'Hybrid')) {
    locationScore = 100;
  } else if (job.state.toLowerCase().includes(user.state.toLowerCase()) || user.state.toLowerCase().includes(job.state.toLowerCase())) {
    locationScore = 95;
  } else if (job.workPreference === user.workPreference) {
    locationScore = 85;
  }

  // Weighted Overall Score
  const overallScore = Math.min(
    99,
    Math.max(
      35,
      Math.round(
        skillsScore * 0.45 +
        experienceScore * 0.25 +
        interestScore * 0.15 +
        locationScore * 0.15
      )
    )
  );

  // Generate clear, constructive match reasons
  const matchReasons: string[] = [];
  if (matchingSkills.length > 0) {
    const topSkills = matchingSkills.slice(0, 3).join(', ');
    matchReasons.push(`Strong skills alignment in ${topSkills}`);
  }
  if (job.isRemote && user.workPreference === 'Remote') {
    matchReasons.push('100% remote setup matches your work preference');
  } else if (job.state.toLowerCase().includes(user.state.toLowerCase())) {
    matchReasons.push(`Located in ${user.state}, Nigeria`);
  }
  if (job.experienceLevel === 'Entry Level' || job.experienceLevel === 'Junior') {
    matchReasons.push(`${job.experienceLevel} role fits your background`);
  }
  if (hasInterestMatch) {
    matchReasons.push(`Directly matches your interest in ${job.category}`);
  }

  return {
    jobId: job.id,
    overallScore,
    skillsScore,
    experienceScore,
    interestScore,
    locationScore,
    matchReasons,
    matchingSkills,
    missingSkills,
  };
}

export function generateCareerProfileFromAssessment(skills: string[], interests: string[], experience: string, education: string) {
  const isContentHeavy = skills.some(s => ['Writing', 'Copywriting', 'Canva', 'Social Media', 'Content Creation', 'Storytelling'].includes(s));
  const isTechHeavy = skills.some(s => ['HTML/CSS', 'JavaScript', 'React', 'Python', 'SQL', 'Node.js'].includes(s));
  const isDataHeavy = skills.some(s => ['Excel / Google Sheets', 'SQL', 'Python', 'Data Analysis', 'Power BI'].includes(s));
  const isDesignHeavy = skills.some(s => ['Figma', 'UI/UX Design', 'Graphic Design', 'Canva'].includes(s));

  let summary = 'You have a strong foundation for digital, creative, and communicative opportunities in Nigeria.';
  const strengths: string[] = skills.slice(0, 4);
  let recommendedRoles: string[] = ['Content Writer', 'Social Media Assistant', 'Communications Associate', 'Digital Marketing Intern'];
  let skillsToDevelop: string[] = ['SEO', 'Google Analytics', 'Content Strategy', 'Email Marketing'];

  if (isContentHeavy) {
    summary = 'You have a strong foundation for content and digital communication roles. Your writing, social media, and Canva skills make you a high-potential candidate for entry-level content, brand communications, and digital marketing opportunities across African startups.';
    recommendedRoles = ['Content Writer', 'Social Media Assistant', 'Copywriter', 'Communications Assistant', 'Digital Marketing Intern'];
    skillsToDevelop = ['SEO', 'Google Analytics 4', 'Content Strategy', 'Email Marketing (Mailchimp/Brevo)'];
  } else if (isDataHeavy) {
    summary = 'You exhibit strong analytical instincts with data processing tools. With structured SQL and dashboard development, you can accelerate into junior data analyst and business intelligence roles.';
    recommendedRoles = ['Junior Data Analyst', 'Business Intelligence Associate', 'Operations Analyst', 'Reporting Specialist'];
    skillsToDevelop = ['Advanced SQL', 'Power BI / Tableau', 'Python for Data Analysis', 'Statistical Analysis'];
  } else if (isTechHeavy) {
    summary = 'You have foundational software programming capabilities. Focusing on real-world projects and full-stack integration will make you highly competitive for junior developer roles.';
    recommendedRoles = ['Junior Frontend Developer', 'Software Engineer Intern', 'Junior Web Developer', 'Technical Support Engineer'];
    skillsToDevelop = ['TypeScript', 'REST API Integration', 'State Management', 'Testing & CI/CD'];
  } else if (isDesignHeavy) {
    summary = 'You demonstrate strong visual and user experience design capabilities. Building deep design system and mobile UX research expertise will position you for high-impact tech product roles.';
    recommendedRoles = ['Associate Product Designer', 'UI/UX Designer', 'Brand Visual Designer', 'Design System Apprentice'];
    skillsToDevelop = ['User Research & Testing', 'Design Systems in Figma', 'Interactive Prototyping', 'Accessibility (a11y)'];
  }

  return {
    summary,
    readinessScore: 68,
    strengths: strengths.length > 0 ? strengths : ['Communication', 'Research', 'Problem Solving'],
    recommendedRoles,
    skillsToDevelop,
    marketInsights: 'High hiring demand in Lagos, Abuja, and remote teams for talent combining creative storytelling with basic SEO and analytics awareness.',
    suggestedFirstSteps: [
      'Audit your current portfolio or write 3 sample pieces',
      'Take the free 2.5-hour SEO masterclass in the Learning Hub',
      'Apply to 3 entry-level roles on Career AI Nigeria',
    ],
  };
}
