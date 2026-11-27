import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Target,
  AlertTriangle,
  Layers,
  Printer,
  BookOpen,
  Users,
  ShieldCheck,
  Check,
  FileText,
  Trophy,
  Briefcase,
  ExternalLink,
  Flame,
} from 'lucide-react';
import { apiClient } from '@/services/api';
import { SkillNodeItem, CareerTrackItem, ActionPlanData, UserProfile, PlayerStats } from '@/types';
import { soundFx } from '@/lib/soundFx';

interface SkillsViewProps {
  user?: UserProfile | null;
  stats?: PlayerStats | null;
  onRefreshUser?: () => void;
}

const DEPARTMENTS = [
  { id: 'dept_swe', code: 'SWE', name: 'Software Engineering', icon: '💻', color: '#10B981' },
  { id: 'dept_cse', code: 'CSE', name: 'Computer Science & Eng', icon: '⚙️', color: '#3B82F6' },
  { id: 'dept_bba', code: 'BBA', name: 'Business Administration', icon: '📈', color: '#F59E0B' },
  { id: 'dept_eee', code: 'EEE', name: 'Electrical & Electronic Eng', icon: '⚡', color: '#06B6D4' },
  { id: 'dept_nfe', code: 'NFE', name: 'Nutrition & Food Eng', icon: '🥗', color: '#84CC16' },
  { id: 'dept_law', code: 'LAW', name: 'Department of Law', icon: '⚖️', color: '#EF4444' },
  { id: 'dept_pharm', code: 'PHARM', name: 'Department of Pharmacy', icon: '💊', color: '#14B8A6' },
];

