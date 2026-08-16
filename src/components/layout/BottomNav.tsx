import React from 'react';
import { Home, Briefcase, BookOpen, MessageSquareText, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const BottomNav: React.FC = () => {
  const { currentRoute, navigateTo } = useApp();

  const tabs = [
    { label: 'Home', route: currentRoute === '/' ? '/' : '/dashboard', icon: Home },
    { label: 'Jobs', route: '/jobs', icon: Briefcase },
    { label: 'Learn', route: '/learning', icon: BookOpen },
    { label: 'Coach', route: '/coach', icon: MessageSquareText },
    { label: 'Profile', route: '/profile', icon: User },
  ];

  return (
    <nav aria-label="Mobile Navigation" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 shadow-[0_-4px_16px_rgba(0,0,0,0.04)] pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around h-16 max-w-md mx-auto px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            tab.label === 'Home'
              ? currentRoute === '/' || currentRoute === '/dashboard'
              : tab.label === 'Jobs'
              ? currentRoute.startsWith('/jobs')
              : currentRoute === tab.route;

          return (
            <button
              key={tab.label}
              id={`mobile-tab-${tab.label.toLowerCase()}`}
              onClick={() => navigateTo(tab.route)}
              className={`flex flex-col items-center justify-center w-16 h-12 rounded-xl transition-all ${
                isActive ? 'text-emerald-700 font-bold' : 'text-slate-500 font-medium hover:text-slate-800'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110 text-emerald-700' : 'text-slate-500'}`} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-emerald-600 rounded-full" />
                )}
              </div>
              <span className={`text-[11px] mt-1 tracking-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
