import { initialDemoUser } from '../../data/user';
import { UserProfile, AssessmentData } from '../../types';
import { generateCareerProfileFromAssessment } from '../../utils/matching';

export const profileService = {
  async getProfile(): Promise<UserProfile> {
    await new Promise((res) => setTimeout(res, 30));
    return { ...initialDemoUser };
  },

  async updateProfile(updates: Partial<UserProfile>, current: UserProfile): Promise<UserProfile> {
    await new Promise((res) => setTimeout(res, 50));
    return { ...current, ...updates };
  },

  async submitAssessment(data: AssessmentData, current: UserProfile): Promise<{ updatedProfile: UserProfile; careerProfile: any }> {
    await new Promise((res) => setTimeout(res, 600));
    const generated = generateCareerProfileFromAssessment(
      data.skills,
      data.careerInterests,
      data.experienceLevel,
      data.educationLevel
    );

    const updatedProfile: UserProfile = {
      ...current,
      education: {
        ...current.education,
        degree: data.educationLevel,
        field: data.fieldOfStudy || current.education.field,
        status: data.graduationStatus as any || current.education.status,
      },
      skills: Array.from(new Set([...current.skills, ...data.skills])),
      careerInterests: data.careerInterests,
      workPreference: data.workPreference,
      location: `${data.locationState}, Nigeria`,
      state: data.locationState,
      targetRole: data.careerGoal || current.targetRole,
      hasCompletedAssessment: true,
      readinessScore: generated.readinessScore,
    };

    return {
      updatedProfile,
      careerProfile: generated,
    };
  },
};
