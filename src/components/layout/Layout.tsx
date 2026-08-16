import React from 'react';
import { Navbar } from './Navbar';
import { BottomNav } from './BottomNav';
import { Toast } from '../ui/Toast';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70 bento-pattern-bg text-slate-900 font-sans">
      <Navbar />
      <Toast />
      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-7 pb-24 md:pb-12">
        {children}
      </main>
      <BottomNav />
    </div>
  );
};