export const SkillsView: React.FC<SkillsViewProps> = ({ user, stats, onRefreshUser }) => {
  // Navigation Tabs: Skill Tree (L5) | Career Crossroads (L6) | 4-Year Action Plan & Finale (L7)
  const [activeTab, setActiveTab] = useState<'tree' | 'career' | 'action_plan'>('tree');

  // Selected department and year filter
  const [selectedDeptId, setSelectedDeptId] = useState<string>(() => user?.selectedDepartmentId || 'dept_swe');
  const [selectedYear, setSelectedYear] = useState<number>(1);

  // Skill Tree State
  const [skills, setSkills] = useState<SkillNodeItem[]>([]);
  const [loadingSkills, setLoadingSkills] = useState<boolean>(true);
  const [activeMicroCheckSkill, setActiveMicroCheckSkill] = useState<SkillNodeItem | null>(null);
  const [selectedMicroOption, setSelectedMicroOption] = useState<number | null>(null);
  const [isMicroCheckSubmitted, setIsMicroCheckSubmitted] = useState<boolean>(false);
  const [microCheckFeedback, setMicroCheckFeedback] = useState<string | null>(null);

  // Career Tracks State (Level 6)
  const [careerTracks, setCareerTracks] = useState<CareerTrackItem[]>([]);
  const [selectedTrack, setSelectedTrack] = useState<CareerTrackItem | null>(null);
  const [activeBossTrack, setActiveBossTrack] = useState<CareerTrackItem | null>(null);
  const [selectedBossOptionId, setSelectedBossOptionId] = useState<string | null>(null);
  const [bossFeedback, setBossFeedback] = useState<{ isOptimal: boolean; textEn: string; textBn: string } | null>(null);
  const [loadingCareers, setLoadingCareers] = useState<boolean>(false);

  // Action Plan State (Level 7)
  const [actionPlan, setActionPlan] = useState<ActionPlanData | null>(null);
  const [loadingPlan, setLoadingPlan] = useState<boolean>(false);

  // Toast / Alert banner
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Fetch Skills when department or year changes
  useEffect(() => {
    fetchSkills();
  }, [selectedDeptId, selectedYear]);

  // Fetch Career Tracks when tab is career or action_plan
  useEffect(() => {
    if (activeTab === 'career' || activeTab === 'action_plan') {
      fetchCareers();
    }
    if (activeTab === 'action_plan') {
      fetchActionPlan();
    }
  }, [activeTab, selectedDeptId]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const fetchSkills = async () => {
    setLoadingSkills(true);
    try {
      const data = await apiClient.getSkills(selectedDeptId, selectedYear);
      setSkills(data.skills || []);
    } catch (err) {
      console.error('Failed to load skills:', err);
    } finally {
      setLoadingSkills(false);
    }
  };

  const fetchCareers = async () => {
    setLoadingCareers(true);
    try {
      const data = await apiClient.getCareerTracks(selectedDeptId);
      setCareerTracks(data.tracks || []);
      if (data.tracks && data.tracks.length > 0 && !selectedTrack) {
        setSelectedTrack(data.tracks[0]);
      }
    } catch (err) {
      console.error('Failed to load career tracks:', err);
    } finally {
      setLoadingCareers(false);
    }
  };

  const fetchActionPlan = async () => {
    setLoadingPlan(true);
    try {
      const data = await apiClient.getMyActionPlan();
      setActionPlan(data.actionPlan || null);
    } catch (err) {
      console.error('Failed to load action plan:', err);
    } finally {
      setLoadingPlan(false);
    }
  };

  // Micro-Check Handler (Timer-Free, Instant Quest Lime Feedback)
  const handleAnswerMicroCheck = async (optionIdx: number) => {
    if (!activeMicroCheckSkill) return;
    setSelectedMicroOption(optionIdx);
    setIsMicroCheckSubmitted(true);

    const isCorrect = optionIdx === activeMicroCheckSkill.microCheck.correctIndex;
    if (isCorrect) {
      soundFx.playCelebrate();
      try {
        const res = await apiClient.completeSkillNode(activeMicroCheckSkill.id);
        setMicroCheckFeedback('Correct! +50 XP Awarded & Skill Mastered.');
        showToast(`🎉 Mastered: ${activeMicroCheckSkill.titleEn} (+${res.earnedXp || 50} XP)`);

        // Update local status
        setSkills((prev) =>
          prev.map((s) => (s.id === activeMicroCheckSkill.id ? { ...s, status: 'completed' } : s))
        );

        if (onRefreshUser) onRefreshUser();
      } catch (err: any) {
        setMicroCheckFeedback(err.message || 'Error recording skill completion');
      }
    } else {
      soundFx.playNodeClick();
      setMicroCheckFeedback('Not quite! Study the highlighted correct answer and explanation below.');
    }
  };

  // Career Boss Dilemma Handler
  const handleSolveBossScenario = async (option: CareerTrackItem['bossScenario']['options'][0]) => {
    if (!activeBossTrack) return;
    setSelectedBossOptionId(option.id);
    setBossFeedback({
      isOptimal: option.isOptimal,
      textEn: option.feedbackEn,
      textBn: option.feedbackBn,
    });

    if (option.isOptimal) {
      soundFx.playCelebrate();
      try {
        const res = await apiClient.selectCareerTrack(activeBossTrack._id || activeBossTrack.id || '');
        showToast(`🏆 Career Track Adopted: ${activeBossTrack.title}! +${res.earnedXp || 200} XP Awarded.`);
        if (onRefreshUser) onRefreshUser();
      } catch (err: any) {
        console.error('Error selecting career track:', err);
      }
    } else {
      soundFx.playNodeClick();
    }
  };

  const activeDept = DEPARTMENTS.find((d) => d.id === selectedDeptId) || DEPARTMENTS[0];

  // Senior Warnings based on Department and Year
  const getSeniorWarningForYear = (deptId: string, year: number) => {
    const warnings: Record<string, Record<number, { en: string; bn: string }>> = {
      dept_swe: {
        1: { en: 'Do NOT skip Git/GitHub or Linux CLI from Year 1; storing code on cloud prevents lost project submissions.', bn: '১ম বর্ষ থেকেই গিট ও গিটহাব ব্যবহার করুন; কোড ক্লাউডে রাখলে ফাইনাল সাবমিশনে সমস্যা হয় না।' },
        2: { en: 'Failing to master Data Structures & OOP will severely hurt your 3rd year Capstone and interview screening.', bn: 'ডাটা স্ট্রাকচার ও ওওপি আয়ত্ত না করলে ৩য় বর্ষের ক্যাপস্টোন প্রজেক্টে বড় বিপদে পড়বেন।' },
        3: { en: 'Start your Capstone Project problem statement early; do not leave architectural decisions for Year 4.', bn: 'ক্যাপস্টোন প্রজেক্টের আইডিয়া ও আর্কিটেকচার ৩য় বর্ষেই চূড়ান্ত করে ফেলুন।' },
        4: { en: 'Do not submit generic tutorial clones in your CV; build at least one deployed, production-ready product with tests.', bn: 'সিভিতে টিউটোরিয়াল কপি-পেস্ট প্রজেক্ট দেবেন না; অন্তত একটি লাইভ ডিপ্লয়েড প্রজেক্ট রাখুন।' },
      },
      dept_cse: {
        1: { en: 'Failing discrete math or competitive programming basics makes algorithms later much harder.', bn: 'ডিসক্রিট ম্যাথ ও প্রোগ্রামিংয়ের ভিত্তি শক্ত না হলে পরের সেমিস্টারগুলোতে বেগ পেতে হবে।' },
        2: { en: 'Balance your coding contests with academic exams; don’t sacrifice CGPA waiver requirements.', bn: 'কন্টেস্টের পাশাপাশি সেমিস্টার পরীক্ষায় নজর রাখুন যাতে ওয়েভার বজায় থাকে।' },
        3: { en: 'Form your research group early in Year 3 if aiming for a peer-reviewed publication before convocation.', bn: 'কনভোকেশনের আগে রিসার্চ পেপার প্রকাশ করতে ৩য় বর্ষ থেকেই গবেষণা গ্রুপ গঠন করুন।' },
        4: { en: 'Mock system design interviews and LeetCode medium questions are essential before graduation job fairs.', bn: 'গ্র্যাজুয়েশনের আগে সিস্টেম ডিজাইন ও ইন্টারভিউ মক টেস্ট অত্যন্ত জরুরি।' },
      },
      dept_bba: {
        1: { en: 'Ignoring MS Excel and financial math will hinder your performance in core marketing and finance courses.', bn: '১ম বর্ষে এক্সেল ও ব্যবসায়িক গণিত অবহেলা করলে ফিন্যান্স কোর্সে সমস্যা হবে।' },
        2: { en: 'Participate in at least 1 intra-university business case competition; real corporate pitch experience matters.', bn: 'অন্তত একটি বিজনেস কেস প্রতিযোগিতায় অংশ নিন; বাস্তব অভিজ্ঞতা ইন্টারভিউতে সাহায্য করবে।' },
        3: { en: 'Select your major (Finance/Marketing/HRM/SCM) carefully based on verified industry hiring trends.', bn: 'ইন্ডাস্ট্রির চাহিদার সাথে সামঞ্জস্য রেখে আপনার মেজর নির্বাচন করুন।' },
        4: { en: 'Do not delay your internship placement paperwork; coordinate with CDC (Career Development Center) early.', bn: 'সিডিসির সাথে আগেই যোগাযোগ করে ইন্টার্নশিপ অনুমোদন করিয়ে নিন।' },
      },
      dept_eee: {
        1: { en: 'Strict lab instrument and multimeter safety is non-negotiable; never short circuit DC benches.', bn: 'ল্যাবে বিদ্যুৎ নিরাপত্তা মেনে চলুন; ভুল কানেকশনে মূল্যবান যন্ত্র নষ্ট হতে পারে।' },
        2: { en: 'Learn PCB layout software (Proteus/Eagle) early; breadboard circuits are rejected for final deliverables.', bn: 'পিসিবি ডিজাইন সফটওয়্যার আয়ত্ত করুন; ফাইনাল প্রজেক্টে পিসিবি বোর্ড আবশ্যক।' },
        3: { en: 'Power Systems and Control Engineering require deep calculus foundations; attend all tutorial sessions.', bn: 'পাওয়ার ও কন্ট্রোল সিস্টেমের ম্যাথমেটিক্যাল ক্যালকুলেশনে নিয়মিত ক্লাসে উপস্থিত থাকুন।' },
        4: { en: 'Verify that all hardware components for your Capstone are sourced in advance to avoid supplier shipping delays.', bn: 'হার্ডওয়্যার ক্যাপস্টোনের জন্য পার্টস আগেই সংগ্রহ করে রাখুন।' },
      },
      dept_nfe: {
        1: { en: 'Improper titration technique ruins analytical food composition logs; calibrate balances before every assay.', bn: 'টাইট্রেশনের অসাবধানতায় পুষ্টি হিসাব ভুল হতে পারে; ল্যাব ব্যালেন্স ক্যালিব্রেট করুন।' },
        2: { en: 'Maintain aseptic culture technique in microbiology lab to prevent cross-contamination of food samples.', bn: 'মাইক্রোবায়োলজি ল্যাবে জীবাণুমুক্ত পরিবেশ বজায় রাখা বাধ্যতামূলক।' },
        3: { en: 'Master BSTI, BFSA, and HACCP standards; food factories penalize non-compliance during industrial audits.', bn: 'বিএসটিআই ও খাদ্য নিরাপত্তা মানদণ্ড মুখস্থ নয়, প্র্যাক্টিক্যালি আয়ত্ত করুন।' },
        4: { en: 'Clinical nutrition diet charting requires verifiable nutritional software data, not intuitive guessing.', bn: 'রোগীর পথ্য পরিকল্পনায় বৈজ্ঞানিক ডাটাবেজ ব্যবহার করুন।' },
      },
      dept_law: {
        1: { en: 'OSCOLA legal citation format is mandatory; improperly cited case summaries will lose marks in moot court.', bn: 'ওসকোলা রেফারেন্সিং পদ্ধতি ১ম বর্ষ থেকেই অনুশীলন করুন।' },
        2: { en: 'Join Daffodil Moot Court Society (DMCS); courtroom oral advocacy cannot be learned solely from textbooks.', bn: 'মুট কোর্ট সোসাইটিতে অংশ নিন; আদালতে কথা বলার দক্ষতা বই পড়ে হয় না।' },
        3: { en: 'Master Civil Procedure (CPC) and Criminal Procedure (CrPC) sections early for Bar Council & BJS preparation.', bn: 'কার্যবিধির ধারাগুলো নিয়মিত রিভিশনে রাখুন।' },
        4: { en: 'Secure your senior advocate chamber apprenticeship early to obtain Bar Council pupilage certificates.', bn: 'বার কাউন্সিল পরীক্ষার জন্য সিনিয়র আইনজীবীর চেম্বারে জুনিয়রশিপ নিশ্চিত করুন।' },
      },
      dept_pharm: {
        1: { en: 'Glassware volumetric accuracy directly impacts compounding potency; chemical safety goggles are mandatory.', bn: 'ল্যাবে মেজারিং গ্লাসওয়ার ও নিরাপত্তা গগলস ব্যবহার বাধ্যতামূলক।' },
        2: { en: 'Maintain precise wet-lab notebooks; Pharmacy Council of Bangladesh (PCB) inspects student logbooks.', bn: 'পিসিবি নির্দেশিকা অনুযায়ী ল্যাব লগবুক পরিচ্ছন্ন ও নির্ভুল রাখুন।' },
        3: { en: 'HPLC and spectrophotometry operations require hands-on practice; do not let peers run tests for you.', bn: 'এইচপিএলসি মেশিন নিজে হাতে পরিচালনা করতে শিখুন।' },
        4: { en: 'Begin comprehensive review for the PCB Grade-A Pharmacist Registration Examination 6 months before convocation.', bn: 'কনভোকেশনের ৬ মাস আগে থেকেই পিসিবি লাইসেন্স পরীক্ষার প্রস্তুতি শুরু করুন।' },
      },
    };
    return warnings[deptId]?.[year] || { en: 'Focus on hands-on practical skills and consult senior mentors regularly.', bn: 'বাস্তবমুখী কাজে মনোযোগ দিন এবং শিক্ষকদের পরামর্শ নিন।' };
  };

  const currentWarning = getSeniorWarningForYear(selectedDeptId, selectedYear);

  // Split skills into Technical (Branch A) and Non-Technical (Branch B)
  const technicalSkills = skills.filter((s) => s.branch === 'technical' || s.branch === 'core');
  const nonTechnicalSkills = skills.filter((s) => s.branch === 'non_technical');

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="p-4 rounded-game-lg bg-gradient-to-r from-[#142E28] to-[#102B33] border border-[#A3F36B] text-[#A3F36B] text-xs font-bold flex items-center justify-between shadow-[0_0_20px_rgba(163,243,107,0.3)] animate-bounce">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white text-xs">
            ✕
          </button>
        </div>
      )}

      {/* Top Header & 3-Tab Switcher */}
      <div className="p-6 rounded-game-2xl bg-slateSurface border border-slateSurface-border shadow-surface-elevated">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="p-1.5 rounded-lg bg-questLime/15 text-questLime border border-questLime/30">
                <GraduationCap className="w-5 h-5" />
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-slate-100 font-manrope">
                DIU QUEST 4-Year Academic & Career Engine
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              Zero stress. Progress by mastering verified industry skills, career crossroads, and your personal action plan.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center space-x-2 bg-midnight/70 px-3.5 py-2 rounded-game border border-slateSurface-border text-xs font-mono">
              <Flame className="w-4 h-4 text-questLime animate-pulse" />
              <span className="text-slate-300">Level {stats?.level || 1}:</span>
              <strong className="text-questLime">{stats?.rankTitle || 'Pathfinder'}</strong>
            </div>
            <div className="flex items-center space-x-1.5 bg-midnight/70 px-3 py-2 rounded-game border border-slateSurface-border text-xs font-mono text-[#53B8FF]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{stats?.totalXp || 0} XP</span>
            </div>
          </div>
        </div>

        {/* 3 Major Views Tabs */}
        <div className="mt-5 pt-4 border-t border-slateSurface-border/60 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTab('tree')}
            className={`px-4 py-2.5 rounded-game text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === 'tree'
                ? 'bg-questLime text-midnight-900 shadow-lime-glow-sm'
                : 'bg-midnight/70 text-slate-300 border border-slateSurface-border hover:bg-slateSurface-light'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Level 5: Year 1–4 Skill Tree</span>
          </button>

          <button
            onClick={() => setActiveTab('career')}
            className={`px-4 py-2.5 rounded-game text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === 'career'
                ? 'bg-discoveryBlue text-midnight-900 shadow-sm'
                : 'bg-midnight/70 text-slate-300 border border-slateSurface-border hover:bg-slateSurface-light'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Level 6: Career Crossroads & Boss</span>
          </button>

          <button
            onClick={() => setActiveTab('action_plan')}
            className={`px-4 py-2.5 rounded-game text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === 'action_plan'
                ? 'bg-[#A3F36B] text-midnight-900 shadow-sm'
                : 'bg-midnight/70 text-slate-300 border border-slateSurface-border hover:bg-slateSurface-light'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Level 7: 4-Year Action Plan & Finale</span>
          </button>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* TAB 1: Year 1–4 Skill Tree (Level 5) */}
      {/* ==================================================================== */}
      {activeTab === 'tree' && (
        <div className="space-y-6">
          {/* Department Selector */}
          <div className="p-4 rounded-game-xl bg-slateSurface border border-slateSurface-border">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Select DIU Department (7 Starter Programs)
            </label>
            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setSelectedDeptId(dept.id)}
                  className={`px-3 py-1.5 rounded-game text-xs font-bold transition-all flex items-center space-x-1.5 ${
                    selectedDeptId === dept.id
                      ? 'bg-questLime text-midnight-900 shadow-lime-glow-sm'
                      : 'bg-midnight/70 text-slate-300 border border-slateSurface-border hover:bg-slateSurface-light'
                  }`}
                >
                  <span>{dept.icon}</span>
                  <span>{dept.code}</span>
                </button>
              ))}
            </div>

            {/* Year Selector Tabs */}
            <div className="mt-4 flex flex-wrap sm:flex-nowrap gap-2 pt-3 border-t border-slateSurface-border/60">
              {[
                { year: 1, labelEn: '1st Year: Foundations', labelBn: '১ম বর্ষ: ভিত্তি' },
                { year: 2, labelEn: '2nd Year: Core Builder', labelBn: '২য় বর্ষ: কোর ডোমেইন' },
                { year: 3, labelEn: '3rd Year: Specialization', labelBn: '৩য় বর্ষ: স্পেশালাইজেশন' },
                { year: 4, labelEn: '4th Year: Capstone & Industry', labelBn: '৪র্থ বর্ষ: ক্যাপস্টোন' },
              ].map((item) => (
                <button
                  key={item.year}
                  onClick={() => setSelectedYear(item.year)}
                  className={`flex-1 py-2 px-3 rounded-game text-xs font-bold transition-all text-center flex flex-col items-center justify-center ${
                    selectedYear === item.year
                      ? 'bg-discoveryBlue text-midnight-900 shadow-sm'
                      : 'bg-midnight/40 text-slate-400 border border-slateSurface-border hover:text-slate-200'
                  }`}
                >
                  <span>{item.labelEn}</span>
                  <span className="text-[10px] font-bangla font-normal opacity-80">{item.labelBn}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Senior Trap Warnings Callout Card */}
          <div className="p-4 rounded-game-xl bg-[#1D1E2C] border border-amber-500/40 shadow-lg flex items-start gap-3.5">
            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500 text-midnight-900">
                  Senior Trap Warning • Year {selectedYear}
                </span>
                <span className="text-xs font-bold text-amber-300">
                  {activeDept.name}
                </span>
              </div>
              <p className="text-xs text-slate-200 font-medium leading-relaxed">
                {currentWarning.en}
              </p>
              <p className="text-xs text-amber-200/90 font-bangla">
                {currentWarning.bn}
              </p>
            </div>
          </div>

          {/* Dual-Branch Grid: Branch A (Technical) & Branch B (Non-Technical) */}
          {loadingSkills ? (
            <div className="p-12 text-center text-slate-400 text-xs font-mono animate-pulse">
              Loading Year {selectedYear} Skills for {activeDept.name}...
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Branch A: Technical / Domain Skills */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-700/60">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                    <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-200">
                      Branch A: Technical / Domain Skills
                    </h2>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    {technicalSkills.filter((s) => s.status === 'completed').length}/{technicalSkills.length} Mastered
                  </span>
                </div>

                {technicalSkills.length === 0 ? (
                  <p className="text-xs text-slate-500 py-4">No technical skills listed for this year.</p>
                ) : (
                  technicalSkills.map((skill) => (
                    <SkillCard
                      key={skill.id}
                      skill={skill}
                      onLaunchMicroCheck={() => {
                        setActiveMicroCheckSkill(skill);
                        setSelectedMicroOption(null);
                        setIsMicroCheckSubmitted(false);
                        setMicroCheckFeedback(null);
                      }}
                    />
                  ))
                )}
              </div>

              {/* Branch B: Non-Technical / Soft Skills */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-700/60">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" />
                    <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-200">
                      Branch B: Non-Technical / Soft Skills
                    </h2>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    {nonTechnicalSkills.filter((s) => s.status === 'completed').length}/{nonTechnicalSkills.length} Mastered
                  </span>
                </div>

                {nonTechnicalSkills.length === 0 ? (
                  <p className="text-xs text-slate-500 py-4">No non-technical skills listed for this year.</p>
                ) : (
                  nonTechnicalSkills.map((skill) => (
                    <SkillCard
                      key={skill.id}
                      skill={skill}
                      onLaunchMicroCheck={() => {
                        setActiveMicroCheckSkill(skill);
                        setSelectedMicroOption(null);
                        setIsMicroCheckSubmitted(false);
                        setMicroCheckFeedback(null);
                      }}
                    />
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 2: Career Crossroads & Loadout Builder (Level 6) */}
      {/* ==================================================================== */}
      {activeTab === 'career' && (
        <div className="space-y-6">
          <div className="p-4 rounded-game-xl bg-slateSurface border border-slateSurface-border">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Select Department to Explore Career Tracks
            </label>
            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setSelectedDeptId(dept.id)}
                  className={`px-3 py-1.5 rounded-game text-xs font-bold transition-all flex items-center space-x-1.5 ${
                    selectedDeptId === dept.id
                      ? 'bg-discoveryBlue text-midnight-900 shadow-sm'
                      : 'bg-midnight/70 text-slate-300 border border-slateSurface-border hover:bg-slateSurface-light'
                  }`}
                >
                  <span>{dept.icon}</span>
                  <span>{dept.code}</span>
                </button>
              ))}
            </div>
          </div>

          {loadingCareers ? (
            <div className="p-12 text-center text-slate-400 text-xs font-mono animate-pulse">
              Loading Department Career Tracks...
            </div>
          ) : careerTracks.length === 0 ? (
            <div className="p-12 text-center rounded-game-xl bg-slateSurface border border-slateSurface-border">
              <p className="text-sm font-bold text-slate-300">No career tracks found for {activeDept.name}.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {careerTracks.map((track) => {
                const isUserSelected = user?.selectedCareerTrackId === (track._id || track.id);
                return (
                  <div
                    key={track._id || track.id}
                    className={`p-6 rounded-game-2xl border transition-all flex flex-col justify-between ${
                      isUserSelected
                        ? 'bg-gradient-to-b from-[#142E28] to-[#0E1A2C] border-questLime shadow-lime-glow-sm'
                        : 'bg-slateSurface border-slateSurface-border hover:border-slate-500'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-discoveryBlue/20 text-discoveryBlue border border-discoveryBlue/30 uppercase tracking-wider font-mono">
                          {activeDept.code} Career Track
                        </span>
                        {isUserSelected && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-questLime text-midnight-900 flex items-center gap-1">
                            <Check className="w-3 h-3" />
                            <span>Active Path</span>
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-lg font-black text-slate-100 font-manrope">
                          {track.title}
                        </h3>
                        <p className="text-xs text-questLime font-bangla mt-0.5">
                          {track.titleBn}
                        </p>
                        <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                          {track.descriptionEn}
                        </p>
                      </div>

                      {/* 4-Year Portfolio Milestones */}
                      <div className="p-3.5 rounded-game-lg bg-midnight/60 border border-slateSurface-border space-y-2">
                        <span className="text-[10px] font-extrabold text-discoveryBlue uppercase tracking-wider block">
                          4-Year Portfolio Roadmap:
                        </span>
                        <div className="space-y-1.5 text-xs text-slate-300">
                          {track.portfolioMilestones?.map((m) => (
                            <div key={m.year} className="flex items-start gap-2">
                              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 shrink-0">
                                Y{m.year}
                              </span>
                              <p className="text-[11px] text-slate-300 leading-tight">
                                {m.milestoneEn}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slateSurface-border/60">
                      <button
                        onClick={() => {
                          setActiveBossTrack(track);
                          setSelectedBossOptionId(null);
                          setBossFeedback(null);
                        }}
                        className={`w-full py-2.5 px-4 rounded-game text-xs font-black transition-all flex items-center justify-center space-x-1.5 ${
                          isUserSelected
                            ? 'bg-questLime hover:bg-questLime-hover text-midnight-900 shadow-lime-glow-sm'
                            : 'bg-discoveryBlue hover:bg-[#68C4FF] text-midnight-900'
                        }`}
                      >
                        <Trophy className="w-4 h-4" />
                        <span>Tackle Career Boss Challenge (+200 XP)</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 3: My 4-Year DIU Action Plan & Level 7 Finale */}
      {/* ==================================================================== */}
      {activeTab === 'action_plan' && (
        <div className="space-y-6">
          {/* Level 7 Campus Legend Finale Banner */}
          <div className="p-6 rounded-game-2xl bg-gradient-to-r from-[#172E27] via-[#102B33] to-[#142336] border border-[#A3F36B] shadow-[0_0_30px_rgba(163,243,107,0.25)] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#A3F36B]/20 border-2 border-[#A3F36B] flex items-center justify-center text-[#A3F36B] shrink-0 shadow-lime-glow">
                <Trophy className="w-8 h-8 animate-bounce" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-black bg-[#A3F36B] text-midnight-900 uppercase">
                    Level 7 Finale
                  </span>
                  <span className="text-xs font-bold text-[#A3F36B]">
                    Convocation & Campus Legend Summit
                  </span>
                </div>
                <h2 className="text-lg font-black text-slate-100">
                  Congratulations, Campus Legend!
                </h2>
                <p className="text-xs text-slate-300 max-w-xl">
                  You have explored all 8 level islands, official labs, clubs, halls, green zones, and domain skills.
                  Export your verified 4-Year DIU Action Plan to guide your real-world campus journey.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-game bg-midnight hover:bg-[#1E3148] text-xs font-bold text-[#53B8FF] border border-[#53B8FF]/50 transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <Printer className="w-4 h-4" />
                <span>Print Plan</span>
              </button>
            </div>
          </div>

          {/* Printable Action Plan Document */}
          {loadingPlan ? (
            <div className="p-12 text-center text-slate-400 text-xs font-mono animate-pulse">
              Compiling Personal 4-Year DIU Action Plan...
            </div>
          ) : !actionPlan ? (
            <div className="p-12 text-center rounded-game-xl bg-slateSurface border border-slateSurface-border">
              <p className="text-sm font-bold text-slate-300">Unable to compile action plan. Please refresh.</p>
            </div>
          ) : (
            <div className="p-8 rounded-game-2xl bg-[#0F172A] border-2 border-slate-700 shadow-2xl space-y-6 text-slate-100 print:bg-white print:text-black print:border-none print:p-0">
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-slate-700/80 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-black bg-questLime text-midnight-900 uppercase">
                      Official DIU Student Plan
                    </span>
                    <span className="text-xs text-slate-400">
                      Generated: {new Date(actionPlan.generatedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h2 className="text-2xl font-black text-slate-100 mt-1">
                    My 4-Year DIU Action Plan
                  </h2>
                  <p className="text-xs text-slate-400">
                    Daffodil International University &bull; Daffodil Smart City (Birulia)
                  </p>
                </div>

                <div className="flex items-center gap-3 bg-midnight/80 p-3 rounded-game-lg border border-slate-700">
                  <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-questLime flex items-center justify-center font-black text-questLime">
                    {user?.avatarId || 'EX'}
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-100">{actionPlan.student.username}</h4>
                    <span className="text-[10px] text-questLime font-bold block">
                      {actionPlan.student.department} &bull; {actionPlan.student.rankTitle}
                    </span>
                  </div>
                </div>
              </div>

              {/* Chosen Career Track */}
              {actionPlan.chosenCareerTrack && (
                <div className="p-4 rounded-game-xl bg-[#142336] border border-discoveryBlue/40 space-y-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-discoveryBlue">
                    Target Career Specialization:
                  </span>
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-base font-black text-slate-100">
                      {actionPlan.chosenCareerTrack.title}
                    </h3>
                    <span className="text-xs font-bangla text-questLime">
                      {actionPlan.chosenCareerTrack.titleBn}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    {actionPlan.chosenCareerTrack.descriptionEn}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 pt-2">
                    {actionPlan.chosenCareerTrack.milestones?.map((m) => (
                      <div key={m.year} className="p-2.5 rounded bg-midnight/70 border border-slate-800 text-[11px]">
                        <span className="text-[9px] font-black uppercase text-discoveryBlue block">
                          Year {m.year} Milestone
                        </span>
                        <p className="text-slate-300 mt-0.5">{m.milestoneEn}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4-Year Skills Progression Matrix */}
              <div className="space-y-4">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-questLime" />
                  <span>4-Year Domain & Soft Skill Milestones</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {actionPlan.skillsBreakdown.years.map((yr) => (
                    <div key={yr.year} className="p-4 rounded-game-xl bg-midnight/80 border border-slate-800 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <span className="text-xs font-black text-slate-200">
                          Year {yr.year}
                        </span>
                        <span className="text-[10px] font-mono text-questLime">
                          {[...yr.technical, ...yr.nonTechnical].filter((s) => s.mastered).length}/{[...yr.technical, ...yr.nonTechnical].length} Done
                        </span>
                      </div>

                      {/* Technical */}
                      <div className="space-y-1.5">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider block">
                          Technical Skills:
                        </span>
                        {yr.technical.map((s) => (
                          <div key={s.id} className="flex items-start gap-1.5 text-[11px]">
                            <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] shrink-0 mt-0.5 ${
                              s.mastered ? 'bg-questLime text-midnight font-bold' : 'bg-slate-800 text-slate-500'
                            }`}>
                              {s.mastered ? '✓' : '•'}
                            </span>
                            <span className={s.mastered ? 'text-slate-200 font-bold' : 'text-slate-400'}>
                              {s.title}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Non-Technical */}
                      <div className="space-y-1.5 pt-1 border-t border-slate-800/60">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider block">
                          Soft Skills:
                        </span>
                        {yr.nonTechnical.map((s) => (
                          <div key={s.id} className="flex items-start gap-1.5 text-[11px]">
                            <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] shrink-0 mt-0.5 ${
                              s.mastered ? 'bg-[#53B8FF] text-midnight font-bold' : 'bg-slate-800 text-slate-500'
                            }`}>
                              {s.mastered ? '✓' : '•'}
                            </span>
                            <span className={s.mastered ? 'text-slate-200 font-bold' : 'text-slate-400'}>
                              {s.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Provenance Footer */}
              <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-questLime" />
                  <span>Sourced & Verified from: <strong className="text-slate-400">{actionPlan.verifiedOfficialSource}</strong></span>
                </div>
                <span>DIU QUEST v3.0 &bull; Daffodil International University</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 1: Timer-Free Micro-Check Modal (Level 5) */}
      {/* ==================================================================== */}
      {activeMicroCheckSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-lg rounded-game-2xl bg-[#142336] border border-slateSurface-border p-6 shadow-2xl space-y-5 text-slate-100">
            <div className="flex items-start justify-between border-b border-slate-700/60 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-discoveryBlue/20 text-discoveryBlue border border-discoveryBlue/30">
                  Timer-Free Micro-Check &bull; +{activeMicroCheckSkill.xpReward} XP
                </span>
                <h3 className="text-lg font-black text-slate-100 mt-1">
                  {activeMicroCheckSkill.titleEn}
                </h3>
                <p className="text-xs text-questLime font-bangla">
                  {activeMicroCheckSkill.titleBn}
                </p>
              </div>
              <button
                onClick={() => setActiveMicroCheckSkill(null)}
                className="text-slate-400 hover:text-white text-base font-bold p-1"
              >
                ✕
              </button>
            </div>

            {/* Practical Goal */}
            <div className="p-3 rounded-game bg-midnight/60 border border-slate-800 text-xs">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                Portfolio Deliverable Goal:
              </span>
              <p className="text-slate-200 mt-0.5 font-medium">
                {activeMicroCheckSkill.portfolioGoal}
              </p>
              {activeMicroCheckSkill.linkedClubName && (
                <span className="inline-block mt-2 text-[10px] font-bold text-discoveryBlue bg-discoveryBlue/10 px-2 py-0.5 rounded border border-discoveryBlue/20">
                  Linked Community: {activeMicroCheckSkill.linkedClubName}
                </span>
              )}
            </div>

            {/* Question Prompt */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-100">
                {activeMicroCheckSkill.microCheck.prompt}
              </h4>

              <div className="space-y-2">
                {activeMicroCheckSkill.microCheck.options.map((opt, idx) => {
                  const isCorrect = idx === activeMicroCheckSkill.microCheck.correctIndex;
                  const isSelected = selectedMicroOption === idx;

                  let btnStyle = 'bg-midnight/70 hover:bg-[#1E3148] border-slate-700 text-slate-200';
                  if (isMicroCheckSubmitted) {
                    if (isCorrect) {
                      btnStyle = 'bg-[#142E28] border-questLime text-questLime font-bold shadow-[0_0_12px_rgba(163,243,107,0.3)]';
                    } else if (isSelected && !isCorrect) {
                      btnStyle = 'bg-rose-950/40 border-rose-600 text-rose-300';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isMicroCheckSubmitted && selectedMicroOption === activeMicroCheckSkill.microCheck.correctIndex}
                      onClick={() => handleAnswerMicroCheck(idx)}
                      className={`w-full p-3 rounded-game-md border text-left text-xs transition-all flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {isMicroCheckSubmitted && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-questLime shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Instant Feedback Box */}
            {microCheckFeedback && (
              <div className={`p-3 rounded-game text-xs font-semibold ${
                selectedMicroOption === activeMicroCheckSkill.microCheck.correctIndex
                  ? 'bg-questLime/15 text-questLime border border-questLime/40'
                  : 'bg-amber-950/40 text-amber-300 border border-amber-600/40'
              }`}>
                {microCheckFeedback}
              </div>
            )}

            <div className="flex items-center justify-end pt-2">
              <button
                onClick={() => setActiveMicroCheckSkill(null)}
                className="px-5 py-2 rounded-game bg-midnight hover:bg-slate-800 text-xs font-bold text-slate-200 border border-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 2: Career Boss Dilemma Modal (Level 6) */}
      {/* ==================================================================== */}
      {activeBossTrack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-xl rounded-game-2xl bg-[#142336] border border-slateSurface-border p-6 shadow-2xl space-y-5 text-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-700/60 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-questLime text-midnight-900">
                  Level 6 Career Boss Scenario &bull; +200 XP
                </span>
                <h3 className="text-xl font-black text-slate-100 mt-1">
                  {activeBossTrack.title}
                </h3>
                <p className="text-xs text-questLime font-bangla">
                  {activeBossTrack.titleBn}
                </p>
              </div>
              <button
                onClick={() => setActiveBossTrack(null)}
                className="text-slate-400 hover:text-white text-base font-bold p-1"
              >
                ✕
              </button>
            </div>

            {/* Workplace Dilemma Scenario */}
            <div className="p-4 rounded-game-xl bg-[#101B2D] border border-slate-700 space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-discoveryBlue block">
                Workplace Challenge Briefing:
              </span>
              <p className="text-sm text-slate-100 font-medium leading-relaxed">
                {activeBossTrack.bossScenario.scenarioEn}
              </p>
              <p className="text-xs text-slate-400 font-bangla">
                {activeBossTrack.bossScenario.scenarioBn}
              </p>
            </div>

            {/* Dilemma Choices */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-300">
                Choose your professional course of action:
              </span>

              <div className="space-y-2.5">
                {activeBossTrack.bossScenario.options.map((opt) => {
                  const isSelected = selectedBossOptionId === opt.id;
                  let style = 'bg-midnight/70 hover:bg-[#1E3148] border-slate-700 text-slate-200';
                  if (isSelected) {
                    style = opt.isOptimal
                      ? 'bg-[#142E28] border-questLime text-questLime font-bold shadow-[0_0_15px_rgba(163,243,107,0.3)]'
                      : 'bg-rose-950/40 border-rose-600 text-rose-300';
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSolveBossScenario(opt)}
                      className={`w-full p-3.5 rounded-game-md border text-left text-xs transition-all flex flex-col gap-1 ${style}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold leading-relaxed">{opt.textEn}</span>
                        {isSelected && opt.isOptimal && (
                          <CheckCircle2 className="w-4 h-4 text-questLime shrink-0 ml-2" />
                        )}
                      </div>
                      <span className="text-[11px] font-bangla opacity-80">{opt.textBn}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Senior NPC Mentor Feedback */}
            {bossFeedback && (
              <div className={`p-4 rounded-game-lg border text-xs leading-relaxed space-y-1 ${
                bossFeedback.isOptimal
                  ? 'bg-questLime/15 text-questLime border-questLime/40'
                  : 'bg-rose-950/40 text-rose-300 border-rose-600/40'
              }`}>
                <div className="flex items-center gap-1.5 font-bold uppercase text-[10px]">
                  <span>💬 Senior Mentor Feedback:</span>
                </div>
                <p>{bossFeedback.textEn}</p>
                <p className="font-bangla opacity-90">{bossFeedback.textBn}</p>
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-slate-700/60">
              <span className="text-[11px] text-slate-400">
                {selectedBossOptionId && bossFeedback?.isOptimal
                  ? '✓ Career Pathfinder Title & +200 XP Awarded'
                  : 'Select the optimal engineering choice to advance.'}
              </span>
              <button
                onClick={() => setActiveBossTrack(null)}
                className="px-5 py-2 rounded-game bg-midnight hover:bg-slate-800 text-xs font-bold text-slate-200 border border-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Reusable Skill Card Component
 */
const SkillCard: React.FC<{
  skill: SkillNodeItem;
  onLaunchMicroCheck: () => void;
}> = ({ skill, onLaunchMicroCheck }) => {
  const isCompleted = skill.status === 'completed';

  return (
    <div
      className={`p-5 rounded-game-xl border transition-all flex flex-col justify-between ${
        isCompleted
          ? 'bg-[#101E2E] border-questLime/60 shadow-[0_0_15px_rgba(163,243,107,0.15)]'
          : 'bg-slateSurface border-slateSurface-border hover:border-slate-500'
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-discoveryBlue/15 text-discoveryBlue border border-discoveryBlue/30 uppercase tracking-wider font-mono">
            Year {skill.year} &bull; {skill.branch === 'technical' ? 'Technical' : 'Soft Skill'}
          </span>
          <span className="text-xs font-bold font-mono text-questLime">
            +{skill.xpReward} XP
          </span>
        </div>

        <div>
          <h3 className="text-base font-black text-slate-100 font-manrope">
            {skill.titleEn}
          </h3>
          <p className="text-xs text-questLime font-bangla mt-0.5">
            {skill.titleBn}
          </p>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            {skill.descriptionEn}
          </p>
        </div>

        {/* Portfolio Goal */}
        <div className="p-3 rounded-game bg-midnight/60 border border-slateSurface-border space-y-1">
          <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-discoveryBlue uppercase tracking-wider">
            <Target className="w-3.5 h-3.5" />
            <span>Portfolio Milestone:</span>
          </div>
          <p className="text-xs text-slate-200 font-medium">
            {skill.portfolioGoal}
          </p>
        </div>

        {/* Linked Club or Lab Badge */}
        {skill.linkedClubName && (
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <Users className="w-3.5 h-3.5 text-discoveryBlue" />
            <span>Community: <strong className="text-slate-300">{skill.linkedClubName}</strong></span>
          </div>
        )}
      </div>

      <div className="mt-5 pt-3 border-t border-slateSurface-border/60 flex items-center justify-between">
        {isCompleted ? (
          <div className="flex items-center space-x-1.5 text-xs font-bold text-questLime">
            <CheckCircle2 className="w-4 h-4" />
            <span>Skill Mastered & Verified</span>
          </div>
        ) : (
          <button
            onClick={onLaunchMicroCheck}
            className="px-4 py-2 rounded-game bg-questLime hover:bg-questLime-hover text-midnight-900 text-xs font-black shadow-lime-glow-sm flex items-center space-x-1.5 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Master Skill (Micro-Check)</span>
          </button>
        )}

        {skill.sourceUrl && (
          <a
            href={skill.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-slate-400 hover:text-discoveryBlue flex items-center space-x-1"
          >
            <span>Official Syllabus</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </div>
  );
};
