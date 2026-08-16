import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  Bell,
  Briefcase,
  MapPin,
  Shield,
  RotateCcw,
  LogOut,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NIGERIAN_STATES } from '../data/skills';
import { WorkPreference } from '../types';

export const Settings: React.FC = () => {
  const { user, updateUser, resetDemoData, showToast } = useApp();

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [learningNudges, setLearningNudges] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [dataSharing, setDataSharing] = useState(false);

  const handleSavePreferences = () => {
    showToast('Preferences updated successfully!');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="bento-card p-5 sm:p-7">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
            <SettingsIcon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 font-display">Application Settings</h1>
            <p className="text-xs text-slate-500">Manage notification channels, job search preferences, and demo state.</p>
          </div>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="bento-card p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wide border-b border-slate-100 pb-2">
          <Bell className="w-4 h-4 text-emerald-700" />
          <span>Notification & Alert Preferences</span>
        </div>

        <div className="space-y-3 text-xs sm:text-sm">
          <label className="flex items-center justify-between p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
            <div>
              <p className="font-bold text-slate-900">Job Opportunity Match Alerts</p>
              <p className="text-xs text-slate-500">Notify when new roles with 85%+ match score are verified</p>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500 cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
            <div>
              <p className="font-bold text-slate-900">Skill Gap Learning Nudges</p>
              <p className="text-xs text-slate-500">Weekly recommendations for closing high-ROI skill gaps</p>
            </div>
            <input
              type="checkbox"
              checked={learningNudges}
              onChange={(e) => setLearningNudges(e.target.checked)}
              className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500 cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
            <div>
              <p className="font-bold text-slate-900">Weekly Nigerian Tech Market Digest</p>
              <p className="text-xs text-slate-500">Curated hiring trends across Lagos, Abuja, and remote ecosystems</p>
            </div>
            <input
              type="checkbox"
              checked={weeklyDigest}
              onChange={(e) => setWeeklyDigest(e.target.checked)}
              className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500 cursor-pointer"
            />
          </label>
        </div>
      </div>

      {/* Work Preferences Section */}
      <div className="bento-card p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wide border-b border-slate-100 pb-2">
          <Briefcase className="w-4 h-4 text-teal-700" />
          <span>Work Setup & Location</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">Target Location</label>
            <select
              value={user.state}
              onChange={(e) => updateUser({ state: e.target.value, location: `${e.target.value}, Nigeria` })}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium"
            >
              {NIGERIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">Work Arrangement</label>
            <select
              value={user.workPreference}
              onChange={(e) => updateUser({ workPreference: e.target.value as WorkPreference })}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium"
            >
              <option value="Remote">100% Remote</option>
              <option value="Hybrid">Hybrid Setup</option>
              <option value="On-site">On-site Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Privacy & Prototype Reset Actions */}
      <div className="bento-card p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wide border-b border-slate-100 pb-2">
          <Shield className="w-4 h-4 text-slate-700" />
          <span>Demo Data & Environment</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
          <div>
            <p className="text-sm font-bold text-slate-900">Restore Phase 1 Mock Data</p>
            <p className="text-xs text-slate-500">Reset demo user (Amaka Johnson), applications, and roadmap to baseline.</p>
          </div>

          <button
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo State</span>
          </button>
        </div>
      </div>
    </div>
  );
};
