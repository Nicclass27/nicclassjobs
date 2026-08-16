import { mockCourses } from '../../data/courses';
import { LearningResource } from '../../types';

export const learningService = {
  async getCourses(targetSkill?: string, category?: string): Promise<LearningResource[]> {
    await new Promise((res) => setTimeout(res, 50));
    let courses = [...mockCourses];
    if (targetSkill) {
      const sLower = targetSkill.toLowerCase();
      courses = courses.filter((c) => c.targetSkill.toLowerCase().includes(sLower) || sLower.includes(c.targetSkill.toLowerCase()));
    }
    if (category && category !== 'All') {
      courses = courses.filter((c) => c.category === category);
    }
    return courses;
  },

  async getCoursesForSkillGaps(skillGaps: string[]): Promise<LearningResource[]> {
    await new Promise((res) => setTimeout(res, 50));
    const gapsSet = new Set(skillGaps.map((s) => s.toLowerCase()));
    return mockCourses.filter((c) => gapsSet.has(c.targetSkill.toLowerCase()) || skillGaps.some((g) => g.toLowerCase().includes(c.targetSkill.toLowerCase()) || c.targetSkill.toLowerCase().includes(g.toLowerCase())));
  },
};
