import React from 'react';
import { getScoreColorClass } from '../../utils/formatting';

interface MatchMeterProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const MatchMeter: React.FC<MatchMeterProps> = ({ score, size = 'md', showLabel = true }) => {
  const color = getScoreColorClass(score);

  if (size === 'sm') {
    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${color.badgeBg} ${color.border}`}>
        {score}% Match
      </span>
    );
  }

  if (size === 'lg') {
    return (
      <div className="flex flex-col items-center">
        <div className="relative w-24 h-24 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-slate-200"
              strokeWidth="3.5"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className={score >= 80 ? 'text-emerald-600' : score >= 60 ? 'text-teal-600' : 'text-amber-500'}
              strokeDasharray={`${score}, 100`}
              strokeWidth="3.5"
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-2xl font-bold tracking-tight text-slate-900">{score}%</span>
            <span className="text-[10px] uppercase font-semibold text-slate-500">Match</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${color.badgeBg} ${color.border}`}>
      <div className={`w-2 h-2 rounded-full ${color.barColor}`} />
      <span>{score}% Match</span>
    </div>
  );
};
