import React from 'react';
import { Bookmark, MapPin, Building, Sparkles, ChevronRight, DollarSign, CheckCircle2, AlertCircle } from 'lucide-react';
import { JobOpportunity, UserProfile } from '../../types';
import { calculateJobMatch } from '../../utils/matching';
import { formatSalary, getRelativeTime } from '../../utils/formatting';
import { MatchMeter } from '../ui/MatchMeter';
import { useApp } from '../../context/AppContext';

interface JobCardProps {
  job: JobOpportunity;
  user: UserProfile;
  onSelect: (jobId: string) => void;
  compact?: boolean;
}

export const JobCard: React.FC<JobCardProps> = ({ job, user, onSelect, compact = false }) => {
  const { toggleSaveJob, isJobSaved, applyForJob } = useApp();
  const match = calculateJobMatch(job, user);
  const isSaved = isJobSaved(job.id);

  return (
    <div
      id={`job-card-${job.id}`}
      className="group relative bento-card p-5 flex flex-col justify-between"
    >
      <div>
        {/* Top Header: Company, Location, Save Button */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 text-white font-bold flex items-center justify-center text-sm shadow-xs ring-1 ring-slate-200 flex-shrink-0">
              {job.companyLogo || job.company.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h3
                onClick={() => onSelect(job.id)}
                className="font-bold text-slate-900 text-base sm:text-lg hover:text-emerald-700 transition-colors cursor-pointer leading-snug line-clamp-1"
              >
                {job.title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5 flex-wrap">
                <span className="font-semibold text-slate-700">{job.company}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  {job.isRemote ? 'Remote (Nigeria)' : job.location}
                </span>
              </div>
            </div>
          </div>

          <button
            id={`btn-save-job-${job.id}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleSaveJob(job.id);
            }}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              isSaved
                ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-100'
            }`}
            title={isSaved ? 'Remove from saved' : 'Save opportunity'}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-emerald-600 text-emerald-600' : ''}`} />
          </button>
        </div>

        {/* Tags Row: Match Score, Work Preference, Experience, Salary */}
        <div className="flex items-center gap-2 flex-wrap mb-3.5">
          <MatchMeter score={match.overallScore} size="sm" />

          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
            {job.workPreference}
          </span>

          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
            {job.experienceLevel}
          </span>

          {job.salary.isDisclosed && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/60">
              {formatSalary(job.salary)}
            </span>
          )}
        </div>

        {/* Match Breakdown Snippet */}
        {!compact && (
          <div className="bg-slate-50/80 rounded-xl p-3 mb-4 border border-slate-100 space-y-1.5 text-xs">
            {match.matchReasons.length > 0 && (
              <div className="flex items-start gap-1.5 text-emerald-800 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span className="line-clamp-1">{match.matchReasons[0]}</span>
              </div>
            )}
            {match.missingSkills.length > 0 && (
              <div className="flex items-start gap-1.5 text-amber-800">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                <span className="line-clamp-1">
                  Skills to develop: <strong>{match.missingSkills.slice(0, 2).join(', ')}</strong>
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-2">
        <span className="text-[11px] text-slate-400 font-medium">
          Posted {getRelativeTime(job.publishedAt)}
        </span>

        <div className="flex items-center gap-2">
          <button
            id={`btn-view-job-${job.id}`}
            onClick={() => onSelect(job.id)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:text-emerald-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <span>View Details</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
