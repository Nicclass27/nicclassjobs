import { UserProfile } from '../../types';
import { generateCareerCoachResponse } from '../../utils/careerCoach';

export const careerCoachService = {
  async sendMessage(userMessage: string, user: UserProfile) {
    // Simulate brief AI reasoning time
    await new Promise((res) => setTimeout(res, 350));
    return generateCareerCoachResponse(userMessage, user);
  },
};
