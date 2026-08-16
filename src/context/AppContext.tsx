import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialDemoUser } from '../data/user';
import { initialApplications } from '../data/applications';
import { initialRoadmap } from '../data/roadmap';
import {
  UserProfile,
  ApplicationItem,
  ApplicationStatus,
  RoadmapStep,
  CareerProfileResult,
  JobOpportunity,
} from '../types';
import { generateCareerProfileFromAssessment } from '../utils/matching';

interface AppContextType {
  user: UserProfile;
  updateUser: (updates: Partial<UserProfile>) => void;
  savedJobIds: string[];
  toggleSaveJob: (jobId: string) => void;
  isJobSaved: (jobId: string) => boolean;
  applications: ApplicationItem[];
  updateApplicationStatus: (appId: string, status: ApplicationStatus) => void;
  applyForJob: (job: JobOpportunity, notes?: string) => void;
  roadmapSteps: RoadmapStep[];
  toggleRoadmapStepStatus: (stepId: string) => void;
  currentRoute: string;
  selectedJobId: string | null;
  navigateTo: (route: string, jobId?: string) => void;
  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  latestAssessmentResult: CareerProfileResult | null;
  setLatestAssessmentResult: (result: CareerProfileResult | null) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(initialDemoUser);
  const [savedJobIds, setSavedJobIds] = useState<string[]>(['job-01', 'job-03']);
  const [applications, setApplications] = useState<ApplicationItem[]>(initialApplications);
  const [roadmapSteps, setRoadmapSteps] = useState<RoadmapStep[]>(initialRoadmap);
  const [currentRoute, setCurrentRoute] = useState<string>('/');
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);
  
  const [latestAssessmentResult, setLatestAssessmentResult] = useState<CareerProfileResult | null>(() => {
    return generateCareerProfileFromAssessment(
      initialDemoUser.skills,
      initialDemoUser.careerInterests,
      initialDemoUser.experienceYears,
      initialDemoUser.education.degree
    );
  });

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3200);
  };

  const navigateTo = (route: string, jobId?: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (jobId) {
      setSelectedJobId(jobId);
    }
    setCurrentRoute(route);
  };

  const updateUser = (updates: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...updates }));
    showToast('Profile successfully updated!');
  };

  const toggleSaveJob = (jobId: string) => {
    setSavedJobIds((prev) => {
      const exists = prev.includes(jobId);
      if (exists) {
        showToast('Removed opportunity from saved list', 'info');
        return prev.filter((id) => id !== jobId);
      } else {
        showToast('Opportunity saved to your shortlist! ✨', 'success');
        return [...prev, jobId];
      }
    });
  };

  const isJobSaved = (jobId: string) => savedJobIds.includes(jobId);

  const updateApplicationStatus = (appId: string, status: ApplicationStatus) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? { ...app, status, lastUpdated: new Date().toISOString().split('T')[0] }
          : app
      )
    );
    showToast(`Application moved to ${status}`);
  };

  const applyForJob = (job: JobOpportunity, notes?: string) => {
    const existing = applications.find((a) => a.jobId === job.id);
    if (existing) {
      updateApplicationStatus(existing.id, 'Applied');
      showToast('Application marked as Applied!');
      return;
    }

    const newApp: ApplicationItem = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      location: job.location,
      appliedDate: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
      status: 'Applied',
      notes: notes || 'Applied via direct opportunity link',
      matchScore: 91,
      nextStep: 'Awaiting initial employer review',
      salaryText: job.salary.min ? `₦${job.salary.min.toLocaleString()} / mo` : 'Competitive',
    };

    setApplications((prev) => [newApp, ...prev]);
    showToast(`Successfully tracked application for ${job.company}! 🚀`);
  };

  const toggleRoadmapStepStatus = (stepId: string) => {
    setRoadmapSteps((prev) =>
      prev.map((step) => {
        if (step.id === stepId) {
          const nextStatus =
            step.status === 'completed'
              ? 'in-progress'
              : step.status === 'in-progress'
              ? 'next'
              : step.status === 'next'
              ? 'completed'
              : 'in-progress';
          return { ...step, status: nextStatus };
        }
        return step;
      })
    );
    showToast('Roadmap milestone updated');
  };

  const resetDemoData = () => {
    setUser(initialDemoUser);
    setSavedJobIds(['job-01', 'job-03']);
    setApplications(initialApplications);
    setRoadmapSteps(initialRoadmap);
    setCurrentRoute('/');
    setSelectedJobId(null);
    showToast('Demo data restored to initial state', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        user,
        updateUser,
        savedJobIds,
        toggleSaveJob,
        isJobSaved,
        applications,
        updateApplicationStatus,
        applyForJob,
        roadmapSteps,
        toggleRoadmapStepStatus,
        currentRoute,
        selectedJobId,
        navigateTo,
        toast,
        showToast,
        latestAssessmentResult,
        setLatestAssessmentResult,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
