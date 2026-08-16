import React, { useState } from 'react';
import {
  User,
  MapPin,
  GraduationCap,
  Briefcase,
  Sparkles,
  Edit3,
  Check,
  Plus,
  X,
  ShieldCheck,
  Save,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NIGERIAN_STATES, POPULAR_SKILLS, CAREER_CATEGORIES } from '../data/skills';
import { WorkPreference } from '../types';

export const Profile: React.FC = () => {
  const { user, updateUser, navigateTo } = useApp();
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: user.name,
    location: user.location,
    state: user.state,
    degree: user.education.degree,
    field: user.education.field,
    institution: user.education.institution,
    targetRole: user.targetRole,
    bio: user.bio,
    experienceSummary: user.experienceSummary,
    workPreference: user.workPreference,
    skills: [...user.skills],
    careerInterests: [...user.careerInterests],
  });

  const [newSkillInput, setNewSkillInput] = useState('');

  const calculateCompleteness = () => {
    let score = 30; // base profile
    if (user.skills.length >= 5) score += 20;
    if (user.education.degree) score += 15;
    if (user.experienceSummary) score += 15;
    if (user.careerInterests.length >= 2) score += 10;
    if (user.hasCompletedAssessment) score += 10;
    return Math.min(100, score);
  };

  const completeness = calculateCompleteness();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      name: formData.name,
      location: `${formData.state}, Nigeria`,
      state: formData.state,
      targetRole: formData.targetRole,
      bio: formData.bio,
      experienceSummary: formData.experienceSummary,
      workPreference: formData.workPreference as WorkPreference,
      skills: formData.skills,
      careerInterests: formData.careerInterests,
      education: {
        ...user.education,
        degree: formData.degree,
        field: formData.field,
        institution: formData.institution,
      },
    });
    setIsEditing(false);
  };

  const handleAddSkill = (skill: string) => {
    if (!formData.skills.includes(skill)) {
      setFormData({ ...formData, skills: [...formData.skills, skill] });
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setFormData({ ...formData, skills: formData.skills.filter((s) => s !== skill) });
  };

  const handleAddCustomSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillInput.trim()) return;
    handleAddSkill(newSkillInput.trim());
    setNewSkillInput('');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Profile Header Banner */}
      <div className="bento-card p-6 sm:p-8 relative">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-700 text-white font-extrabold text-2xl flex items-center justify-center shadow-md ring-4 ring-emerald-50 font-display">
              {user.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-display">{user.name}</h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                  <ShieldCheck className="w-3 h-3" />
                  Verified
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-emerald-800 mt-0.5">{user.targetRole}</p>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{user.location} • Preference: <strong>{user.workPreference}</strong></span>
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
          </button>
        </div>

        {/* Profile Completeness Bar */}
        <div className="mt-6 pt-5 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
            <span>Profile Completeness</span>
            <span className="text-emerald-700">{completeness}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-600 h-full rounded-full transition-all duration-300"
              style={{ width: `${completeness}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            Complete profiles receive 3x more accurate deterministic match suggestions.
          </p>
        </div>
      </div>

      {/* Main Profile Form or Details */}
      {isEditing ? (
        <form onSubmit={handleSave} className="bento-card p-6 space-y-5">
          <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2 font-display">Edit Your Profile</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Target Role</label>
              <input
                type="text"
                value={formData.targetRole}
                onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">State / Location</label>
              <select
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:border-emerald-600"
              >
                {NIGERIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Work Preference</label>
              <select
                value={formData.workPreference}
                onChange={(e) => setFormData({ ...formData, workPreference: e.target.value as WorkPreference })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:border-emerald-600"
              >
                <option value="Remote">100% Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Professional Bio</label>
            <textarea
              rows={3}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:border-emerald-600"
            />
          </div>

          {/* Manage Skills */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Your Skills</label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {formData.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200"
                >
                  <span>{skill}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add another skill..."
                value={newSkillInput}
                onChange={(e) => setNewSkillInput(e.target.value)}
                className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900"
              />
              <button
                type="button"
                onClick={handleAddCustomSkill}
                className="px-3 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                Add Skill
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      ) : (
        /* Read-only Profile Cards */
        <div className="space-y-4">
          {/* Bio Card */}
          <div className="bento-card p-5">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">About & Summary</h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{user.bio}</p>
          </div>

          {/* Education & Experience */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bento-card p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <GraduationCap className="w-4 h-4 text-emerald-700" />
                <span>Education Background</span>
              </div>
              <p className="text-sm font-bold text-slate-900">{user.education.degree}</p>
              <p className="text-xs text-slate-600">{user.education.institution} • Class of {user.education.graduationYear}</p>
              <span className="inline-block px-2 py-0.5 bg-emerald-50 text-emerald-800 text-[10px] font-bold rounded">
                Status: {user.education.status}
              </span>
            </div>

            <div className="bento-card p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <Briefcase className="w-4 h-4 text-teal-700" />
                <span>Experience Summary</span>
              </div>
              <p className="text-sm font-bold text-slate-900">{user.experienceYears}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{user.experienceSummary}</p>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="bento-card p-5 space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Verified Skills & Tools</h3>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
