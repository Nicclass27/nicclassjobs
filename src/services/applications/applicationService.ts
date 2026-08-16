import { initialApplications } from '../../data/applications';
import { ApplicationItem, ApplicationStatus } from '../../types';

export const applicationService = {
  async getApplications(): Promise<ApplicationItem[]> {
    await new Promise((res) => setTimeout(res, 30));
    return [...initialApplications];
  },

  async updateStatus(appId: string, status: ApplicationStatus, current: ApplicationItem[]): Promise<ApplicationItem[]> {
    await new Promise((res) => setTimeout(res, 40));
    return current.map((app) =>
      app.id === appId
        ? { ...app, status, lastUpdated: new Date().toISOString().split('T')[0] }
        : app
    );
  },

  async addApplication(newApp: Omit<ApplicationItem, 'id' | 'lastUpdated'>, current: ApplicationItem[]): Promise<ApplicationItem[]> {
    await new Promise((res) => setTimeout(res, 40));
    const created: ApplicationItem = {
      ...newApp,
      id: `app-${Date.now()}`,
      lastUpdated: new Date().toISOString().split('T')[0],
    };
    return [created, ...current];
  },
};
