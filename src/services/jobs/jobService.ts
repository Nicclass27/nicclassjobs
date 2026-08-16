import { mockJobs } from '../../data/jobs';
import { JobOpportunity, JobFilterState, UserProfile } from '../../types';
import { calculateJobMatch } from '../../utils/matching';

export const jobService = {
  async getJobs(filters?: Partial<JobFilterState>, user?: UserProfile): Promise<JobOpportunity[]> {
    // Simulated async delay for preview stability
    await new Promise((res) => setTimeout(res, 60));
    let results = [...mockJobs];

    if (!filters) return results;

    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      results = results.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.company.toLowerCase().includes(q) ||
          j.skills.some((s) => s.toLowerCase().includes(q)) ||
          j.description.toLowerCase().includes(q) ||
          j.location.toLowerCase().includes(q)
      );
    }

    if (filters.workPreference && filters.workPreference !== 'All') {
      if (filters.workPreference === 'Remote') {
        results = results.filter((j) => j.isRemote);
      } else {
        results = results.filter((j) => j.workPreference === filters.workPreference);
      }
    }

    if (filters.location && filters.location !== 'All') {
      results = results.filter((j) => j.state.toLowerCase().includes(filters.location!.toLowerCase()) || j.location.toLowerCase().includes(filters.location!.toLowerCase()));
    }

    if (filters.experienceLevel && filters.experienceLevel !== 'All') {
      results = results.filter((j) => j.experienceLevel === filters.experienceLevel);
    }

    if (filters.category && filters.category !== 'All') {
      results = results.filter((j) => j.category === filters.category);
    }

    if (filters.sortBy && user) {
      if (filters.sortBy === 'match') {
        results.sort((a, b) => {
          const matchA = calculateJobMatch(a, user).overallScore;
          const matchB = calculateJobMatch(b, user).overallScore;
          return matchB - matchA;
        });
      } else if (filters.sortBy === 'recent') {
        results.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
      } else if (filters.sortBy === 'salary') {
        results.sort((a, b) => (b.salary.max || 0) - (a.salary.max || 0));
      }
    }

    return results;
  },

  async getJobById(id: string): Promise<JobOpportunity | undefined> {
    await new Promise((res) => setTimeout(res, 40));
    return mockJobs.find((j) => j.id === id);
  },
};
