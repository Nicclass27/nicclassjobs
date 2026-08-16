import { EDUCATION_LEVELS, FIELDS_OF_STUDY, EXPERIENCE_LEVELS, NIGERIAN_STATES, POPULAR_SKILLS, CAREER_CATEGORIES } from './skills';

export interface AssessmentStepConfig {
  id: number;
  title: string;
  subtitle: string;
  category: 'education' | 'skills' | 'experience' | 'interests' | 'preference' | 'location' | 'goal';
}

export const ASSESSMENT_STEPS: AssessmentStepConfig[] = [
  {
    id: 1,
    title: 'Your Educational Background',
    subtitle: 'Tell us about your highest qualification and field of study in Nigeria or abroad.',
    category: 'education',
  },
  {
    id: 2,
    title: 'Your Current Skills',
    subtitle: 'Select all skills you currently feel confident using or have practiced (choose at least 3).',
    category: 'skills',
  },
  {
    id: 3,
    title: 'Your Experience Level',
    subtitle: 'How much hands-on practical, freelance, internship, or full-time experience do you have?',
    category: 'experience',
  },
  {
    id: 4,
    title: 'Career Fields of Interest',
    subtitle: 'Which industries or job categories excite you the most? (Select all that apply).',
    category: 'interests',
  },
  {
    id: 5,
    title: 'Work Setup Preference',
    subtitle: 'How would you prefer to work given your location, power, and commute preferences?',
    category: 'preference',
  },
  {
    id: 6,
    title: 'Your Current Location',
    subtitle: 'Where are you currently based in Nigeria? This helps with local vs. remote matching.',
    category: 'location',
  },
  {
    id: 7,
    title: 'Your Target Career Goal',
    subtitle: 'What role or milestone are you aiming to achieve over the next 6 to 12 months?',
    category: 'goal',
  },
];

export const CAREER_GOALS = [
  'Land my first full-time entry level job',
  'Find high-paying remote freelance gigs',
  'Switch careers into Tech or Digital Marketing',
  'Gain paid internship / NYSC placement experience',
  'Upskill to earn promotion / salary increase',
  'Build a portfolio & freelance agency',
];
