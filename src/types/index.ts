export type WorkPreference = 'Remote' | 'Hybrid' | 'On-site' | 'Any';

export type ExperienceLevel = 'Entry Level' | 'Junior' | 'Mid Level' | 'Internship' | 'Freelance';

export type EmploymentType = 'Full-time' | 'Part-time' | 'Contract' | 'Internship';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  location: string;
  state: string;
  country: string;
  education: {
    degree: string;
    field: string;
    institution: string;
    graduationYear: string;
    status: 'Graduated' | 'Final Year' | 'Undergraduate' | 'Postgraduate';
  };
  skills: string[];
  experienceYears: string;
  experienceSummary: string;
  careerInterests: string[];
  workPreference: WorkPreference;
  targetRole: string;
  bio: string;
  hasCompletedAssessment: boolean;
  readinessScore: number;
}

export interface AssessmentData {
  educationLevel: string;
  fieldOfStudy: string;
  graduationStatus: string;
  skills: string[];
  experienceLevel: string;
  careerInterests: string[];
  workPreference: WorkPreference;
  locationState: string;
  careerGoal: string;
}

export interface CareerProfileResult {
  summary: string;
  readinessScore: number;
  strengths: string[];
  recommendedRoles: string[];
  skillsToDevelop: string[];
  marketInsights: string;
  suggestedFirstSteps: string[];
}

export interface JobOpportunity {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  state: string;
  isRemote: boolean;
  workPreference: WorkPreference;
  employmentType: EmploymentType;
  experienceLevel: ExperienceLevel;
  salary: {
    min?: number;
    max?: number;
    currency: string;
    period: 'monthly' | 'annually' | 'project';
    isDisclosed: boolean;
  };
  description: string;
  requirements: string[];
  responsibilities: string[];
  benefits: string[];
  skills: string[];
  category: string;
  publishedAt: string;
  deadline: string;
  applicationUrl: string;
  verified: boolean;
  featured?: boolean;
}

export interface JobMatchBreakdown {
  jobId: string;
  overallScore: number;
  skillsScore: number;
  experienceScore: number;
  interestScore: number;
  locationScore: number;
  matchReasons: string[];
  matchingSkills: string[];
  missingSkills: string[];
}

export interface LearningResource {
  id: string;
  title: string;
  provider: 'YouTube' | 'Coursera' | 'Udemy' | 'freeCodeCamp' | 'ALX Africa' | 'Google Digital Garage' | 'Other';
  targetSkill: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  duration: string;
  isFree: boolean;
  costLabel: string;
  rating: number;
  reviewsCount?: number;
  url: string;
  description: string;
  thumbnail?: string;
}

export type ApplicationStatus = 'Saved' | 'Applied' | 'Screening' | 'Interview' | 'Offer' | 'Rejected';

export interface ApplicationItem {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  location: string;
  appliedDate: string;
  lastUpdated: string;
  status: ApplicationStatus;
  notes?: string;
  matchScore: number;
  nextStep?: string;
  salaryText?: string;
}

export interface RoadmapStep {
  id: string;
  order: number;
  title: string;
  roleTarget?: string;
  timeframe: string;
  description: string;
  status: 'completed' | 'in-progress' | 'next' | 'upcoming';
  recommendedActions: string[];
  requiredSkills: string[];
  suggestedCourses: string[];
}

export interface CoachMessage {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  timestamp: string;
  suggestedFollowUps?: string[];
  actionLink?: {
    label: string;
    route: string;
  };
}

export interface JobFilterState {
  searchQuery: string;
  workPreference: string;
  location: string;
  experienceLevel: string;
  employmentType: string;
  category: string;
  sortBy: 'match' | 'recent' | 'salary';
  onlySaved: boolean;
}
