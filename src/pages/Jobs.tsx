import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { JobFilterBar } from '../components/jobs/JobFilterBar';
import { JobCard } from '../components/jobs/JobCard';
import { JobDetails } from './JobDetails';
import { jobService } from '../services/jobs/jobService';
import { JobOpportunity, JobFilterState } from '../types';
import { Briefcase, Sparkles, FilterX } from 'lucide-react';

export const Jobs: React.FC = () => {
  const { user, selectedJobId, navigateTo, savedJobIds } = useApp();
  const [jobs, setJobs] = useState<JobOpportunity[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [filters, setFilters] = useState<JobFilterState>({
    searchQuery: '',
    workPreference: 'All',
    location: 'All',
    experienceLevel: 'All',
    employmentType: 'All',
    category: 'All',
    sortBy: 'match',
    onlySaved: false,
  });

  useEffect(() => {
    async function fetchJobs() {
      setIsLoading(true);
      let results = await jobService.getJobs(filters, user);
      if (filters.onlySaved) {
        results = results.filter((j) => savedJobIds.includes(j.id));
      }
      setJobs(results);
      setIsLoading(false);
    }
    fetchJobs();
  }, [filters, user, savedJobIds]);

  // If a specific job is selected, render the full JobDetails view
  if (selectedJobId) {
    return (
      <JobDetails
        jobId={selectedJobId}
        onBack={() => navigateTo('/jobs', undefined)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bento-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
              Opportunity Explorer
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
              Nigerian & Remote
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Discover verified career openings ranked by skills match for <strong>{user.name}</strong>.
          </p>
        </div>

        <button
          onClick={() => navigateTo('/coach')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ask AI Coach: "Am I ready?"</span>
        </button>
      </div>

      {/* Filter Bar */}
      <JobFilterBar
        filters={filters}
        onFilterChange={setFilters}
        totalResults={jobs.length}
      />

      {/* Jobs Grid / List */}
      {isLoading ? (
        <div className="min-h-[300px] flex items-center justify-center">
          <p className="text-xs text-slate-500 font-medium">Filtering opportunities...</p>
        </div>
      ) : jobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              user={user}
              onSelect={(jobId) => navigateTo('/jobs', jobId)}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bento-card p-8 sm:p-12 text-center max-w-md mx-auto space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <FilterX className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">No opportunities match your current filters</h3>
            <p className="text-xs text-slate-500 mt-1">
              Try relaxing your search terms or resetting filters to see all verified opportunities.
            </p>
          </div>
          <button
            onClick={() =>
              setFilters({
                searchQuery: '',
                workPreference: 'All',
                location: 'All',
                experienceLevel: 'All',
                employmentType: 'All',
                category: 'All',
                sortBy: 'match',
                onlySaved: false,
              })
            }
            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
};
