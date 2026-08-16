import React from 'react';
import { Compass, Sparkles, User, Briefcase, BookOpen, MessageSquareText, Layers, Bookmark, Settings as SettingsIcon } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Navbar: React.FC = () => {
  const { currentRoute, navigateTo, user, savedJobIds } = useApp();

  const navLinks = [
    { label: 'Overview', route: '/dashboard', icon: Sparkles },
    { label: 'Opportunities', route: '/jobs', icon: Briefcase },
    { label: 'Learning Hub', route: '/learning', icon: BookOpen },
    { label: 'Applications', route: '/applications', icon: Bookmark, badge: savedJobIds.length },
    { label: 'AI Coach', route: '/coach', icon: MessageSquareText },
    { label: 'Roadmap', route: '/roadmap', icon: Layers },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo('/')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-700 via-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-sm ring-2 ring-emerald-600/20">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 font-display">
                  Career<span className="text-emerald-700">AI</span>
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300/60">
                  NG 🇳🇬
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block font-medium">Discover. Match. Upskill.</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = currentRoute === item.route || (item.route === '/jobs' && currentRoute.startsWith('/jobs'));
              return (
                <button
                  key={item.route}
                  id={`nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => navigateTo(item.route)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-800 shadow-xs border border-emerald-200/80'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-700' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Assessment CTA & Profile Badge */}
          <div className="flex items-center gap-2.5">
            <button
              id="nav-btn-assessment"
              onClick={() => navigateTo('/assessment')}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Retake Assessment</span>
            </button>

            {/* Profile Avatar button */}
            <div
              id="nav-user-profile-badge"
              onClick={() => navigateTo('/profile')}
              className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full bg-slate-100/90 hover:bg-slate-200/90 border border-slate-200 cursor-pointer transition-all active:scale-95"
              title="View your profile"
            >
              <div className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center text-xs font-bold ring-1 ring-white">
                {user.name.charAt(0)}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-slate-800 leading-none">{user.name.split(' ')[0]}</p>
                <p className="text-[10px] text-emerald-700 font-semibold leading-tight">Score: {user.readinessScore}/100</p>
              </div>
            </div>

            <button
              id="nav-btn-settings"
              onClick={() => navigateTo('/settings')}
              className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              title="Settings"
            >
              <SettingsIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
