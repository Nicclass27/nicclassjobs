import React, { useState, useEffect } from 'react';
import { BookOpen, Sparkles, Search, Filter, ExternalLink, Award, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { learningService } from '../services/learning/learningService';
import { LearningResource } from '../types';
import { CourseCard } from '../components/learning/CourseCard';
import { CAREER_CATEGORIES } from '../data/skills';

export const Learning: React.FC = () => {
  const { user } = useApp();
  const [courses, setCourses] = useState<LearningResource[]>([]);
  const [recommendedCourses, setRecommendedCourses] = useState<LearningResource[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    async function loadLearningData() {
      const all = await learningService.getCourses();
      setCourses(all);

      const recommended = await learningService.getCoursesForSkillGaps(['SEO', 'Google Analytics', 'Email Marketing']);
      setRecommendedCourses(recommended);
    }
    loadLearningData();
  }, []);

  const filteredCourses = courses.filter((c) => {
    const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.targetSkill.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bento-card p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-xs font-bold mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Verified Free & Low-Cost Pathways</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
              Learning Hub & Skill Gap Bridge
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
              Targeted courses curated to bridge the exact skill gaps between your current background and high-paying tech and agency roles.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl text-xs space-y-0.5 sm:self-start flex-shrink-0">
            <span className="font-bold text-slate-700">Target Skill Gaps:</span>
            <div className="flex gap-1.5 flex-wrap pt-1">
              {['SEO', 'GA4', 'Email Marketing'].map((g) => (
                <span key={g} className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold text-[10px]">
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recommended for You (Based on skill gaps) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2 font-display">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <span>Recommended for Your Skill Gaps</span>
            </h2>
            <p className="text-xs text-slate-500">
              High-ROI tutorials directly addressing skills requested by Nigerian tech employers
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {recommendedCourses.map((course) => (
            <CourseCard key={course.id} course={course} isRecommendedForUser={true} />
          ))}
        </div>
      </div>

      {/* Explorer Search & Categories */}
      <div className="space-y-4 pt-4 border-t border-slate-200">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Explore All Skill Pathways
          </h2>
          <p className="text-xs text-slate-500">
            Search from our library of vetted beginner and intermediate resources.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by course title, tool (e.g. Figma, SQL, Canva) or provider..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:border-emerald-600 shadow-2xs"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              All Topics
            </button>
            {CAREER_CATEGORIES.slice(0, 4).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* All Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} isRecommendedForUser={false} />
          ))}
        </div>
      </div>

      {/* External Resources Transparency Notice */}
      <div className="bg-slate-100 rounded-2xl p-4 text-xs text-slate-500 leading-relaxed">
        <strong>Transparency Note:</strong> All recommended courses link to external educational platforms (YouTube, Google Digital Garage, Coursera, ALX Africa, Udemy). Career AI Nigeria curates the best free and low-cost learning resources for Nigerian students and does not claim official sponsorship.
      </div>
    </div>
  );
};
