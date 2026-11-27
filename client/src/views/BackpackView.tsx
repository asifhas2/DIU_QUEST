import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  Bookmark,
  Search,
  ExternalLink,
  CheckCircle2,
  Calculator,
  BookOpen,
  Zap,
  GraduationCap,
  ShieldCheck,
  Languages,
  Trash2,
  Info,
} from 'lucide-react';
import { apiClient } from '@/services/api';
import { BackpackGuideItem, SavedNoteItem, UserProfile } from '@/types';
import { soundFx } from '@/lib/soundFx';

interface BackpackViewProps {
  user?: UserProfile | null;
  isDrawer?: boolean;
  onClose?: () => void;
}

const GUIDE_CATEGORIES = [
  { id: 'all', slug: 'all', labelEn: 'All Guides', labelBn: 'সকল গাইড', icon: '🎒' },
  { id: 'blc', slug: 'blc', labelEn: 'BLC Learning Cloud', labelBn: 'বিএলসি ক্লাউড', icon: '☁️' },
  { id: 'portal', slug: 'portal', labelEn: 'Student Portal', labelBn: 'স্টুডেন্ট পোর্টাল', icon: '🖥️' },
  { id: 'payment', slug: 'payment', labelEn: 'Payment & Fees', labelBn: 'পেমেন্ট ও ফি', icon: '💳' },
  { id: 'bus', slug: 'bus', labelEn: 'DIU Transport Bus Fleet', labelBn: 'পরিবহন ও বাস রুট', icon: '🚌' },
  { id: 'library', slug: 'library', labelEn: 'Central Library', labelBn: 'সেন্ট্রাল লাইব্রেরি', icon: '📖' },
  { id: 'cgpa_waiver', slug: 'cgpa_waiver', labelEn: 'Academic & Waiver', labelBn: 'একাডেমিক ও ওয়েভার', icon: '⚖️' },
];

