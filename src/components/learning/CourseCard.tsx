import React from 'react';
import { ExternalLink, Clock, Award, Star, BookOpen } from 'lucide-react';
import { LearningResource } from '../../types';

interface CourseCardProps {
  course: LearningResource;
  isRecommendedForUser?: boolean;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, isRecommendedForUser = false }) => {
  const getProviderBadge = (provider: string) => {
    switch (provider) {
      case 'YouTube':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Coursera':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Udemy':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Google Digital Garage':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'ALX Africa':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'freeCodeCamp':
        return 'bg-slate-900 text-white border-slate-800';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div
      id={`course-card-${course.id}`}
      className="bento-card p-5 flex flex-col justify-between group"
    >
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-bold border ${getProviderBadge(course.provider)}`}>
            {course.provider}
          </span>

          <div className="flex items-center gap-2">
            {isRecommendedForUser && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
                ★ Recommended for Gap
              </span>
            )}
            <span
              className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                course.isFree ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {course.costLabel}
            </span>
          </div>
        </div>

        {/* Course Title */}
        <h4 className="font-bold text-slate-900 text-base group-hover:text-emerald-700 transition-colors leading-snug line-clamp-2 mb-2">
          {course.title}
        </h4>

        {/* Skill Tag & Meta info */}
        <div className="flex items-center gap-2.5 text-xs text-slate-500 mb-3 flex-wrap">
          <span className="inline-flex items-center font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200/50">
            Skill: {course.targetSkill}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1 text-amber-600 font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {course.rating}
          </span>
        </div>

        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
          {course.description}
        </p>
      </div>

      {/* Action Link */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] text-slate-400 font-medium">{course.level}</span>
        <a
          id={`link-course-${course.id}`}
          href={course.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white hover:bg-emerald-700 transition-colors shadow-xs"
        >
          <span>Start Learning</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};
