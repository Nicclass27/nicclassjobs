import React from 'react';
import { Search, Filter, SlidersHorizontal, X, Bookmark } from 'lucide-react';
import { JobFilterState } from '../../types';
import { CAREER_CATEGORIES } from '../../data/skills';

interface JobFilterBarProps {
  filters: JobFilterState;
  onFilterChange: (newFilters: JobFilterState) => void;
  totalResults: number;
}

export const JobFilterBar: React.FC<JobFilterBarProps> = ({
  filters,
  onFilterChange,
  totalResults,
}) => {
  const updateFilter = (key: keyof JobFilterState, value: any) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const clearAllFilters = () => {
    onFilterChange({
      searchQuery: '',
      workPreference: 'All',
      location: 'All',
      experienceLevel: 'All',
      employmentType: 'All',
      category: 'All',
      sortBy: 'match',
      onlySaved: false,
    });
  };

  const hasActiveFilters =
    filters.searchQuery !== '' ||
    filters.workPreference !== 'All' ||
    filters.location !== 'All' ||
    filters.experienceLevel !== 'All' ||
    filters.category !== 'All' ||
    filters.onlySaved;

  return (
    <div className="bento-card p-4 sm:p-5 mb-6 space-y-4">
      {/* Top Search Input & Sort */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            id="input-search-jobs"
            type="text"
            placeholder="Search by role (e.g. Content Writer), skill (SEO, Canva), or company..."
            value={filters.searchQuery}
            onChange={(e) => updateFilter('searchQuery', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
          />
          {filters.searchQuery && (
            <button
              onClick={() => updateFilter('searchQuery', '')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <label htmlFor="select-sort-jobs" className="text-xs font-semibold text-slate-500 hidden sm:block">
            Sort by:
          </label>
          <select
            id="select-sort-jobs"
            value={filters.sortBy}
            onChange={(e) => updateFilter('sortBy', e.target.value as any)}
            className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-emerald-600 cursor-pointer"
          >
            <option value="match">Highest Match %</option>
            <option value="recent">Most Recent</option>
            <option value="salary">Highest Salary</option>
          </select>
        </div>
      </div>

      {/* Quick Filter Chips */}
      <div className="flex items-center gap-2 flex-wrap pt-1">
        {/* Saved toggle */}
        <button
          id="chip-filter-saved"
          onClick={() => updateFilter('onlySaved', !filters.onlySaved)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
            filters.onlySaved
              ? 'bg-emerald-700 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>Saved Only</span>
        </button>

        {/* Work Preference dropdown */}
        <select
          id="select-filter-work-pref"
          value={filters.workPreference}
          onChange={(e) => updateFilter('workPreference', e.target.value)}
          aria-label="Filter by work preference"
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
            filters.workPreference !== 'All'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-slate-100 border-transparent text-slate-700 hover:bg-slate-200'
          }`}
        >
          <option value="All">All Setups</option>
          <option value="Remote">100% Remote</option>
          <option value="Hybrid">Hybrid</option>
          <option value="On-site">On-site</option>
        </select>

        {/* Location dropdown */}
        <select
          id="select-filter-location"
          value={filters.location}
          onChange={(e) => updateFilter('location', e.target.value)}
          aria-label="Filter by location"
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
            filters.location !== 'All'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-slate-100 border-transparent text-slate-700 hover:bg-slate-200'
          }`}
        >
          <option value="All">All Locations</option>
          <option value="Lagos">Lagos</option>
          <option value="Abuja">Abuja (FCT)</option>
          <option value="Ibadan">Ibadan (Oyo)</option>
          <option value="Port Harcourt">Port Harcourt</option>
          <option value="Remote">Remote Only</option>
        </select>

        {/* Experience Level dropdown */}
        <select
          id="select-filter-exp"
          value={filters.experienceLevel}
          onChange={(e) => updateFilter('experienceLevel', e.target.value)}
          aria-label="Filter by experience level"
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
            filters.experienceLevel !== 'All'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-slate-100 border-transparent text-slate-700 hover:bg-slate-200'
          }`}
        >
          <option value="All">All Experience</option>
          <option value="Entry Level">Entry Level</option>
          <option value="Junior">Junior</option>
          <option value="Internship">Internship</option>
        </select>

        {/* Category dropdown */}
        <select
          id="select-filter-category"
          value={filters.category}
          onChange={(e) => updateFilter('category', e.target.value)}
          aria-label="Filter by career category"
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
            filters.category !== 'All'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-slate-100 border-transparent text-slate-700 hover:bg-slate-200'
          }`}
        >
          <option value="All">All Categories</option>
          {CAREER_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Clear All */}
        {hasActiveFilters && (
          <button
            id="btn-clear-filters"
            onClick={clearAllFilters}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer ml-auto"
          >
            <X className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* Results Count summary */}
      <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
        <span>
          Showing <strong>{totalResults}</strong> verified career {totalResults === 1 ? 'opportunity' : 'opportunities'}
        </span>
        <span className="text-[11px] text-slate-400">Deterministic AI Matching active</span>
      </div>
    </div>
  );
};
