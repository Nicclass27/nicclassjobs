import React from 'react';
import { Layers, Sparkles, Target, Compass, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RoadmapNode } from '../components/roadmap/RoadmapNode';

export const Roadmap: React.FC = () => {
  const { roadmapSteps, user, navigateTo } = useApp();

  const completedCount = roadmapSteps.filter((s) => s.status === 'completed').length;
  const progressPercent = Math.round((completedCount / roadmapSteps.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bento-card p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-xs font-bold mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>Personalized Progression Track</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
              Your Career Progression Roadmap
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
              Targeting: <strong>{user.targetRole}</strong>. Follow these actionable milestones to advance your career in Nigeria.
            </p>
          </div>

          {/* Progress summary box */}
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl sm:w-64">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
              <span>Roadmap Progress</span>
              <span className="text-emerald-700">{progressPercent}%</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-2">
              <div
                className="bg-emerald-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500">
              {completedCount} of {roadmapSteps.length} milestones accomplished
            </p>
          </div>
        </div>
      </div>

      {/* Roadmap Timeline Nodes */}
      <div className="pt-2">
        {roadmapSteps.map((step, idx) => (
          <RoadmapNode
            key={step.id}
            step={step}
            isLast={idx === roadmapSteps.length - 1}
          />
        ))}
      </div>

      {/* Career Coach Prompt Banner */}
      <div className="bento-card-dark p-6 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-emerald-800/50">
        <div>
          <h3 className="font-bold text-base sm:text-lg text-white font-display">Need help planning your next milestone?</h3>
          <p className="text-xs sm:text-sm text-emerald-100/80 mt-0.5">
            Ask the AI Career Coach how to prioritize your study time while applying for entry-level roles.
          </p>
        </div>
        <button
          onClick={() => navigateTo('/coach')}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer self-start sm:self-auto"
        >
          <span>Ask Career Coach</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
