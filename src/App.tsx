import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Assessment } from './pages/Assessment';
import { Dashboard } from './pages/Dashboard';
import { Jobs } from './pages/Jobs';
import { Learning } from './pages/Learning';
import { Applications } from './pages/Applications';
import { CareerCoach } from './pages/CareerCoach';
import { Roadmap } from './pages/Roadmap';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';

const AppContent: React.FC = () => {
  const { currentRoute } = useApp();

  const renderRoute = () => {
    switch (currentRoute) {
      case '/':
        return <Home />;
      case '/assessment':
        return <Assessment />;
      case '/dashboard':
        return <Dashboard />;
      case '/jobs':
        return <Jobs />;
      case '/learning':
        return <Learning />;
      case '/applications':
        return <Applications />;
      case '/coach':
        return <CareerCoach />;
      case '/roadmap':
        return <Roadmap />;
      case '/profile':
        return <Profile />;
      case '/settings':
        return <Settings />;
      default:
        if (currentRoute.startsWith('/jobs')) {
          return <Jobs />;
        }
        return <Home />;
    }
  };

  return <Layout>{renderRoute()}</Layout>;
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
