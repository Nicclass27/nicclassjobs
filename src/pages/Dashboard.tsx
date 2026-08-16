import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Briefcase,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Clock,
  Compass,
  AlertCircle,
  Layers,
  MessageSquareText,
  Target,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { JobCard } from '../components/jobs/JobCard';
import { CourseCard } from '../components/learning/CourseCard';
import { jobService } from '../services/jobs/jobService';
import { learningService } from '../services/learning/learningService';
import { JobOpportunity, LearningResource } from '../types';
import { MatchMeter } from '../components/ui/MatchMeter';

export const Dashboard: React.FC = () => {
  const { user, navigateTo, applications, roadmapSteps } = useApp();
  const [recommendedJobs, setRecommendedJobs] = useState<JobOpportunity[]>([]);
  const [recommendedCourses, setRecommendedCourses] = useState<LearningResource[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      setIsLoading(false);
      const jobs = await jobService.getJobs({ sortBy: 'match' }, user);
      setRecommendedJobs(jobs.slice(0, 4));

      const courses = await learningService.getCoursesForSkillGaps(['SEO', 'Google Analytics', 'Email Marketing']);
      setRecommendedCourses(courses.slice(0, 3));
    }
    loadDashboardData();
  }, [user]);

  const activeApplications = applications.filter((a) => a.status !== 'Saved');
  const savedApplications = applications.filter((a) => a.status === 'Saved');
  const nextRoadmapStep = roadmapSteps.find((r) => r.status === 'in-progress' || r.status === 'next') || roadmapSteps[1];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Personalized Bento Greeting Header */}
      <div className="bento-card p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-xs font-bold mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>Profile Active • {user.state}, Nigeria</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
            Good morning, {user.name.split(' ')[0]} 👋
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
            Here are opportunities, targeted skill gaps, and next career milestones based on your profile in <strong>{user.education.field}</strong>.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            id="dash-btn-ai-coach"
            onClick={() => navigateTo('/coach')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 shadow-sm transition-all active:scale-95 cursor-pointer"
          >
            <MessageSquareText className="w-4 h-4 text-emerald-400" />
            <span>Ask AI Coach</span>
          </button>

          <button
            id="dash-btn-assessment"
            onClick={() => navigateTo('/assessment')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Update Profile</span>
          </button>
        </div>
      </div>

      {/* Bento Grid: Readiness Score, AI Insight, Active Roadmap */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
        {/* Career Readiness Score Card */}
        <div className="bento-card md:col-span-6 lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Career Readiness</span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                Entry-Level Ready
              </span>
            </div>

            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-extrabold text-slate-900 font-display">{user.readinessScore}</span>
              <span className="text-base font-bold text-slate-400">/ 100</span>
            </div>

            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden mb-3">
              <div
                className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${user.readinessScore}%` }}
              />
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Your strongest areas are <strong>communication</strong> and <strong>content creation</strong>. Building SEO and analytics skills could unlock more high-paying opportunities.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 mt-4 flex items-center justify-between text-xs">
            <span className="text-slate-400 font-medium">Verified by Assessment</span>
            <button
              onClick={() => navigateTo('/roadmap')}
              className="text-emerald-700 font-bold hover:underline"
            >
              View Roadmap →
            </button>
          </div>
        </div>

        {/* AI Insight Card */}
        <div className="bento-card-dark md:col-span-6 lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>AI Opportunity Insight</span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-50 leading-relaxed font-normal">
              "You are already a strong match (<strong>85%+</strong>) for content and communications roles. Adding <strong>SEO</strong> to your skill set could increase your candidate match rate for remote international roles."
            </p>
          </div>

          <div className="pt-3 border-t border-emerald-800/60 mt-4 flex items-center justify-between">
            <span className="text-[11px] text-emerald-300/80">Skill Gap: SEO & GA4</span>
            <button
              onClick={() => navigateTo('/learning')}
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 hover:text-white transition-colors cursor-pointer"
            >
              <span>Explore SEO Courses</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Current Progression Step */}
        <div className="bento-card md:col-span-12 lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Current Milestone</span>
              <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                Milestone 2
              </span>
            </div>

            <h4 className="font-bold text-slate-900 text-sm sm:text-base leading-snug mb-1">
              {nextRoadmapStep.title}
            </h4>
            <p className="text-xs text-slate-500 mb-2">
              Target: {nextRoadmapStep.roleTarget}
            </p>

            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs text-slate-600 space-y-1">
              <p className="font-bold text-slate-700">Next Action:</p>
              <p className="line-clamp-2">{nextRoadmapStep.recommendedActions[0]}</p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 mt-3 flex items-center justify-between text-xs">
            <span className="text-slate-400 font-medium">Estimated: 3-6 Months</span>
            <button
              onClick={() => navigateTo('/roadmap')}
              className="text-emerald-700 font-bold hover:underline"
            >
              Progress tracker →
            </button>
          </div>
        </div>
      </div>

      {/* Skills To Build Bento Bar */}
      <div className="bento-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Priority Skills to Build</h3>
            <p className="text-xs text-slate-500">Closing these 3 gaps unlocks 8+ additional tech roles</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {['SEO', 'Google Analytics 4', 'Email Marketing'].map((sk) => (
            <button
              key={sk}
              onClick={() => navigateTo('/learning')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 transition-colors cursor-pointer"
            >
              <span>+ {sk}</span>
            </button>
          ))}
          <button
            onClick={() => navigateTo('/learning')}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 ml-1 cursor-pointer"
          >
            Open Learning Hub →
          </button>
        </div>
      </div>

      {/* Recommended Opportunities Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight font-display">
              Recommended Job Matches
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Ranked deterministically by skills compatibility and remote preference
            </p>
          </div>
          <button
            id="dash-link-all-jobs"
            onClick={() => navigateTo('/jobs')}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Explore all {mockJobsCount()} opportunities</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {recommendedJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              user={user}
              onSelect={(jobId) => navigateTo('/jobs', jobId)}
            />
          ))}
        </div>
      </div>

      {/* Applications Summary & Quick Learning Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Applications Tracker Mini Widget */}
        <div className="bento-card p-5 sm:p-6 lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-slate-900 text-base">Application Tracker</h3>
              <span className="text-xs font-bold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full">
                {applications.length} Total
              </span>
            </div>

            <div className="space-y-2.5">
              {applications.slice(0, 3).map((app) => (
                <div
                  key={app.id}
                  onClick={() => navigateTo('/applications')}
                  className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100 transition-colors cursor-pointer flex items-center justify-between text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-800 line-clamp-1">{app.jobTitle}</p>
                    <p className="text-slate-500">{app.company}</p>
                  </div>
                  <span
                    className={`font-bold px-2 py-0.5 rounded text-[11px] ${
                      app.status === 'Interview'
                        ? 'bg-emerald-100 text-emerald-800'
                        : app.status === 'Screening'
                        ? 'bg-teal-100 text-teal-800'
                        : app.status === 'Applied'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 mt-4">
            <button
              onClick={() => navigateTo('/applications')}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer text-center"
            >
              Manage All Applications
            </button>
          </div>
        </div>

        {/* Free Recommended Learning Courses */}
        <div className="bento-card p-5 sm:p-6 lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Recommended Learning Hub</h3>
              <p className="text-xs text-slate-500">Free tutorials addressing your identified skill gaps</p>
            </div>
            <button
              onClick={() => navigateTo('/learning')}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer"
            >
              View Hub →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            {recommendedCourses.slice(0, 2).map((course) => (
              <CourseCard key={course.id} course={course} isRecommendedForUser={true} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

function mockJobsCount() {
  return 12;
}
