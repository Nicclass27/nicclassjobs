import React from 'react';
import { CoachChat } from '../components/coach/CoachChat';
import { MessageSquareText, Sparkles, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CareerCoach: React.FC = () => {
  const { user } = useApp();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bento-card p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Simulated AI Career Advisor</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
              AI Career Coach
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
              Get instant, personalized answers on Nigerian career transitions, CV improvements, interview preparation, and bridging your skill gaps.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-2xl">
            <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>Pre-loaded with {user.name}'s profile data</span>
          </div>
        </div>
      </div>

      {/* Main Chat Shell */}
      <CoachChat />
    </div>
  );
};
