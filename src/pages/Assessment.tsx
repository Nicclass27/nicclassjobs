import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  BookOpen,
  Briefcase,
  Layers,
  MapPin,
  TrendingUp,
  Loader2,
  Check,
  Target,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  ASSESSMENT_STEPS,
  CAREER_GOALS,
} from '../data/assessmentQuestions';
import {
  EDUCATION_LEVELS,
  FIELDS_OF_STUDY,
  EXPERIENCE_LEVELS,
  NIGERIAN_STATES,
  POPULAR_SKILLS,
  CAREER_CATEGORIES,
} from '../data/skills';
import { AssessmentData, WorkPreference } from '../types';
import { profileService } from '../services/profile/profileService';
import { MatchMeter } from '../components/ui/MatchMeter';

export const Assessment: React.FC = () => {
  const { user, updateUser, navigateTo, setLatestAssessmentResult, latestAssessmentResult } = useApp();

  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStage, setGenerationStage] = useState('Analyzing academic & skill inputs...');
  const [showResult, setShowResult] = useState(false);

  // Form State
  const [assessmentData, setAssessmentData] = useState<AssessmentData>({
    educationLevel: user.education.degree || "Bachelor's Degree (B.Sc / B.A / B.Tech)",
    fieldOfStudy: user.education.field || 'Mass Communication / Journalism',
    graduationStatus: user.education.status || 'Graduated',
    skills: user.skills || ['Writing', 'Copywriting', 'Canva', 'Social Media', 'Content Creation'],
    experienceLevel: 'Freelance / Project-based work',
    careerInterests: user.careerInterests || ['Content Writing', 'Digital Marketing', 'Social Media'],
    workPreference: (user.workPreference as WorkPreference) || 'Remote',
    locationState: user.state || 'Lagos',
    careerGoal: 'Land my first full-time entry level job',
  });

  const [customSkillInput, setCustomSkillInput] = useState('');

  const totalSteps = ASSESSMENT_STEPS.length;
  const currentStepConfig = ASSESSMENT_STEPS[currentStep - 1];

  const handleToggleSkill = (skill: string) => {
    setAssessmentData((prev) => {
      const exists = prev.skills.includes(skill);
      if (exists) {
        return { ...prev, skills: prev.skills.filter((s) => s !== skill) };
      } else {
        return { ...prev, skills: [...prev.skills, skill] };
      }
    });
  };

  const handleAddCustomSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customSkillInput.trim()) return;
    if (!assessmentData.skills.includes(customSkillInput.trim())) {
      setAssessmentData((prev) => ({
        ...prev,
        skills: [...prev.skills, customSkillInput.trim()],
      }));
    }
    setCustomSkillInput('');
  };

  const handleToggleInterest = (interest: string) => {
    setAssessmentData((prev) => {
      const exists = prev.careerInterests.includes(interest);
      if (exists) {
        return { ...prev, careerInterests: prev.careerInterests.filter((i) => i !== interest) };
      } else {
        return { ...prev, careerInterests: [...prev.careerInterests, interest] };
      }
    });
  };

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleFinalSubmission();
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFinalSubmission = async () => {
    setIsGenerating(true);
    setGenerationStage('Cross-referencing Nigerian labor market data...');

    setTimeout(() => {
      setGenerationStage('Calculating deterministic match scores...');
    }, 450);

    setTimeout(() => {
      setGenerationStage('Synthesizing your personalized Career Profile...');
    }, 850);

    const { updatedProfile, careerProfile } = await profileService.submitAssessment(assessmentData, user);
    
    updateUser(updatedProfile);
    setLatestAssessmentResult(careerProfile);
    setIsGenerating(false);
    setShowResult(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Loading Overlay during simulation
  if (isGenerating) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-4">
          <Loader2 className="w-8 h-8 text-emerald-700 animate-spin" />
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">
          Building your career profile...
        </h3>
        <p className="text-sm text-slate-500 font-medium max-w-md animate-pulse">
          {generationStage}
        </p>
      </div>
    );
  }

  // Result Screen
  if (showResult && latestAssessmentResult) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header Banner */}
        <div className="bento-card-dark p-6 sm:p-8 border border-emerald-800/50 shadow-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold mb-3 border border-emerald-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Career Profile Generated</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2 font-display">
            Your Personalized Career Readiness
          </h2>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-emerald-900/60">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-xl font-display">
                {latestAssessmentResult.readinessScore}
              </div>
              <div>
                <p className="text-xs text-emerald-300/80 font-medium uppercase tracking-wider">Career Readiness Score</p>
                <p className="text-sm font-bold text-white">68 / 100 — High Potential</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => navigateTo('/jobs')}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition-all cursor-pointer"
              >
                View My Opportunities
              </button>
              <button
                onClick={() => navigateTo('/dashboard')}
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer"
              >
                Open Dashboard
              </button>
            </div>
          </div>
        </div>

        {/* Profile AI Summary */}
        <div className="bento-card p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-700" />
              <span>Career Assessment Synthesis</span>
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
              {latestAssessmentResult.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {/* Strengths */}
            <div className="bg-emerald-50/60 rounded-xl p-4 border border-emerald-200/60">
              <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Your Core Strengths</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {latestAssessmentResult.strengths.map((str: string) => (
                  <span key={str} className="px-2.5 py-1 rounded-md text-xs font-bold bg-white text-emerald-800 border border-emerald-200 shadow-2xs">
                    {str}
                  </span>
                ))}
              </div>
            </div>

            {/* Recommended Roles */}
            <div className="bg-teal-50/60 rounded-xl p-4 border border-teal-200/60">
              <h4 className="text-xs font-bold text-teal-950 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-teal-600" />
                <span>Recommended Roles for You</span>
              </h4>
              <ul className="space-y-1 text-xs font-semibold text-teal-900">
                {latestAssessmentResult.recommendedRoles.map((role: string) => (
                  <li key={role} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Skills to Develop */}
          <div className="bg-amber-50/60 rounded-xl p-4 border border-amber-200/60">
            <h4 className="text-xs font-bold text-amber-950 uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-amber-600" />
              <span>Key Skills to Develop for Higher Pay</span>
            </h4>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {latestAssessmentResult.skillsToDevelop.map((sk: string) => (
                <span key={sk} className="px-2.5 py-1 rounded-md text-xs font-bold bg-white text-amber-900 border border-amber-200 shadow-2xs">
                  + {sk}
                </span>
              ))}
            </div>
            <p className="text-xs text-amber-800">
              Building these skills will increase your hiring match score across West African tech startups.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                setShowResult(false);
                setCurrentStep(1);
              }}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retake Assessment</span>
            </button>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={() => navigateTo('/learning')}
                className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer text-center"
              >
                Browse Free Courses
              </button>
              <button
                onClick={() => navigateTo('/jobs')}
                className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 transition-colors shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>View Job Matches</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Interactive Question Wizard (7 Steps)
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress Header */}
      <div className="bento-card p-4 sm:p-5">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
          <span>CAREER ASSESSMENT</span>
          <span className="text-emerald-700">Step {currentStep} of {totalSteps}</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div
            className="bg-emerald-600 h-full transition-all duration-300 rounded-full"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>

        <div className="mt-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
            {currentStepConfig.title}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {currentStepConfig.subtitle}
          </p>
        </div>
      </div>

      {/* Step Content Card */}
      <div className="bento-card p-5 sm:p-6 min-h-[340px] flex flex-col justify-between">
        {/* Step 1: Education */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                Highest Qualification Level
              </label>
              <select
                value={assessmentData.educationLevel}
                onChange={(e) => setAssessmentData({ ...assessmentData, educationLevel: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-hidden focus:border-emerald-600"
              >
                {EDUCATION_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                Field of Study / Discipline
              </label>
              <select
                value={assessmentData.fieldOfStudy}
                onChange={(e) => setAssessmentData({ ...assessmentData, fieldOfStudy: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-hidden focus:border-emerald-600"
              >
                {FIELDS_OF_STUDY.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                Current Graduation Status
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['Graduated', 'Final Year', 'Undergraduate', 'Postgraduate'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setAssessmentData({ ...assessmentData, graduationStatus: st })}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      assessmentData.graduationStatus === st
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-1 ring-emerald-500'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Skills (Multi-select) */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 uppercase">
                Selected: {assessmentData.skills.length} skills
              </span>
              <span className="text-[11px] text-slate-400">Click to select or unselect</span>
            </div>

            <div className="flex flex-wrap gap-2 max-h-56 overflow-y-auto p-1">
              {POPULAR_SKILLS.map((skill) => {
                const isSelected = assessmentData.skills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleToggleSkill(skill)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-700 border-emerald-700 text-white shadow-2xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                    <span>{skill}</span>
                  </button>
                );
              })}
            </div>

            {/* Custom Skill Input */}
            <form onSubmit={handleAddCustomSkill} className="flex gap-2 pt-2">
              <input
                type="text"
                placeholder="Type other skill (e.g. CapCut, WhatsApp Marketing) and click Add"
                value={customSkillInput}
                onChange={(e) => setCustomSkillInput(e.target.value)}
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:border-emerald-600"
              />
              <button
                type="submit"
                className="px-3 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 cursor-pointer"
              >
                Add
              </button>
            </form>
          </div>
        )}

        {/* Step 3: Experience */}
        {currentStep === 3 && (
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Select your hands-on experience bracket
            </label>
            <div className="space-y-2">
              {EXPERIENCE_LEVELS.map((exp) => (
                <button
                  key={exp}
                  type="button"
                  onClick={() => setAssessmentData({ ...assessmentData, experienceLevel: exp })}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                    assessmentData.experienceLevel === exp
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-1 ring-emerald-500'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{exp}</span>
                  {assessmentData.experienceLevel === exp && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Interests */}
        {currentStep === 4 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-700 uppercase">
                Select your top career interests
              </label>
              <span className="text-[11px] text-slate-400">Multiple selection enabled</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CAREER_CATEGORIES.map((cat) => {
                const isSelected = assessmentData.careerInterests.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleToggleInterest(cat)}
                    className={`p-3 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-1 ring-emerald-500'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{cat}</span>
                    {isSelected && <Check className="w-4 h-4 text-emerald-600" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 5: Work Preference */}
        {currentStep === 5 && (
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700 uppercase">
              Choose your ideal work arrangement
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'Remote', title: '100% Remote', desc: 'Work from home or co-working space anywhere in Nigeria.' },
                { id: 'Hybrid', title: 'Hybrid Setup', desc: 'Mix of in-office days and remote work.' },
                { id: 'On-site', title: 'On-site Office', desc: 'Full-time at company premises in your city.' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAssessmentData({ ...assessmentData, workPreference: item.id as WorkPreference })}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    assessmentData.workPreference === item.id
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-1 ring-emerald-500'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div>
                    <p className="font-bold text-sm text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-500 mt-1 leading-snug">{item.desc}</p>
                  </div>
                  {assessmentData.workPreference === item.id && (
                    <span className="mt-3 text-xs font-bold text-emerald-700 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Selected
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 6: Location */}
        {currentStep === 6 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                Current State in Nigeria
              </label>
              <select
                value={assessmentData.locationState}
                onChange={(e) => setAssessmentData({ ...assessmentData, locationState: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-hidden focus:border-emerald-600"
              >
                {NIGERIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
              <p className="text-xs text-slate-500 mt-2">
                We use this to rank opportunities with convenient commuting distance or priority remote hiring in your region.
              </p>
            </div>
          </div>
        )}

        {/* Step 7: Goal */}
        {currentStep === 7 && (
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700 uppercase">
              What is your primary milestone right now?
            </label>
            <div className="space-y-2">
              {CAREER_GOALS.map((goal) => (
                <button
                  key={goal}
                  type="button"
                  onClick={() => setAssessmentData({ ...assessmentData, careerGoal: goal })}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                    assessmentData.careerGoal === goal
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-1 ring-emerald-500'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{goal}</span>
                  {assessmentData.careerGoal === goal && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-4">
          <button
            type="button"
            onClick={handlePrevStep}
            disabled={currentStep === 1}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            id="btn-assessment-next-step"
            onClick={handleNextStep}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-700 text-white hover:bg-emerald-800 shadow-xs transition-all active:scale-98 cursor-pointer"
          >
            <span>{currentStep === totalSteps ? 'Generate My Career Profile' : 'Next Step'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
