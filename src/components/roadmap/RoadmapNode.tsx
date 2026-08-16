import React from 'react';
import { CheckCircle2, Circle, ArrowRight, BookOpen, Clock, Target } from 'lucide-react';
import { RoadmapStep } from '../../types';
import { useApp } from '../../context/AppContext';

interface RoadmapNodeProps {
  step: RoadmapStep;
  isLast?: boolean;
}

export const RoadmapNode: React.FC<RoadmapNodeProps> = ({ step, isLast = false }) => {
  const { toggleRoadmapStepStatus, navigateTo } = useApp();

  const getStatusBadge = () => {
    switch (step.status) {
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Completed
          </span>
        );
      case 'in-progress':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-100 text-teal-800 border border-teal-300">
            <Clock className="w-3.5 h-3.5 text-teal-600" />
            In Progress
          </span>
        );
      case 'next':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
            <Target className="w-3.5 h-3.5 text-amber-600" />
            Next Milestone
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
            Upcoming
          </span>
        );
    }
  };

  return (
    <div className="relative flex gap-4 sm:gap-6 group">
      {/* Left Timeline Line & Icon */}
      <div className="flex flex-col items-center">
        <button
          onClick={() => toggleRoadmapStepStatus(step.id)}
          className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all z-10 cursor-pointer shadow-xs ${
            step.status === 'completed'
              ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
              : step.status === 'in-progress'
              ? 'bg-teal-600 text-white ring-4 ring-teal-100 animate-pulse'
              : step.status === 'next'
              ? 'bg-amber-500 text-white ring-4 ring-amber-100'
              : 'bg-slate-200 text-slate-600'
          }`}
          title="Click to toggle milestone status"
        >
          {step.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : step.order}
        </button>

        {!isLast && (
          <div className="w-0.5 flex-1 bg-slate-200 group-hover:bg-slate-300 transition-colors my-2" />
        )}
      </div>

      {/* Main Roadmap Card */}
      <div className="flex-1 bento-card p-4 sm:p-5 mb-6">
        <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-bold text-slate-900 text-base sm:text-lg">{step.title}</h4>
              {getStatusBadge()}
            </div>
            {step.roleTarget && (
              <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                Target Role: {step.roleTarget} • <span className="text-slate-500">{step.timeframe}</span>
              </p>
            )}
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3.5">
          {step.description}
        </p>

        {/* Recommended Actions */}
        <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 mb-3 space-y-1.5">
          <p className="text-xs font-bold text-slate-700 uppercase tracking-wide">Key Action Items:</p>
          <ul className="space-y-1 text-xs text-slate-600">
            {step.recommendedActions.map((action, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold">•</span>
                <span>{action}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Skills required & Learning link */}
        <div className="flex items-center justify-between gap-2 flex-wrap pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-semibold text-slate-500">Skills:</span>
            {step.requiredSkills.map((sk) => (
              <span key={sk} className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                {sk}
              </span>
            ))}
          </div>

          <button
            onClick={() => navigateTo('/learning')}
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Recommended Courses</span>
          </button>
        </div>
      </div>
    </div>
  );
};
