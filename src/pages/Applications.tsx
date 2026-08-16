import React, { useState } from 'react';
import {
  Bookmark,
  Building,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  ChevronRight,
  Plus,
  ArrowRight,
  Sparkles,
  Search,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ApplicationStatus } from '../types';
import { formatDate } from '../utils/formatting';

export const Applications: React.FC = () => {
  const { applications, updateApplicationStatus, navigateTo } = useApp();
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const statusList: ApplicationStatus[] = [
    'Saved',
    'Applied',
    'Screening',
    'Interview',
    'Offer',
    'Rejected',
  ];

  const filteredApps = applications.filter((app) => {
    const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
    const matchesSearch =
      searchQuery === '' ||
      app.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.company.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusBadgeStyle = (status: ApplicationStatus) => {
    switch (status) {
      case 'Interview':
        return 'bg-emerald-100 text-emerald-900 border-emerald-300';
      case 'Offer':
        return 'bg-purple-100 text-purple-900 border-purple-300 font-extrabold';
      case 'Screening':
        return 'bg-teal-100 text-teal-900 border-teal-300';
      case 'Applied':
        return 'bg-blue-100 text-blue-900 border-blue-300';
      case 'Saved':
        return 'bg-slate-100 text-slate-700 border-slate-300';
      case 'Rejected':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bento-card p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-xs font-bold mb-2">
            <Bookmark className="w-3.5 h-3.5" />
            <span>Opportunity Tracker</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
            Application Pipeline
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
            Track your status from saved shortlist to interviews and job offers across Nigerian tech employers.
          </p>
        </div>

        <button
          onClick={() => navigateTo('/jobs')}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Find Opportunities</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bento-card p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          <button
            onClick={() => setStatusFilter('All')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              statusFilter === 'All'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All ({applications.length})
          </button>
          {statusList.map((st) => {
            const count = applications.filter((a) => a.status === st).length;
            return (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  statusFilter === st
                    ? 'bg-emerald-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {st} {count > 0 && `(${count})`}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search tracked jobs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:border-emerald-600"
          />
        </div>
      </div>

      {/* Applications List */}
      {filteredApps.length > 0 ? (
        <div className="space-y-3">
          {filteredApps.map((app) => (
            <div
              key={app.id}
              className="bento-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              {/* Left Info */}
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3
                    onClick={() => navigateTo('/jobs', app.jobId)}
                    className="font-bold text-slate-900 text-base hover:text-emerald-700 cursor-pointer"
                  >
                    {app.jobTitle}
                  </h3>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {app.matchScore}% Match
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
                  <span className="font-semibold text-slate-700">{app.company}</span>
                  <span>•</span>
                  <span>{app.location}</span>
                  {app.salaryText && (
                    <>
                      <span>•</span>
                      <span className="text-slate-700 font-medium">{app.salaryText}</span>
                    </>
                  )}
                </div>

                {app.notes && (
                  <p className="text-xs text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100 line-clamp-2">
                    💬 {app.notes}
                  </p>
                )}

                {app.nextStep && (
                  <p className="text-xs text-emerald-800 font-medium flex items-center gap-1 pt-0.5">
                    <Clock className="w-3 h-3 text-emerald-600" />
                    <span>Next step: {app.nextStep}</span>
                  </p>
                )}
              </div>

              {/* Right Status Controller */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                <div className="flex items-center gap-2">
                  <label htmlFor={`select-status-${app.id}`} className="text-[11px] font-semibold text-slate-400">
                    Status:
                  </label>
                  <select
                    id={`select-status-${app.id}`}
                    value={app.status}
                    onChange={(e) => updateApplicationStatus(app.id, e.target.value as ApplicationStatus)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${getStatusBadgeStyle(
                      app.status
                    )}`}
                  >
                    {statusList.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <span className="text-[10px] text-slate-400">
                  Applied: {formatDate(app.appliedDate)}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 text-center max-w-md mx-auto space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Bookmark className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              You haven't started tracking any applications yet
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Explore Nigerian opportunities and click "Apply" or "Save" to organize your interview pipeline.
            </p>
          </div>
          <button
            onClick={() => navigateTo('/jobs')}
            className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer inline-flex items-center gap-1.5"
          >
            <span>Find Opportunities</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