export const BackpackView: React.FC<BackpackViewProps> = ({ user: _user, isDrawer, onClose }) => {
  // Navigation Tabs: Guides | Saved Notes | CGPA & Waiver Planner
  const [activeTab, setActiveTab] = useState<'guides' | 'saved_notes' | 'planner'>('guides');

  // Language state (EN | বাংলা)
  const [lang, setLang] = useState<'en' | 'bn'>('en');

  // Guides state
  const [guides, setGuides] = useState<BackpackGuideItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loadingGuides, setLoadingGuides] = useState<boolean>(true);

  // Saved Notes state
  const [savedNotes, setSavedNotes] = useState<SavedNoteItem[]>([]);
  const [bookmarkedCardIds, setBookmarkedCardIds] = useState<string[]>([]);
  const [loadingNotes, setLoadingNotes] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);

  // CGPA & Waiver Goal Planner State
  // Mode 1: 100-Mark Course Evaluation Breakdown Sliders
  const [attendanceScore, setAttendanceScore] = useState<number>(7); // Max 7
  const [quizScore, setQuizScore] = useState<number>(13); // Max 15
  const [midtermScore, setMidtermScore] = useState<number>(22); // Max 25
  const [assignmentScore, setAssignmentScore] = useState<number>(7); // Max 8
  const [finalScore, setFinalScore] = useState<number>(38); // Max 45

  // Mode 2: Multi-Course Semester SGPA Simulator
  const [courses, setCourses] = useState([
    { name: 'Core Course 1 (Programming / Domain)', credits: 3, gradePoint: 4.0 },
    { name: 'Core Course 2 (Algorithms / Engineering)', credits: 3, gradePoint: 3.75 },
    { name: 'Mathematics / Statistics', credits: 3, gradePoint: 3.75 },
    { name: 'English / General Education', credits: 3, gradePoint: 4.0 },
  ]);

  // Mode 3: Freshers SSC/HSC Admission Waiver Inputs
  const [sscGpa, setSscGpa] = useState<number>(5.0);
  const [hscGpa, setHscGpa] = useState<number>(5.0);

  // Toast message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    fetchGuides();
    fetchSavedNotes();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const fetchGuides = async () => {
    setLoadingGuides(true);
    try {
      const data = await apiClient.getBackpackGuides();
      if (data.guides && data.guides.length > 0) {
        setGuides(data.guides);
        // Cache to localStorage for offline PWA resilience
        try {
          localStorage.setItem('diu_quest_backpack_guides_cache', JSON.stringify(data.guides));
        } catch {}
      }
    } catch (err) {
      console.warn('Network fetch for backpack guides failed, reading offline PWA cache:', err);
      try {
        const cached = localStorage.getItem('diu_quest_backpack_guides_cache');
        if (cached) {
          setGuides(JSON.parse(cached));
        }
      } catch {}
    } finally {
      setLoadingGuides(false);
    }
  };

  const fetchSavedNotes = async () => {
    setLoadingNotes(true);
    try {
      const data = await apiClient.getMySavedNotes();
      if (data.savedNotes) {
        setSavedNotes(data.savedNotes);
        setBookmarkedCardIds(data.savedNotes.map((n: any) => n.cardId));
        try {
          localStorage.setItem('diu_quest_saved_notes_cache', JSON.stringify(data.savedNotes));
        } catch {}
      }
    } catch (err) {
      console.warn('Network fetch for saved notes failed, reading offline PWA cache:', err);
      try {
        const cached = localStorage.getItem('diu_quest_saved_notes_cache');
        if (cached) {
          const parsed = JSON.parse(cached);
          setSavedNotes(parsed);
          setBookmarkedCardIds(parsed.map((n: any) => n.cardId));
        }
      } catch {}
    } finally {
      setLoadingNotes(false);
    }
  };

  // Toggle Bookmark
  const handleToggleBookmark = async (cardId: string, cardItem?: any) => {
    soundFx.playNodeClick();
    const isCurrentlyBookmarked = bookmarkedCardIds.includes(cardId);

    // Optimistic local update
    let nextIds: string[];
    let nextNotes: SavedNoteItem[];

    if (isCurrentlyBookmarked) {
      nextIds = bookmarkedCardIds.filter((id) => id !== cardId);
      nextNotes = savedNotes.filter((n) => n.cardId !== cardId);
      showToast(lang === 'en' ? 'Bookmark removed' : 'নোট মুছে ফেলা হয়েছে');
    } else {
      nextIds = [...bookmarkedCardIds, cardId];
      const newNote: SavedNoteItem = {
        cardId,
        headingEn: cardItem?.headingEn || 'DIU Overview Card',
        headingBn: cardItem?.headingBn || 'ডিআইইউ নির্দেশিকা',
        bodyEn: cardItem?.bodyEn || '',
        bodyBn: cardItem?.bodyBn || '',
        seniorTipEn: cardItem?.seniorTipEn || cardItem?.tipsEn?.[0],
        seniorTipBn: cardItem?.seniorTipBn || cardItem?.tipsBn?.[0],
        sourceTitle: cardItem?.sourceTitle || 'Survival Backpack',
        sourceCategory: 'Survival Guide',
        sourceUrl: cardItem?.officialActionUrl || cardItem?.sourceUrl || 'https://daffodilvarsity.edu.bd',
        savedAt: new Date().toISOString(),
      };
      nextNotes = [newNote, ...savedNotes];
      showToast(lang === 'en' ? 'Card saved to Backpack Notes! 📌' : 'নোট ব্যাকপ্যাকে সংরক্ষিত হয়েছে! 📌');
    }

    setBookmarkedCardIds(nextIds);
    setSavedNotes(nextNotes);

    // Save to offline PWA cache
    try {
      localStorage.setItem('diu_quest_saved_notes_cache', JSON.stringify(nextNotes));
    } catch {}

    // Sync to backend if online
    try {
      await apiClient.toggleBookmark(cardId);
    } catch (e) {
      console.warn('Backend bookmark sync deferred (offline):', e);
    }
  };

  // 100-Mark Continuous Assessment Grade Calculation
  const totalMarks = Math.round(attendanceScore + quizScore + midtermScore + assignmentScore + finalScore);
  const getLetterGrade = (marks: number) => {
    if (marks >= 80) return { grade: 'A+', gpa: 4.0, descEn: 'Outstanding', descBn: 'অসাধারণ (৪.০০)' };
    if (marks >= 75) return { grade: 'A', gpa: 3.75, descEn: 'Excellent', descBn: 'চমৎকার (৩.৭৫)' };
    if (marks >= 70) return { grade: 'A-', gpa: 3.5, descEn: 'Very Good', descBn: 'খুব ভালো (৩.৫০)' };
    if (marks >= 65) return { grade: 'B+', gpa: 3.25, descEn: 'Good', descBn: 'ভালো (৩.২৫)' };
    if (marks >= 60) return { grade: 'B', gpa: 3.0, descEn: 'Satisfactory', descBn: 'সন্তোষজনক (৩.০০)' };
    if (marks >= 55) return { grade: 'B-', gpa: 2.75, descEn: 'Above Average', descBn: 'গড়পরতার চেয়ে ভালো (২.৭৫)' };
    if (marks >= 50) return { grade: 'C+', gpa: 2.5, descEn: 'Average', descBn: 'গড়পরতা (২.৫০)' };
    if (marks >= 45) return { grade: 'C', gpa: 2.25, descEn: 'Below Average', descBn: 'গড়পরতার নিচে (২.২৫)' };
    if (marks >= 40) return { grade: 'D', gpa: 2.0, descEn: 'Pass', descBn: 'পাস (২.০০)' };
    return { grade: 'F', gpa: 0.0, descEn: 'Fail', descBn: 'ফেল (০.০০)' };
  };

  const calculatedGrade = getLetterGrade(totalMarks);

  // Multi-Course Semester SGPA Calculation
  const totalCredits = courses.reduce((acc, c) => acc + c.credits, 0);
  const totalGradePoints = courses.reduce((acc, c) => acc + c.credits * c.gradePoint, 0);
  const calculatedSgpa = Number((totalGradePoints / (totalCredits || 1)).toFixed(2));

  // Merit Waiver check (3.80+)
  const isMeritWaiverEligible = calculatedSgpa >= 3.8;

  // Filtered Guide Cards
  const filteredGuides = guides.filter((g) => {
    if (selectedCategory !== 'all' && g.slug !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = g.titleEn?.toLowerCase().includes(q) || g.titleBn?.includes(q);
      const matchCards = g.cards?.some(
        (c) =>
          c.headingEn?.toLowerCase().includes(q) ||
          c.headingBn?.includes(q) ||
          c.bodyEn?.toLowerCase().includes(q) ||
          c.bodyBn?.includes(q)
      );
      return matchTitle || matchCards;
    }
    return true;
  });

  return (
    <div className={`space-y-6 animate-fadeIn pb-16 ${isDrawer ? 'p-4' : ''}`}>
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 p-4 rounded-game-lg bg-[#142E28] border border-questLime text-questLime text-xs font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(163,243,107,0.3)] animate-bounce">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Offline Status Badge */}
      {isOffline && (
        <div className="p-3 rounded-game bg-amber-950/40 border border-amber-600/50 text-amber-300 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>⚡ Offline PWA Active: All guides and saved notes are loaded from local cache.</span>
          </div>
          <span className="text-[10px] uppercase font-mono font-bold px-1.5 py-0.5 rounded bg-amber-900/60">
            Offline Safe
          </span>
        </div>
      )}

      {/* Main Header with EN | বাংলা Toggle */}
      <div className="p-6 rounded-game-2xl bg-slateSurface border border-slateSurface-border shadow-surface-elevated space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="p-1.5 rounded-lg bg-discoveryBlue/15 text-discoveryBlue border border-discoveryBlue/30">
                <Briefcase className="w-5 h-5" />
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-slate-100 font-manrope">
                {lang === 'en' ? 'Campus Survival Backpack' : 'ক্যাম্পাস সারভাইভাল ব্যাকপ্যাক'}
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              {lang === 'en'
                ? 'Official-sourced guides, offline-cached saved notes, and interactive CGPA & waiver goal planners.'
                : 'অফিসিয়াল গাইড, অফলাইন সেভড নোট এবং ইন্টারঅ্যাক্টিভ সিজিপিএ ও ওয়েভার ক্যালকুলেটর।'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Switcher Button */}
            <button
              onClick={() => {
                const nextLang = lang === 'en' ? 'bn' : 'en';
                setLang(nextLang);
                soundFx.playNodeClick();
              }}
              className="px-3.5 py-1.5 rounded-game bg-midnight/80 hover:bg-[#1E3148] border border-slateSurface-border text-xs font-bold text-slate-200 flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Languages className="w-3.5 h-3.5 text-discoveryBlue" />
              <span>Language: <strong className="text-questLime uppercase">{lang === 'en' ? 'English' : 'বাংলা'}</strong></span>
            </button>

            {onClose && (
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#1E3148]"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* 3 Main Tabs: Official Guides | Saved Notes | CGPA & Waiver Planner */}
        <div className="pt-3 border-t border-slateSurface-border/60 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTab('guides')}
            className={`px-4 py-2.5 rounded-game text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === 'guides'
                ? 'bg-discoveryBlue text-midnight-900 shadow-sm font-extrabold'
                : 'bg-midnight/70 text-slate-300 border border-slateSurface-border hover:bg-slateSurface-light'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{lang === 'en' ? 'Official DIU Guides' : 'অফিসিয়াল গাইডসমূহ'}</span>
          </button>

          <button
            onClick={() => setActiveTab('saved_notes')}
            className={`px-4 py-2.5 rounded-game text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === 'saved_notes'
                ? 'bg-questLime text-midnight-900 shadow-lime-glow-sm font-extrabold'
                : 'bg-midnight/70 text-slate-300 border border-slateSurface-border hover:bg-slateSurface-light'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>
              {lang === 'en' ? 'Saved Notes' : 'সংরক্ষিত নোট'} ({savedNotes.length})
            </span>
          </button>

          <button
            onClick={() => setActiveTab('planner')}
            className={`px-4 py-2.5 rounded-game text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === 'planner'
                ? 'bg-[#53B8FF] text-midnight-900 shadow-sm font-extrabold'
                : 'bg-midnight/70 text-slate-300 border border-slateSurface-border hover:bg-slateSurface-light'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>{lang === 'en' ? 'CGPA & Waiver Goal Planner' : 'সিজিপিএ ও ওয়েভার প্ল্যানার'}</span>
          </button>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* TAB 1: Official DIU Guides */}
      {/* ==================================================================== */}
      {activeTab === 'guides' && (
        <div className="space-y-6">
          {/* Search & Category Filter Bar */}
          <div className="p-4 rounded-game-xl bg-slateSurface border border-slateSurface-border space-y-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Search guides (e.g. BLC Moodle login, Student Portal, Uttara bus, library)...'
                    : 'গাইড অনুসন্ধান করুন (যেমন: বিএলসি লগইন, পোর্টাল, উত্তরা বাস রুট, লাইব্রেরি)...'
                }
                className="w-full pl-10 pr-4 py-2.5 rounded-game bg-midnight border border-slateSurface-border text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-discoveryBlue"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {GUIDE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-3 py-1.5 rounded-game text-xs font-bold transition-all flex items-center space-x-1.5 ${
                    selectedCategory === cat.slug
                      ? 'bg-discoveryBlue text-midnight-900 font-black shadow-sm'
                      : 'bg-midnight/70 text-slate-400 border border-slateSurface-border hover:text-slate-200'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{lang === 'en' ? cat.labelEn : cat.labelBn}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Guides Cards Grid */}
          {loadingGuides ? (
            <div className="p-12 text-center text-slate-400 text-xs font-mono animate-pulse">
              {lang === 'en' ? 'Loading Survival Guides...' : 'সারভাইভাল গাইড লোড হচ্ছে...'}
            </div>
          ) : filteredGuides.length === 0 ? (
            <div className="p-12 text-center rounded-game-xl bg-slateSurface border border-slateSurface-border space-y-2">
              <p className="text-sm font-bold text-slate-300">
                {lang === 'en' ? 'No guides match your criteria.' : 'কোনো গাইড পাওয়া যায়নি।'}
              </p>
              <p className="text-xs text-slate-500">
                {lang === 'en' ? 'Try adjusting your search query or category filter.' : 'ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredGuides.map((guide) =>
                guide.cards?.map((card) => {
                  const isBookmarked = bookmarkedCardIds.includes(card.cardId);
                  return (
                    <div
                      key={card.cardId}
                      className="p-6 rounded-game-2xl bg-slateSurface border border-slateSurface-border hover:border-slate-500 transition-all flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-discoveryBlue/15 text-discoveryBlue border border-discoveryBlue/30 uppercase tracking-wider font-mono">
                            {guide.slug?.toUpperCase()}
                          </span>

                          {/* 1-Tap Bookmark Toggle Button */}
                          <button
                            onClick={() =>
                              handleToggleBookmark(card.cardId, {
                                ...card,
                                sourceTitle: guide.titleEn,
                                sourceUrl: card.officialActionUrl || guide.sourceUrl,
                              })
                            }
                            className={`p-1.5 rounded-full border transition-all ${
                              isBookmarked
                                ? 'bg-questLime text-midnight-900 border-questLime shadow-lime-glow-sm'
                                : 'bg-midnight border-slateSurface-border text-slate-400 hover:text-slate-200'
                            }`}
                            title={isBookmarked ? 'Remove from Saved Notes' : 'Save to Notes'}
                          >
                            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-midnight-900' : ''}`} />
                          </button>
                        </div>

                        <div>
                          <h3 className="text-base font-black text-slate-100 font-manrope">
                            {lang === 'en' ? card.headingEn : card.headingBn}
                          </h3>
                          <p className="text-xs text-questLime font-bangla mt-0.5">
                            {lang === 'en' ? card.headingBn : card.headingEn}
                          </p>
                          <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
                            {lang === 'en' ? card.bodyEn : card.bodyBn}
                          </p>
                        </div>

                        {/* Senior Tips Box */}
                        {((card.tipsEn && card.tipsEn.length > 0) || (card.tipsBn && card.tipsBn.length > 0)) && (
                          <div className="p-3 rounded-game bg-midnight/70 border border-slate-700/60 space-y-1">
                            <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                              <span>💡</span>
                              <span>{lang === 'en' ? 'Senior Survival Tip:' : 'সিনিয়রদের পরামর্শ:'}</span>
                            </span>
                            <p className="text-xs text-slate-200">
                              {lang === 'en' ? card.tipsEn?.[0] : card.tipsBn?.[0] || card.tipsEn?.[0]}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Official Action Link */}
                      <div className="pt-3 border-t border-slateSurface-border/60 flex items-center justify-between text-xs">
                        <span className="text-[11px] text-slate-400 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-questLime" />
                          <span>Official DIU Sourced</span>
                        </span>
                        {(card.officialActionUrl || guide.sourceUrl) && (
                          <a
                            href={card.officialActionUrl || guide.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-discoveryBlue hover:underline flex items-center space-x-1 text-[11px]"
                          >
                            <span>Open Official Portal</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 2: Saved Notes (Offline PWA Cached) */}
      {/* ==================================================================== */}
      {activeTab === 'saved_notes' && (
        <div className="space-y-6">
          <div className="p-4 rounded-game-xl bg-[#142336] border border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-200 flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-questLime" />
                <span>{lang === 'en' ? 'My Saved Notes & Briefings' : 'আমার সংরক্ষিত নোটসমূহ'}</span>
              </h2>
              <p className="text-xs text-slate-400">
                {lang === 'en'
                  ? 'All bookmarked Overview cards from Levels 0–7 and guides are cached offline.'
                  : 'লেভেল ০–৭ এর সকল বুকমার্ক করা কার্ড অফলাইনে সবসময় পড়া যাবে।'}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-questLime bg-midnight/80 px-3 py-1.5 rounded-game border border-slate-700">
              <Zap className="w-3.5 h-3.5 animate-pulse" />
              <span>{savedNotes.length} Notes Cached</span>
            </div>
          </div>

          {loadingNotes ? (
            <div className="p-12 text-center text-slate-400 text-xs font-mono animate-pulse">
              {lang === 'en' ? 'Loading Saved Notes...' : 'সংরক্ষিত নোট লোড হচ্ছে...'}
            </div>
          ) : savedNotes.length === 0 ? (
            <div className="p-12 text-center rounded-game-xl bg-slateSurface border border-slateSurface-border space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 mx-auto">
                <Bookmark className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-300">
                {lang === 'en' ? 'No Saved Notes Yet' : 'এখনও কোনো নোট সংরক্ষণ করা হয়নি'}
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {lang === 'en'
                  ? 'Tap the bookmark icon on any Overview card inside Levels 0–7 or Backpack guides to save them here for offline revision.'
                  : 'লেভেল ০–৭ বা ব্যাকপ্যাক গাইডের যেকোনো কার্ডের বুকমার্ক আইকনে চাপ দিলে তা এখানে সংরক্ষিত হবে।'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {savedNotes.map((note) => (
                <div
                  key={note.cardId}
                  className="p-6 rounded-game-2xl bg-slateSurface border border-slateSurface-border hover:border-slate-500 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-discoveryBlue/15 text-discoveryBlue border border-discoveryBlue/30 uppercase tracking-wider font-mono">
                        {note.sourceCategory || 'Saved Note'}
                      </span>

                      <button
                        onClick={() => handleToggleBookmark(note.cardId)}
                        className="p-1.5 rounded-full bg-rose-950/40 border border-rose-800 text-rose-300 hover:bg-rose-900/60 transition-colors"
                        title="Remove note"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div>
                      <h3 className="text-base font-black text-slate-100 font-manrope">
                        {lang === 'en' ? note.headingEn : note.headingBn}
                      </h3>
                      <p className="text-xs text-questLime font-bangla mt-0.5">
                        {lang === 'en' ? note.headingBn : note.headingEn}
                      </p>
                      <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
                        {lang === 'en' ? note.bodyEn : note.bodyBn}
                      </p>
                    </div>

                    {(note.seniorTipEn || note.seniorTipBn) && (
                      <div className="p-3 rounded-game bg-midnight/70 border border-slate-700/60 space-y-1">
                        <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                          <span>💡</span>
                          <span>{lang === 'en' ? 'Senior Advice:' : 'সিনিয়রদের পরামর্শ:'}</span>
                        </span>
                        <p className="text-xs text-slate-200">
                          {lang === 'en' ? note.seniorTipEn : note.seniorTipBn || note.seniorTipEn}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slateSurface-border/60 flex items-center justify-between text-xs text-slate-400">
                    <span className="text-[11px] truncate max-w-[200px]">
                      From: <strong className="text-slate-300">{note.sourceTitle}</strong>
                    </span>
                    {note.sourceUrl && (
                      <a
                        href={note.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-discoveryBlue hover:underline flex items-center gap-1 text-[11px]"
                      >
                        <span>Official Source</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 3: Interactive CGPA & Waiver Goal Planner */}
      {/* ==================================================================== */}
      {activeTab === 'planner' && (
        <div className="space-y-8">
          {/* Section 1: Semester SGPA & Waiver Goal Calculator */}
          <div className="p-6 rounded-game-2xl bg-slateSurface border border-slateSurface-border shadow-surface-elevated space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-700/60 gap-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-discoveryBlue text-midnight-900">
                  UGC & DIU 4.00 Scale Calculator
                </span>
                <h2 className="text-lg font-black text-slate-100 mt-1">
                  {lang === 'en' ? 'Interactive Semester SGPA Simulator' : 'সেমিস্টার এসজিপিএ সিমুলেটর'}
                </h2>
                <p className="text-xs text-slate-400">
                  {lang === 'en'
                    ? 'Simulate your course letter grades to calculate semester SGPA and verify merit waiver thresholds.'
                    : 'আপনার কোর্সগুলোর গ্রেড পয়েন্ট সেট করে এসজিপিএ এবং মেধা ওয়েভারের যোগ্যতা হিসাব করুন।'}
                </p>
              </div>

              {/* Real-time Calculated SGPA Badge */}
              <div className={`p-4 rounded-game-xl border text-center shrink-0 min-w-[170px] ${
                isMeritWaiverEligible
                  ? 'bg-gradient-to-br from-[#142E28] to-[#0E1A2C] border-questLime shadow-lime-glow-sm'
                  : 'bg-midnight/90 border-slate-700'
              }`}>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                  {lang === 'en' ? 'Projected Semester SGPA' : 'প্রত্যাশিত এসজিপিএ'}
                </span>
                <div className="text-3xl font-black text-questLime font-mono my-0.5">
                  {calculatedSgpa.toFixed(2)}
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  isMeritWaiverEligible
                    ? 'bg-questLime text-midnight-900'
                    : 'bg-slate-800 text-slate-300'
                }`}>
                  {isMeritWaiverEligible
                    ? (lang === 'en' ? '★ Merit Waiver Threshold Met' : '★ মেধা ওয়েভারের যোগ্য (৩.৮০+)')
                    : (lang === 'en' ? 'Standard Academic Status' : 'নিয়মিত একাডেমিক ফলাফল')}
                </span>
              </div>
            </div>

            {/* Courses Sliders */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                {lang === 'en' ? 'Configure Course Letter Grades (3 Credits Each):' : 'কোর্সের গ্রেড পয়েন্ট নির্ধারণ করুন (প্রতিটি ৩ ক্রেডিট):'}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {courses.map((c, idx) => (
                  <div key={idx} className="p-4 rounded-game-lg bg-midnight/70 border border-slate-700/80 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-200">{c.name}</span>
                      <span className="font-mono font-extrabold text-questLime">
                        {c.gradePoint.toFixed(2)} GP ({c.gradePoint === 4.0 ? 'A+' : c.gradePoint >= 3.75 ? 'A' : c.gradePoint >= 3.5 ? 'A-' : c.gradePoint >= 3.0 ? 'B' : 'C'})
                      </span>
                    </div>

                    <input
                      type="range"
                      min="2.0"
                      max="4.0"
                      step="0.25"
                      value={c.gradePoint}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        setCourses((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, gradePoint: val } : item))
                        );
                      }}
                      className="w-full accent-[#A3F36B] cursor-pointer"
                    />

                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>D (2.00)</span>
                      <span>C+ (2.50)</span>
                      <span>B (3.00)</span>
                      <span>A- (3.50)</span>
                      <span>A+ (4.00)</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: 100-Mark Continuous Assessment Breakdown Slider */}
          <div className="p-6 rounded-game-2xl bg-slateSurface border border-slateSurface-border shadow-surface-elevated space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-700/60 gap-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-questLime text-midnight-900">
                  100-Mark Exam Breakdown Simulator
                </span>
                <h2 className="text-lg font-black text-slate-100 mt-1">
                  {lang === 'en' ? 'Course Mark Distribution & Letter Grade Predictor' : 'কোর্স নম্বর ও গ্রেড প্রেডিক্টর'}
                </h2>
                <p className="text-xs text-slate-400">
                  {lang === 'en'
                    ? 'Slide individual marks across attendance, quiz, midterm, assignment, and final exam to project your course grade.'
                    : 'উপস্থিতি, কুইজ, মিডটার্ম, অ্যাসাইনমেন্ট ও ফাইনাল পরীক্ষার নম্বর স্লাইড করে গ্রেড পরীক্ষা করুন।'}
                </p>
              </div>

              {/* Total Marks & Grade Preview */}
              <div className="p-4 rounded-game-xl bg-midnight/90 border border-slate-700 text-center shrink-0 min-w-[170px]">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                  {lang === 'en' ? 'Total Course Marks' : 'মোট নম্বর'}
                </span>
                <div className="text-3xl font-black text-[#53B8FF] font-mono my-0.5">
                  {totalMarks} / 100
                </div>
                <span className="text-xs font-black text-questLime">
                  {calculatedGrade.grade} ({calculatedGrade.gpa.toFixed(2)}) &bull; {lang === 'en' ? calculatedGrade.descEn : calculatedGrade.descBn}
                </span>
              </div>
            </div>

            {/* 5 Assessment Sliders */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* 1. Attendance (7 marks) */}
              <div className="p-4 rounded-game-lg bg-midnight/70 border border-slate-700/80 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-200">
                    {lang === 'en' ? 'Attendance & Punctuality' : 'উপস্থিতি (সর্বোচ্চ ৭)'}
                  </span>
                  <span className="font-mono font-extrabold text-questLime">{attendanceScore} / 7</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="7"
                  step="1"
                  value={attendanceScore}
                  onChange={(e) => setAttendanceScore(parseInt(e.target.value))}
                  className="w-full accent-[#A3F36B] cursor-pointer"
                />
                <span className="text-[10px] text-slate-400 block">
                  {attendanceScore >= 6 ? '✓ 90%+ attendance achieved' : 'Aim for 90%+ to secure full 7 marks'}
                </span>
              </div>

              {/* 2. Quizzes (15 marks) */}
              <div className="p-4 rounded-game-lg bg-midnight/70 border border-slate-700/80 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-200">
                    {lang === 'en' ? 'Quizzes / Class Tests' : 'কুইজ ও ক্লাস টেস্ট (১৫)'}
                  </span>
                  <span className="font-mono font-extrabold text-questLime">{quizScore} / 15</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="15"
                  step="1"
                  value={quizScore}
                  onChange={(e) => setQuizScore(parseInt(e.target.value))}
                  className="w-full accent-[#A3F36B] cursor-pointer"
                />
                <span className="text-[10px] text-slate-400 block">Best 2 out of 3 quizzes average</span>
              </div>

              {/* 3. Midterm Exam (25 marks) */}
              <div className="p-4 rounded-game-lg bg-midnight/70 border border-slate-700/80 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-200">
                    {lang === 'en' ? 'Midterm Examination' : 'মিডটার্ম পরীক্ষা (২৫)'}
                  </span>
                  <span className="font-mono font-extrabold text-questLime">{midtermScore} / 25</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="25"
                  step="1"
                  value={midtermScore}
                  onChange={(e) => setMidtermScore(parseInt(e.target.value))}
                  className="w-full accent-[#A3F36B] cursor-pointer"
                />
                <span className="text-[10px] text-slate-400 block">Conducted in 7th/8th academic week</span>
              </div>

              {/* 4. Assignment / Presentation (8 marks) */}
              <div className="p-4 rounded-game-lg bg-midnight/70 border border-slate-700/80 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-200">
                    {lang === 'en' ? 'Assignment / Presentation' : 'অ্যাসাইনমেন্ট ও প্রেজেন্টেশন (৮)'}
                  </span>
                  <span className="font-mono font-extrabold text-questLime">{assignmentScore} / 8</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="8"
                  step="1"
                  value={assignmentScore}
                  onChange={(e) => setAssignmentScore(parseInt(e.target.value))}
                  className="w-full accent-[#A3F36B] cursor-pointer"
                />
                <span className="text-[10px] text-slate-400 block">Class presentation & BLC submissions</span>
              </div>

              {/* 5. Final Exam (45 marks) */}
              <div className="p-4 rounded-game-lg bg-midnight/70 border border-slate-700/80 space-y-2 lg:col-span-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-200">
                    {lang === 'en' ? 'Final Semester Examination' : 'ফাইনাল সেমিস্টার পরীক্ষা (৪৫)'}
                  </span>
                  <span className="font-mono font-extrabold text-questLime">{finalScore} / 45</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="45"
                  step="1"
                  value={finalScore}
                  onChange={(e) => setFinalScore(parseInt(e.target.value))}
                  className="w-full accent-[#A3F36B] cursor-pointer"
                />
                <span className="text-[10px] text-slate-400 block">Central university final exam (14th week)</span>
              </div>
            </div>
          </div>

          {/* Section 3: Freshers Mode A Admission Waiver Awareness */}
          <div className="p-6 rounded-game-2xl bg-slateSurface border border-slateSurface-border shadow-surface-elevated space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-1 rounded bg-amber-500/20 text-amber-400">
                <GraduationCap className="w-4 h-4" />
              </span>
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-200">
                {lang === 'en' ? 'Mode A Freshers: SSC & HSC Admission Waiver Checker' : 'ভর্তি মেধা ওয়েভার ক্যালকুলেটর (এসএসসি ও এইচএসসি)'}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-game-lg bg-midnight/70 border border-slate-700/80 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-200">SSC GPA:</span>
                  <span className="font-mono font-extrabold text-questLime">{sscGpa.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="3.0"
                  max="5.0"
                  step="0.05"
                  value={sscGpa}
                  onChange={(e) => setSscGpa(parseFloat(e.target.value))}
                  className="w-full accent-[#A3F36B] cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-game-lg bg-midnight/70 border border-slate-700/80 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-200">HSC GPA:</span>
                  <span className="font-mono font-extrabold text-questLime">{hscGpa.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="3.0"
                  max="5.0"
                  step="0.05"
                  value={hscGpa}
                  onChange={(e) => setHscGpa(parseFloat(e.target.value))}
                  className="w-full accent-[#A3F36B] cursor-pointer"
                />
              </div>
            </div>

            {/* Admission Waiver Policy Guidance */}
            <div className="p-4 rounded-game-lg bg-[#142336] border border-slate-700 text-xs space-y-2">
              <div className="flex items-center gap-2 font-bold text-slate-200">
                <Info className="w-4 h-4 text-discoveryBlue" />
                <span>
                  {sscGpa >= 5.0 && hscGpa >= 5.0
                    ? (lang === 'en' ? 'Golden GPA 5.0 in both SSC & HSC Detected!' : 'উভয় পরীক্ষায় জিপিএ ৫.০০ শনাক্ত হয়েছে!')
                    : (lang === 'en' ? 'Admission Waiver Bracket Evaluation' : 'ভর্তি ওয়েভার বিবেচনা')}
                </span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                {lang === 'en'
                  ? 'DIU provides substantial merit scholarships for outstanding board exam achievements (including up to 100% tuition waiver for Golden GPA 5.0 in both SSC and HSC, subject to department seat quota and official university admission circulars).'
                  : 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি এসএসসি ও এইচএসসিতে জিপিএ ৫.০০ প্রাপ্ত মেধাবী শিক্ষার্থীদের আকর্ষণীয় টিউশন ফি ওয়েভার প্রদান করে থাকে (কোটা ও নীতিমালা সাপেক্ষে)।'}
              </p>
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Strictly sourced from DIU Admission Regulations</span>
                <a
                  href="https://admission.daffodilvarsity.edu.bd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-discoveryBlue hover:underline flex items-center gap-1"
                >
                  <span>Official Admission Waiver Policy</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
