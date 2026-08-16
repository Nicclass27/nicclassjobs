import React from 'react';
import {
  Sparkles,
  ArrowRight,
  Compass,
  CheckCircle2,
  TrendingUp,
  BookOpen,
  MessageSquareText,
  ShieldCheck,
  Building2,
  Users,
  Target,
  Briefcase,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockJobs } from '../data/jobs';
import { calculateJobMatch } from '../utils/matching';
import { MatchMeter } from '../components/ui/MatchMeter';

export const Home: React.FC = () => {
  const { navigateTo, user } = useApp();

  const featuredOpportunities = mockJobs.slice(0, 3);

  const steps = [
    {
      step: '1',
      title: 'Tell us about yourself',
      desc: 'Share your Nigerian degree, practical skills, and work preference in a quick 2-minute assessment.',
    },
    {
      step: '2',
      title: 'Discover opportunities',
      desc: 'View curated remote and hybrid Nigerian job roles matching your exact profile with transparent match scores.',
    },
    {
      step: '3',
      title: 'Find your skill gaps',
      desc: 'See exactly why you match and which 1-2 skills (like SEO or SQL) are needed for high-paying roles.',
    },
    {
      step: '4',
      title: 'Learn what you need',
      desc: 'Access verified, free and low-cost courses curated for fast execution and tangible portfolio samples.',
    },
    {
      step: '5',
      title: 'Move closer to your goals',
      desc: 'Track applications, simulate interview answers with your AI coach, and hit career roadmap milestones.',
    },
  ];

  const features = [
    {
      icon: Sparkles,
      title: 'AI Career Assessment',
      desc: 'Identify your true career readiness and discover non-obvious roles tailored to your Nigerian university degree.',
    },
    {
      icon: Briefcase,
      title: 'Personalized Job Matches',
      desc: 'Deterministic matching algorithm ranking verified local and remote jobs by skill compatibility and experience level.',
    },
    {
      icon: TrendingUp,
      title: 'Skill Gap Analysis',
      desc: 'Clear breakdown showing which skills you already have and the specific tools you need to level up.',
    },
    {
      icon: BookOpen,
      title: 'Learning Recommendations',
      desc: 'Direct links to high-quality free YouTube, Google, and Coursera tutorials addressing your exact missing skills.',
    },
    {
      icon: MessageSquareText,
      title: 'Simulated AI Career Coach',
      desc: 'Ask questions about Nigerian CV tailoring, remote dollar/Naira rates, interview strategies, and transition paths.',
    },
    {
      icon: Target,
      title: 'Interactive Career Roadmap',
      desc: 'Visual progression milestones guiding you from fresh graduate / intern to junior professional and specialist.',
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bento-card-dark p-6 sm:p-10 lg:p-14 border border-emerald-800/40 shadow-xl">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Built for Nigerian Graduates & Job Seekers</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight font-display">
            Find opportunities that <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">fit your future.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl">
            Career AI Nigeria helps you discover jobs, identify the skills you need, and find the next step toward the career you want. Discover what you can do. Find opportunities. Build the skills to get there.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <button
              id="hero-btn-start-assessment"
              onClick={() => navigateTo('/assessment')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/40 transition-all active:scale-98 cursor-pointer"
            >
              <span>Start My Career Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-btn-explore-jobs"
              onClick={() => navigateTo('/jobs')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all cursor-pointer"
            >
              <span>Explore Opportunities</span>
            </button>
          </div>

          {/* Key Metrics / Highlights Bento Bar */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-emerald-900/60 text-center sm:text-left">
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-white font-display">100%</p>
              <p className="text-xs text-emerald-300/80">Deterministic Match</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-emerald-400 font-display">12+</p>
              <p className="text-xs text-emerald-300/80">Verified Opportunities</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-teal-300 font-display">₦0</p>
              <p className="text-xs text-emerald-300/80">Free Assessment</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Transparency Note */}
      <section className="bento-card-accent p-4 sm:p-5 flex items-start gap-3.5">
        <ShieldCheck className="w-6 h-6 text-emerald-700 flex-shrink-0 mt-0.5" />
        <div>
          <h2 className="text-sm font-bold text-emerald-950">Transparent & Personalized Career Guidance</h2>
          <p className="text-xs text-emerald-800 leading-relaxed mt-0.5">
            Every match score and skill recommendation is calculated deterministically from your actual academic background, practical skills, and chosen work setup. We clearly show you why you match and which skills will unlock higher pay.
          </p>
        </div>
      </section>

      {/* Featured Nigerian Opportunities Preview */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-display">
              Top Opportunities Matching Your Profile
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Live roles with verified hiring criteria for Nigerian candidates.
            </p>
          </div>
          <button
            onClick={() => navigateTo('/jobs')}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 cursor-pointer"
          >
            <span>View All Jobs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {featuredOpportunities.map((job) => {
            const match = calculateJobMatch(job, user);
            return (
              <div
                key={job.id}
                onClick={() => navigateTo('/jobs', job.id)}
                className="bento-card p-5 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                      {job.company}
                    </span>
                    <MatchMeter score={match.overallScore} size="sm" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base mb-1 line-clamp-1">
                    {job.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3">
                    {job.isRemote ? 'Remote (Nigeria)' : job.location} • {job.workPreference}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-700">
                    {job.salary.min ? `₦${(job.salary.min / 1000).toFixed(0)}k/mo` : 'Competitive'}
                  </span>
                  <span className="text-slate-400 font-medium">Click to inspect</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works - 5 Steps Bento Container */}
      <section className="bento-card p-6 sm:p-10 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Simple 5-Step Process</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
            How Career AI Nigeria Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            A clear, actionable roadmap from discovery to application.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((item) => (
            <div
              key={item.step}
              className="bg-slate-50/90 rounded-2xl p-4 border border-slate-200/80 relative flex flex-col justify-between hover:border-emerald-300 transition-colors"
            >
              <div>
                <div className="w-8 h-8 rounded-xl bg-emerald-700 text-white font-extrabold text-sm flex items-center justify-center mb-3 shadow-xs">
                  {item.step}
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1.5">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <button
            onClick={() => navigateTo('/assessment')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-emerald-700 text-white hover:bg-emerald-800 shadow-sm transition-all active:scale-98 cursor-pointer"
          >
            <span>Take Your Free Career Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="space-y-6">
        <div className="max-w-xl space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Platform Capabilities</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
            Everything you need to navigate your Nigerian career
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bento-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base mb-1.5">{feat.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
