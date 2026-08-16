import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Share2,
  MapPin,
  Building,
  DollarSign,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ExternalLink,
  BookOpen,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { jobService } from '../services/jobs/jobService';
import { learningService } from '../services/learning/learningService';
import { JobOpportunity, LearningResource } from '../types';
import { calculateJobMatch } from '../utils/matching';
import { formatSalary, formatDate } from '../utils/formatting';
import { MatchMeter } from '../components/ui/MatchMeter';
import { CourseCard } from '../components/learning/CourseCard';

interface JobDetailsProps {
  jobId: string;
  onBack: () => void;
}

export const JobDetails: React.FC<JobDetailsProps> = ({ jobId, onBack }) => {
  const { user, isJobSaved, toggleSaveJob, applyForJob, navigateTo, applications } = useApp();
  const [job, setJob] = useState<JobOpportunity | null>(null);
  const [skillGapCourses, setSkillGapCourses] = useState<LearningResource[]>([]);
  const [isApplying, setIsApplying] = useState(false);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applyNotes, setApplyNotes] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    async function loadJob() {
      const found = await jobService.getJobById(jobId);
      if (found) {
        setJob(found);
        const match = calculateJobMatch(found, user);
        if (match.missingSkills.length > 0) {
          const courses = await learningService.getCoursesForSkillGaps(match.missingSkills);
          setSkillGapCourses(courses);
        }
      }
    }
    loadJob();
  }, [jobId, user]);

  if (!job) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center p-6 text-center">
        <p className="text-slate-500 text-sm">Loading opportunity details...</p>
      </div>
    );
  }

  const match = calculateJobMatch(job, user);
  const isSaved = isJobSaved(job.id);
  const existingApp = applications.find((a) => a.jobId === job.id);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleConfirmApply = () => {
    applyForJob(job, applyNotes);
    setApplyModalOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back button & quick actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Opportunities</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            title="Share job link"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => toggleSaveJob(job.id)}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              isSaved
                ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
            title={isSaved ? 'Remove from saved' : 'Save opportunity'}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-emerald-600' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Job Hero Header */}
      <div className="bento-card p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white font-extrabold flex items-center justify-center text-lg shadow-xs ring-1 ring-slate-200 flex-shrink-0">
              {job.companyLogo || job.company.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight font-display">
                  {job.title}
                </h1>
                {job.verified && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                    <ShieldCheck className="w-3 h-3" />
                    Verified Employer
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold text-slate-700 mt-1">
                {job.company} • <span className="text-slate-500">{job.location}</span>
              </p>
            </div>
          </div>

          {/* Match Score Display */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex items-center gap-3 sm:self-start flex-shrink-0">
            <MatchMeter score={match.overallScore} size="md" />
            <div className="text-right sm:text-left">
              <p className="text-xs font-bold text-slate-900">Your Compatibility</p>
              <p className="text-[11px] text-slate-500">Based on {user.skills.length} verified skills</p>
            </div>
          </div>
        </div>

        {/* Tags Row */}
        <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-slate-100 text-xs">
          <span className="px-3 py-1 bg-slate-100 text-slate-800 font-semibold rounded-full">
            {job.workPreference}
          </span>
          <span className="px-3 py-1 bg-slate-100 text-slate-800 font-semibold rounded-full">
            {job.employmentType}
          </span>
          <span className="px-3 py-1 bg-slate-100 text-slate-800 font-semibold rounded-full">
            {job.experienceLevel}
          </span>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-900 font-bold border border-emerald-200 rounded-full">
            {formatSalary(job.salary)}
          </span>
          <span className="text-slate-400 ml-auto">
            Deadline: {formatDate(job.deadline)}
          </span>
        </div>

        {/* Action Button Bar */}
        <div className="flex items-center gap-3 pt-2">
          <button
            id="btn-apply-job-main"
            onClick={() => setApplyModalOpen(true)}
            className="flex-1 py-3 px-6 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-xs transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2"
          >
            <span>{existingApp ? `Already Tracked (${existingApp.status})` : 'Apply for this opportunity'}</span>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Deterministic Match Breakdown (Why it matches & Skill gaps) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {/* Why this matches you */}
        <div className="bento-card p-5 space-y-3">
          <h3 className="text-sm font-bold text-emerald-950 uppercase tracking-wide flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Why this matches you</span>
          </h3>

          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            {match.matchReasons.map((reason, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 border-t border-slate-100">
            <span className="text-xs font-semibold text-slate-500">Matching skills detected:</span>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {match.matchingSkills.map((sk) => (
                <span key={sk} className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  ✓ {sk}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Skills to improve / Gap Analysis */}
        <div className="bento-card p-5 space-y-3">
          <h3 className="text-sm font-bold text-amber-950 uppercase tracking-wide flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <span>Skills to improve for this role</span>
          </h3>

          {match.missingSkills.length > 0 ? (
            <>
              <p className="text-xs text-slate-600">
                You possess the core communication foundation. Adding these complementary tools will maximize your interview callback rate:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {match.missingSkills.map((sk) => (
                  <span key={sk} className="px-2.5 py-1 rounded text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200">
                    ○ {sk}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 pt-1">
                See recommended free tutorials below to bridge these gaps in under a weekend.
              </p>
            </>
          ) : (
            <p className="text-xs text-emerald-800 bg-emerald-50 p-3 rounded-xl">
              🌟 You meet 100% of the required skills for this role! Submit your application with high confidence.
            </p>
          )}
        </div>
      </div>

      {/* Description & Responsibilities */}
      <div className="bento-card p-5 sm:p-7 space-y-6">
        <div>
          <h3 className="text-base font-bold text-slate-900 mb-2">About the Role</h3>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {job.description}
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold text-slate-900 mb-2">Key Responsibilities</h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            {job.responsibilities.map((resp, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-700 font-bold">•</span>
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-bold text-slate-900 mb-2">Requirements & Qualifications</h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            {job.requirements.map((req, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-700 font-bold">•</span>
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-bold text-slate-900 mb-2">Benefits & Perks</h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            {job.benefits.map((ben, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-teal-700 font-bold">✓</span>
                <span>{ben}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recommended Learning For This Job's Gaps */}
      {skillGapCourses.length > 0 && (
        <div className="bento-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-700" />
                <span>Recommended Courses for this Opportunity</span>
              </h3>
              <p className="text-xs text-slate-500">Short tutorials to bridge {match.missingSkills.join(', ')}</p>
            </div>
            <button
              onClick={() => navigateTo('/learning')}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800"
            >
              All Courses →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skillGapCourses.slice(0, 2).map((c) => (
              <CourseCard key={c.id} course={c} isRecommendedForUser={true} />
            ))}
          </div>
        </div>
      )}

      {/* Application Confirmation Modal */}
      {applyModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Track Application for {job.company}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Applying for: <strong>{job.title}</strong>
              </p>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs space-y-1">
              <p className="font-bold text-slate-700">Official Application URL:</p>
              <p className="text-emerald-700 truncate font-mono text-[11px]">{job.applicationUrl}</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Personal Application Notes (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="E.g., Sent CV and portfolio via email; follow up next Tuesday."
                value={applyNotes}
                onChange={(e) => setApplyNotes(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:border-emerald-600"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setApplyModalOpen(false)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                id="btn-confirm-apply"
                onClick={handleConfirmApply}
                className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
              >
                Save & Mark as Applied
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
