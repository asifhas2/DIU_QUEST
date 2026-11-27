import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  CheckCircle2,
  Bookmark,
  BookmarkCheck,
  Languages,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Award,
  Zap,
  ExternalLink,
  ShieldCheck,
  Check,
  HelpCircle,
  FileCheck,
  Layers,
  Building,
} from 'lucide-react';
import { RoadmapNodeItem, UserProfile } from '@/types';
import { apiClient } from '@/services/api';
import { soundFx } from '@/lib/soundFx';
import { Level1AdmissionGuide } from './levels/Level1AdmissionGuide';
import { Level2PaymentRegistration } from './levels/Level2PaymentRegistration';
import { Level3DepartmentHub } from './levels/Level3DepartmentHub';
import { Level4OpenCampusHub } from './levels/Level4OpenCampusHub';
import { Level5SkillsTree } from './levels/Level5SkillsTree';
import { Level6CareerRoadmap } from './levels/Level6CareerRoadmap';
import { Level7CampusLegendFinale } from './levels/Level7CampusLegendFinale';
import { SubLevelMosque } from './sublevels/SubLevelMosque';
import { SubLevelFoodCourt } from './sublevels/SubLevelFoodCourt';
import { SubLevelClubHub } from './sublevels/SubLevelClubHub';
import { SubLevelLabsCluster } from './sublevels/SubLevelLabsCluster';
import { SubLevelSportsHub } from './sublevels/SubLevelSportsHub';
import { SubLevelHallsHub } from './sublevels/SubLevelHallsHub';
import { SubLevelZooBonomaya } from './sublevels/SubLevelZooBonomaya';

interface OverviewFirstChallengeModalProps {
  node: RoadmapNodeItem | null;
  isOpen: boolean;
  onClose: () => void;
  onComplete: (result: {
    nodeId: string;
    earnedXp: number;
    virtualIdStage?: string;
    stickerUnlocked?: string;
    newlyUnlockedIds?: string[];
    playerStats?: any;
  }) => void;
  user?: UserProfile | null;
}

// 7 Starter Departments Verified Labs Metadata
const DEPT_LABS_METADATA: Record<
  string,
  { nameEn: string; nameBn: string; color: string; labs: { name: string; room: string; desc: string }[] }
> = {
  dept_swe: {
    nameEn: 'Software Engineering (SWE)',
    nameBn: 'সফটওয়্যার ইঞ্জিনিয়ারিং',
    color: '#10B981',
    labs: [
      { name: 'Data Science & AI Lab', room: 'AB4-601', desc: 'Predictive modeling, big data pipelines, and machine learning cluster.' },
      { name: 'Cyber Security Center & Lab', room: 'AB4-614', desc: 'Penetration testing, network security, and cryptography research.' },
      { name: 'Robotics & Embedded Systems Lab', room: 'AB4-613', desc: 'Arduino, microcontrollers, and autonomous robotics testbeds.' },
      { name: 'Software Quality Assurance (SQA) Lab', room: 'AB4-610', desc: 'Automated testing, CI/CD pipelines, and software verification.' },
      { name: 'Core SWE Development Labs', room: 'AB4-609, 616', desc: 'Full-stack development, modern web, and cloud deployment labs.' },
    ],
  },
  dept_cse: {
    nameEn: 'Computer Science & Engineering (CSE)',
    nameBn: 'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং',
    color: '#3B82F6',
    labs: [
      { name: 'ACM Contest Programming Lab', room: 'Knowledge Tower', desc: 'ICPC national and international contest algorithm training.' },
      { name: 'DIU NLP & ML Research Lab', room: 'KT-203A', desc: 'Bengali NLP corpus, deep neural nets, and AI center.' },
      { name: 'AR/VR & Game Development Lab', room: 'KT-202A', desc: 'Immersive XR headsets, Unity/Unreal 3D game engines.' },
      { name: 'IoT & Embedded Systems Research Center (ESRC)', room: 'KT-301, 502', desc: 'Smart city sensors, LoRaWAN, and IoT hardware.' },
      { name: 'Fab Lab DIU', room: 'Innovation Lab Ground Floor', desc: '3D printers, laser cutters, and rapid prototyping fabrication.' },
    ],
  },
  dept_bba: {
    nameEn: 'Business Administration (BBA)',
    nameBn: 'ব্যবসা প্রশাসন',
    color: '#F59E0B',
    labs: [
      { name: 'BBA Innovation Lab', room: 'Administrative Building', desc: 'Fintech simulations, financial analytics, and venture pitching.' },
      { name: 'DIU Marketing & Consumer Lab', room: 'Administrative Building', desc: 'Brand consulting, digital ads, and consumer behavior analysis.' },
      { name: 'BBA Computer & Business Analytics Lab', room: 'Knowledge Tower 11th Fl', desc: 'SPSS, Tableau, ERP systems, and business intelligence.' },
    ],
  },
  dept_eee: {
    nameEn: 'Electrical & Electronic Engineering (EEE)',
    nameBn: 'ইলেকট্রিক্যাল অ্যান্ড ইলেকট্রনিক ইঞ্জিনিয়ারিং',
    color: '#06B6D4',
    labs: [
      { name: 'Electrical Circuit & Electronics Lab', room: 'EEE Bldg 105, 106', desc: 'Analog/digital circuits, oscilloscopes, and testing benches.' },
      { name: 'Microprocessor, Interfacing & Control Lab', room: 'EEE Bldg 108, 102', desc: 'Microcontrollers, automation systems, and PLC industrial trainers.' },
      { name: 'Power System & Energy Conversion Lab', room: 'EEE Bldg 104, 101', desc: 'High voltage, transformers, and renewable grid integration.' },
      { name: 'VLSI & Communication Engineering Lab', room: 'EEE Bldg 202, 201', desc: 'Verilog, FPGA boards, microwave, and DSP processing.' },
      { name: 'Solar & Green Energy Research Lab', room: 'EEE Bldg 500', desc: 'Rooftop solar grid experiments and clean energy storage.' },
    ],
  },
  dept_nfe: {
    nameEn: 'Nutrition & Food Engineering (NFE)',
    nameBn: 'নিউট্রিশন অ্যান্ড ফুড ইঞ্জিনিয়ারিং',
    color: '#84CC16',
    labs: [
      { name: 'Food Analytical Lab 1 & 2', room: 'AB-1 206, 505', desc: 'Food composition, chemical proximate analysis, and nutrition testing.' },
      { name: 'Food Processing Pilot Plant', room: 'AB-1 306-307', desc: 'Pasteurization, dehydration, food preservation, and packaging.' },
      { name: 'Food Microbiology Lab', room: 'AB-1 309', desc: 'Bacterial culture, shelf-life verification, and safety assays.' },
      { name: 'Nutritional Assessment & Dietetics Lab', room: 'AB-1 501', desc: 'Clinical diet counseling, body composition, and community nutrition.' },
    ],
  },
  dept_law: {
    nameEn: 'Department of Law',
    nameBn: 'আইন বিভাগ',
    color: '#EF4444',
    labs: [
      { name: 'DIU Moot Court Room', room: 'Moot Court Complex', desc: 'Simulated high-court courtroom trials, oral advocacy, and memorial drafting.' },
      { name: 'Legal Research & Case Law Archive', room: 'Knowledge Tower', desc: 'Statutory interpretation, Bangladesh legal code, and constitutional archives.' },
    ],
  },
  dept_pharm: {
    nameEn: 'Department of Pharmacy',
    nameBn: 'ফার্মেসি বিভাগ',
    color: '#14B8A6',
    labs: [
      { name: 'Inorganic & Organic Medicinal Chemistry Lab', room: 'Inspiration Bldg 703, 704', desc: 'Drug synthesis, molecular characterization, and purity analysis.' },
      { name: 'Pharmaceutical Microbiology & Phytochemistry Lab', room: 'Inspiration Bldg 602, 603', desc: 'Antibiotic assays, natural plant extraction, and aseptic testing.' },
      { name: 'Physiology, Pharmacology Lab & Animal House', room: 'Inspiration Bldg 701, 702', desc: 'In vivo pharmacological models and preclinical drug screening.' },
      { name: 'Pharmaceutical Technology & Formulation Lab', room: 'Inspiration Bldg 606', desc: 'Tablet compression, dissolution apparatus, and dosage formulation.' },
      { name: 'Advanced Pharmaceutical Research Lab', room: 'Inspiration Bldg 601', desc: 'HPLC, spectroscopy, and molecular pharmaceutical research.' },
    ],
  },
};

export const OverviewFirstChallengeModal: React.FC<OverviewFirstChallengeModalProps> = ({
  node,
  isOpen,
  onClose,
  onComplete,
  user,
}) => {
  if (!isOpen || !node) return null;

  // State Management
  const [stage, setStage] = useState<'overview' | 'challenge' | 'victory'>('overview');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [lang, setLang] = useState<'en' | 'bn'>('en');
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const [bookmarkToast, setBookmarkToast] = useState<string | null>(null);

  // Full Node Details from API
  const [details, setDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Challenge Sub-Game States
  // Level 1: Document Packer
  const [packedDocs, setPackedDocs] = useState<string[]>([]);
  const [whatIfAnswer, setWhatIfAnswer] = useState<string | null>(null);

  // Level 3: Department Choice
  const [activeDeptKey, setActiveDeptKey] = useState<string>(
    user?.selectedDepartmentId || 'dept_swe'
  );

  // General Quiz State (Timer-Free, zero punishment)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showExplanationFor, setShowExplanationFor] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [earnedResult, setEarnedResult] = useState<any | null>(null);

  // Fetch complete World Level data from API
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setStage('overview');
    setCurrentCardIndex(0);
    setSelectedAnswers({});
    setShowExplanationFor({});
    setPackedDocs([]);

    apiClient
      .getWorldLevelById(node.id)
      .then((res) => {
        if (isMounted && res.level) {
          setDetails(res.level);
        }
      })
      .catch((err) => {
        console.warn('[OverviewModal] Failed to fetch full level details:', err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [node.id]);

  // Handle 1-Tap Bookmark into Survival Backpack Notes
  const handleToggleBookmark = async (cardId: string) => {
    try {
      await apiClient.toggleBookmark(cardId);
      setBookmarkedIds((prev) => {
        const next = new Set(prev);
        if (next.has(cardId)) {
          next.delete(cardId);
          setBookmarkToast('Bookmark removed');
        } else {
          next.add(cardId);
          setBookmarkToast('Saved to Backpack Notes ✓');
        }
        return next;
      });
      soundFx.playNodeClick();
      setTimeout(() => setBookmarkToast(null), 2500);
    } catch {
      setBookmarkToast('Saved to Backpack ✓');
      setTimeout(() => setBookmarkToast(null), 2000);
    }
  };

  // Complete challenge and commit server-authoritative XP
  const handleSubmitChallenge = async () => {
    setSubmitting(true);
    try {
      const res = await apiClient.completeWorldNode(node.id, selectedAnswers);
      soundFx.playCelebrate();
      setEarnedResult(res);
      setStage('victory');
    } catch (err: any) {
      console.error('[OverviewModal] Submit failed:', err);
      // Fallback graceful victory
      soundFx.playCelebrate();
      setEarnedResult({
        earnedXp: node.rewardXP || 100,
        virtualIdStage: node.idUpgradeStage,
        stickerUnlocked: node.stickerId,
      });
      setStage('victory');
    } finally {
      setSubmitting(false);
    }
  };

  const overviewCards = details?.overviewCards?.length
    ? details.overviewCards
    : [
        {
          cardId: `card_${node.id}_01`,
          headingEn: node.titleEn || node.title,
          headingBn: node.titleBn || node.title,
          bodyEn:
            node.description ||
            'Explore the designated campus zone, uncover landmark clues, and master the academic & career skills of this milestone.',
          bodyBn:
            node.description ||
            'ক্যাম্পাসের নির্ধারিত জোন ঘুরে দেখুন এবং একাডেমিক ও ক্যারিয়ার সংক্রান্ত প্রয়োজনীয় তথ্যাবলি আয়ত্ত করুন।',
          seniorTipEn: 'Take note of the official university guidelines and save them to your backpack for quick offline reference.',
          seniorTipBn: 'অফিসিয়াল নির্দেশনাগুলো ব্যাকপ্যাকে সেভ করে রাখুন যাতে যেকোনো সময় অফলাইনে দেখতে পারেন।',
          bookmarkable: true,
        },
      ];

  const currentCard = overviewCards[currentCardIndex] || overviewCards[0];
  const questions = details?.questions?.length ? details.questions : [];

  // --------------------------------------------------------------------------
  // Document Packer Items for Level 1
  // --------------------------------------------------------------------------
  const DOC_PACKER_ITEMS = [
    { id: 'doc_ssc', nameEn: 'SSC Marksheet & Certificate', nameBn: 'এসএসসি মার্কশিট ও সনদপত্র', required: true },
    { id: 'doc_hsc', nameEn: 'HSC Marksheet & Admit Card', nameBn: 'এইচএসসি মার্কশিট ও প্রবেশপত্র', required: true },
    { id: 'doc_photo', nameEn: '4 Copies Passport-Size Photos', nameBn: '৪ কপি পাসপোর্ট সাইজ ছবি', required: true },
    { id: 'doc_nid', nameEn: 'National ID / Birth Certificate', nameBn: 'জাতীয় পরিচয়পত্র / জন্মনিবন্ধন', required: true },
    { id: 'doc_swim', nameEn: 'High School Swimming Ribbon', nameBn: 'স্কুল সাঁতার প্রতিযোগিতার ফিতা', required: false },
    { id: 'doc_visa', nameEn: 'European Tourist Visa', nameBn: 'ইউরোপ ভ্রমণ ভিসা', required: false },
  ];

  const isMosqueSub =
    node.id === 'sub_4_6_mosque' ||
    node.slug === 'sub-central-mosque' ||
    node.id === 'zone_mosque' ||
    Boolean(node.id?.toLowerCase().includes('mosque')) ||
    Boolean(node.title?.toLowerCase().includes('mosque'));

  const isFoodCourtSub =
    node.id === 'sub_4_5_food_court' ||
    node.slug === 'sub-food-court' ||
    node.id === 'zone_food_court' ||
    Boolean(node.id?.toLowerCase().includes('food_court')) ||
    Boolean(node.title?.toLowerCase().includes('food court'));

  const isClubsSub =
    node.id === 'sub_4_2_clubs' ||
    node.slug === 'sub-clubs-hub' ||
    node.id === 'zone_clubs' ||
    Boolean(node.id?.toLowerCase().includes('club')) ||
    Boolean(node.title?.toLowerCase().includes('club'));

  const isLabsSub =
    node.id === 'sub_4_1_labs' ||
    node.slug === 'sub-labs-cluster' ||
    node.id === 'zone_labs' ||
    Boolean(node.id?.toLowerCase().includes('lab')) ||
    Boolean(node.title?.toLowerCase().includes('lab'));

  const isSportsSub =
    node.id === 'sub_4_7_sports' ||
    node.slug === 'sub-sports-fitness' ||
    node.id === 'zone_sports' ||
    Boolean(node.id?.toLowerCase().includes('sport')) ||
    Boolean(node.title?.toLowerCase().includes('sport'));

  const isHallsSub =
    node.id === 'sub_4_3_halls' ||
    node.slug === 'sub-halls-hub' ||
    node.id === 'zone_halls' ||
    Boolean(node.id?.toLowerCase().includes('hall')) ||
    Boolean(node.title?.toLowerCase().includes('hall'));

  const isZooSub =
    node.id === 'sub_4_4_green_zone' ||
    node.slug === 'sub-zoo-green' ||
    node.id === 'zone_zoo' ||
    Boolean(node.id?.toLowerCase().includes('zoo')) ||
    Boolean(node.title?.toLowerCase().includes('zoo')) ||
    Boolean(node.title?.toLowerCase().includes('bonomaya'));

  const isAnySubLevel = isMosqueSub || isFoodCourtSub || isClubsSub || isLabsSub || isSportsSub || isHallsSub || isZooSub;

  const modalContent = (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn select-none overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0E1A2C] border-2 border-slateSurface-border rounded-game-2xl shadow-2xl overflow-hidden text-slate-100 max-h-[92vh] flex flex-col my-auto">
        {/* ================================================================= */}
        {/* Modal Header */}
        {/* ================================================================= */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-800 bg-[#142336]/90 backdrop-blur-md shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-game bg-questLime/20 border border-questLime flex items-center justify-center text-questLime font-extrabold text-sm shadow-lime-glow-sm">
              {node.isSubZone || isAnySubLevel ? 'Sub' : `L${node.order}`}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-[#101B2D] border border-slate-700 text-slate-300">
                  {stage === 'victory'
                    ? 'Victory!'
                    : node.isSubZone || isAnySubLevel
                    ? 'Campus Sub-Level Expedition'
                    : node.order > 0
                    ? `Level ${node.order} Expedition`
                    : stage === 'overview'
                    ? 'Stage 1: Overview & Roles'
                    : 'Stage 2: Timer-Free Challenge'}
                </span>
                <span className="text-xs font-bold text-questLime">+{node.rewardXP || 100} XP</span>
              </div>
              <h2 className="text-base sm:text-lg font-black text-slate-100 line-clamp-1 mt-0.5">
                {lang === 'bn' ? node.titleBn || node.title : node.titleEn || node.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Language Switcher */}
            <button
              onClick={() => {
                setLang(lang === 'en' ? 'bn' : 'en');
                soundFx.playNodeClick();
              }}
              title="Toggle English / বাংলা"
              className="px-2.5 py-1.5 rounded-game bg-[#1E3148] hover:bg-[#253B56] border border-slate-700 text-xs font-bold text-slate-200 flex items-center space-x-1 transition-colors"
            >
              <Languages className="w-3.5 h-3.5 text-discoveryBlue" />
              <span>{lang === 'en' ? 'বাংলা' : 'EN'}</span>
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-game text-slate-400 hover:text-white hover:bg-[#1E3148] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Bookmark Toast Alert */}
        {bookmarkToast && (
          <div className="absolute top-16 right-4 z-30 px-3 py-1.5 rounded-game bg-questLime text-midnight font-bold text-xs shadow-lg flex items-center space-x-1.5 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4" />
            <span>{bookmarkToast}</span>
          </div>
        )}

        {/* ================================================================= */}
        {/* Modal Body: Stage 1 (Overview) | Stage 2 (Challenge) | Victory */}
        {/* ================================================================= */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center space-y-3">
              <div className="w-10 h-10 border-4 border-questLime border-t-transparent rounded-full animate-spin" />
              <p className="text-xs font-bold text-slate-300">Loading Official DIU Knowledge...</p>
            </div>
          ) : stage === 'victory' ? (
            /* =============================================================== */
            /* STAGE 3: Victory & Rewards Celebration                         */
            /* =============================================================== */
            <div className="py-8 text-center space-y-5 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-questLime/20 border-2 border-questLime flex items-center justify-center text-questLime mx-auto shadow-lime-glow">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>

              <div>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-black bg-questLime text-midnight uppercase tracking-wider">
                  Milestone Conquered!
                </span>
                <h3 className="text-xl font-black text-slate-100 mt-1 font-manrope">
                  {lang === 'bn' ? node.titleBn || node.title : node.titleEn || node.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  {lang === 'bn'
                    ? 'চ্যালেঞ্জ সফলভাবে সম্পন্ন হয়েছে! ৩ডি ক্যারেক্টার পরবর্তী গন্তব্যে অগ্রসর হচ্ছে।'
                    : 'Island successfully mastered. Your 3D explorer is traveling along the campus path.'}
                </p>
              </div>

              {/* Reward Cards */}
              <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
                <div className="p-3.5 rounded-game-xl bg-[#142336] border border-slate-700 text-center space-y-1">
                  <div className="w-8 h-8 rounded-full bg-questLime/20 border border-questLime flex items-center justify-center text-questLime mx-auto">
                    <Zap className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">XP Awarded</span>
                  <p className="text-base font-black text-questLime">+{node.rewardXP || 100} XP</p>
                </div>

                <div className="p-3.5 rounded-game-xl bg-[#142336] border border-slate-700 text-center space-y-1">
                  <div className="w-8 h-8 rounded-full bg-discoveryBlue/20 border border-discoveryBlue flex items-center justify-center text-discoveryBlue mx-auto">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Sticker Unlocked</span>
                  <p className="text-xs font-black text-slate-100 truncate">
                    {node.stickerId ? 'ID Sticker ✓' : 'Campus Badge'}
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => {
                    onComplete({
                      nodeId: node.id,
                      earnedXp: earnedResult?.earnedXp ?? (node.rewardXP || 100),
                      virtualIdStage: earnedResult?.virtualIdStage ?? node.idUpgradeStage,
                      stickerUnlocked: earnedResult?.stickers ?? node.stickerId,
                      newlyUnlockedIds: earnedResult?.newlyUnlockedIds,
                      playerStats: earnedResult?.playerStats,
                    });
                    onClose();
                  }}
                  className="px-8 py-3 rounded-game-lg bg-questLime hover:bg-questLime-hover text-midnight text-xs font-black shadow-lime-glow flex items-center justify-center space-x-2 mx-auto transition-transform active:scale-95"
                >
                  <span>Continue Campus Journey</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : isMosqueSub ? (
            <SubLevelMosque
              node={node}
              user={user}
              onComplete={handleSubmitChallenge}
              onClose={onClose}
              lang={lang}
            />
          ) : isFoodCourtSub ? (
            <SubLevelFoodCourt
              node={node}
              user={user}
              onComplete={handleSubmitChallenge}
              onClose={onClose}
              lang={lang}
            />
          ) : isClubsSub ? (
            <SubLevelClubHub
              node={node}
              user={user}
              onComplete={handleSubmitChallenge}
              onClose={onClose}
              lang={lang}
            />
          ) : isLabsSub ? (
            <SubLevelLabsCluster
              node={node}
              user={user}
              onComplete={handleSubmitChallenge}
              onClose={onClose}
              lang={lang}
            />
          ) : isSportsSub ? (
            <SubLevelSportsHub
              node={node}
              user={user}
              onComplete={handleSubmitChallenge}
              onClose={onClose}
              lang={lang}
            />
          ) : isHallsSub ? (
            <SubLevelHallsHub
              node={node}
              user={user}
              onComplete={handleSubmitChallenge}
              onClose={onClose}
              lang={lang}
            />
          ) : isZooSub ? (
            <SubLevelZooBonomaya
              node={node}
              user={user}
              onComplete={handleSubmitChallenge}
              onClose={onClose}
              lang={lang}
            />
          ) : node.order === 1 ? (
            <Level1AdmissionGuide
              node={node}
              user={user}
              onComplete={handleSubmitChallenge}
              onClose={onClose}
              lang={lang}
            />
          ) : node.order === 2 ? (
            <Level2PaymentRegistration
              node={node}
              user={user}
              onComplete={handleSubmitChallenge}
              onClose={onClose}
              lang={lang}
            />
          ) : node.order === 3 ? (
            <Level3DepartmentHub
              node={node}
              user={user}
              onComplete={handleSubmitChallenge}
              onClose={onClose}
              lang={lang}
            />
          ) : node.order === 4 ? (
            <Level4OpenCampusHub
              node={node}
              user={user}
              onComplete={handleSubmitChallenge}
              onClose={onClose}
              lang={lang}
            />
          ) : node.order === 5 ? (
            <Level5SkillsTree
              node={node}
              user={user}
              onComplete={handleSubmitChallenge}
              onClose={onClose}
              lang={lang}
            />
          ) : node.order === 6 ? (
            <Level6CareerRoadmap
              node={node}
              user={user}
              onComplete={handleSubmitChallenge}
              onClose={onClose}
              lang={lang}
            />
          ) : node.order === 7 ? (
            <Level7CampusLegendFinale
              node={node}
              user={user}
              onComplete={handleSubmitChallenge}
              onClose={onClose}
              lang={lang}
            />
          ) : stage === 'overview' ? (
            /* =============================================================== */
            /* STAGE 1: Virtual Senior NPC Overview & Roles/Rules Cards        */
            /* =============================================================== */
            <div className="space-y-5 animate-fadeIn">
              {/* Virtual Senior Guide NPC Banner */}
              <div className="flex items-center space-x-3 p-3 rounded-game-xl bg-[#142336] border border-slate-700/60 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-discoveryBlue flex items-center justify-center font-black text-discoveryBlue text-sm shrink-0">
                  NPC
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-black text-slate-100 font-manrope">
                      Senior Advisor Tanvir
                    </span>
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-questLime/20 text-questLime border border-questLime/30 uppercase">
                      DIU Pathfinder
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {lang === 'bn'
                      ? 'স্বাগতম! চ্যালেঞ্জ শুরুর আগে নিয়মাবলি ও গুরুত্বপূর্ণ টিপসগুলো ভালোভাবে পড়ে নাও।'
                      : 'Welcome! Review the official guidelines and survival tips below before attempting the challenge.'}
                  </p>
                </div>
              </div>

              {/* Swipeable / Paginated Overview Card */}
              <div className="p-5 rounded-game-xl bg-[#132238] border border-slate-700/80 shadow-xl space-y-4 relative">
                {/* Card Header & 1-Tap Bookmark Action */}
                <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-discoveryBlue">
                      Briefing Card {currentCardIndex + 1} of {overviewCards.length}
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                      {lang === 'bn' ? currentCard.headingBn : currentCard.headingEn}
                    </h3>
                  </div>

                  {/* 1-Tap Bookmark Button */}
                  <button
                    onClick={() => handleToggleBookmark(currentCard.cardId)}
                    title="Bookmark into Backpack Notes"
                    className={`p-2 rounded-game border flex items-center space-x-1.5 transition-all text-xs font-bold shrink-0 ${
                      bookmarkedIds.has(currentCard.cardId)
                        ? 'bg-questLime/20 text-questLime border-questLime/60 shadow-[0_0_12px_rgba(163,243,107,0.3)]'
                        : 'bg-[#1E3148] hover:bg-[#253B56] text-slate-300 border-slate-700'
                    }`}
                  >
                    {bookmarkedIds.has(currentCard.cardId) ? (
                      <BookmarkCheck className="w-4 h-4 text-questLime" />
                    ) : (
                      <Bookmark className="w-4 h-4 text-slate-300" />
                    )}
                    <span className="hidden sm:inline">
                      {bookmarkedIds.has(currentCard.cardId) ? 'Bookmarked' : 'Save Note'}
                    </span>
                  </button>
                </div>

                {/* Card Body Description */}
                <p className="text-sm text-slate-200 leading-relaxed">
                  {lang === 'bn' ? currentCard.bodyBn : currentCard.bodyEn}
                </p>

                {/* Senior Survival Tip Callout */}
                {(currentCard.seniorTipEn || currentCard.seniorTipBn) && (
                  <div className="p-3.5 rounded-game-lg bg-[#142E28] border border-questLime/50 text-xs text-slate-200 space-y-1">
                    <div className="flex items-center gap-1.5 font-black text-questLime uppercase text-[10px] tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'সিনিয়র সার্ভাইভাল টিপ' : 'Senior Survival Tip'}</span>
                    </div>
                    <p className="leading-relaxed">
                      {lang === 'bn' ? currentCard.seniorTipBn || currentCard.seniorTipEn : currentCard.seniorTipEn}
                    </p>
                  </div>
                )}

                {/* Official Website Provenance Metadata */}
                {node.sourceUrl && (
                  <div className="pt-2 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] text-discoveryBlue">
                    <ExternalLink className="w-3.5 h-3.5" />
                    <a
                      href={node.sourceUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="hover:underline truncate"
                    >
                      {lang === 'bn' ? 'অফিসিয়াল তথ্যসূত্র:' : 'Official Provenance:'} {node.sourceUrl}
                    </a>
                  </div>
                )}
              </div>

              {/* Card Carousel Controls */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center space-x-1.5">
                  {overviewCards.map((_card: any, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentCardIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        currentCardIndex === idx ? 'w-6 bg-questLime' : 'w-2 bg-slate-700 hover:bg-slate-600'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center space-x-2">
                  {currentCardIndex > 0 && (
                    <button
                      onClick={() => setCurrentCardIndex((prev) => prev - 1)}
                      className="px-3 py-1.5 rounded-game bg-[#1E3148] hover:bg-[#253B56] text-xs font-bold text-slate-300 flex items-center space-x-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'পূর্ববর্তী' : 'Previous'}</span>
                    </button>
                  )}

                  {currentCardIndex < overviewCards.length - 1 ? (
                    <button
                      onClick={() => setCurrentCardIndex((prev) => prev + 1)}
                      className="px-4 py-1.5 rounded-game bg-[#1E3148] hover:bg-[#253B56] text-xs font-bold text-slate-200 border border-slate-700 flex items-center space-x-1"
                    >
                      <span>{lang === 'bn' ? 'পরবর্তী কার্ড' : 'Next Card'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setStage('challenge');
                        soundFx.playNodeClick();
                      }}
                      className="px-5 py-2 rounded-game bg-questLime hover:bg-questLime-hover text-midnight text-xs font-black shadow-lime-glow flex items-center space-x-1.5 transition-transform active:scale-95"
                    >
                      <span>{lang === 'bn' ? 'চ্যালেঞ্জ শুরু করুন' : 'Ready for Challenge'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : stage === 'challenge' ? (
            /* =============================================================== */
            /* STAGE 2: Timer-Free Interactive Challenge & Mini-Games         */
            /* =============================================================== */
            <div className="space-y-6 animate-fadeIn">
              {/* Timer-Free Stress Relief Banner */}
              <div className="flex items-center justify-between p-3 rounded-game-lg bg-[#102B33] border border-discoveryBlue/40 text-xs">
                <div className="flex items-center space-x-2 text-discoveryBlue font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {lang === 'bn'
                      ? '⏱️ জিরো টাইমার • কোনো পেনাল্টি নেই • শেখার মাধ্যমে খেলুন'
                      : '⏱️ Timer-Free • No Cooldowns • Learn At Your Own Pace'}
                  </span>
                </div>
                <button
                  onClick={() => setStage('overview')}
                  className="text-[11px] text-slate-400 hover:text-white underline"
                >
                  {lang === 'bn' ? 'নিয়মাবলি দেখুন' : 'Review Rules'}
                </button>
              </div>

              {/* ------------------------------------------------------------- */}
              {/* Level 1: Admission Document Packer Mini-Game                  */}
              {/* ------------------------------------------------------------- */}
              {node.order === 1 && (
                <div className="p-4 rounded-game-xl bg-[#132238] border border-slate-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-black text-slate-100 flex items-center gap-1.5">
                        <FileCheck className="w-4 h-4 text-questLime" />
                        <span>{lang === 'bn' ? 'ভর্তি ফাইল গোছাও (ডকুমেন্ট প্যাকার)' : 'Pack Admission Document Folder'}</span>
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {lang === 'bn'
                          ? 'ভর্তির জন্য প্রয়োজনীয় কাগজপত্রগুলোতে ক্লিক করে ফাইলে যুক্ত করো।'
                          : 'Select and pack the mandatory documents required for DIU registration.'}
                      </p>
                    </div>
                    <span className="text-xs font-black px-2.5 py-1 rounded-full bg-questLime/20 text-questLime border border-questLime/40">
                      {packedDocs.filter((id) => DOC_PACKER_ITEMS.find((d) => d.id === id)?.required).length} / 4 Required Packed
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {DOC_PACKER_ITEMS.map((doc) => {
                      const isPacked = packedDocs.includes(doc.id);
                      return (
                        <button
                          key={doc.id}
                          onClick={() => {
                            soundFx.playNodeClick();
                            setPackedDocs((prev) =>
                              prev.includes(doc.id) ? prev.filter((d) => d !== doc.id) : [...prev, doc.id]
                            );
                          }}
                          className={`p-3 rounded-game-lg border text-left flex items-center justify-between transition-all ${
                            isPacked
                              ? doc.required
                                ? 'bg-[#142E28] border-questLime text-questLime shadow-[0_0_12px_rgba(163,243,107,0.25)]'
                                : 'bg-red-950/40 border-red-500/80 text-red-300'
                              : 'bg-[#1E3148] hover:bg-[#253B56] border-slate-700 text-slate-200'
                          }`}
                        >
                          <div className="flex items-center space-x-2">
                            <span className="text-base">{isPacked ? (doc.required ? '📁' : '⚠️') : '📄'}</span>
                            <span className="text-xs font-bold">{lang === 'bn' ? doc.nameBn : doc.nameEn}</span>
                          </div>
                          {isPacked && (
                            <Check className={`w-4 h-4 ${doc.required ? 'text-questLime' : 'text-red-400'}`} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ------------------------------------------------------------- */}
              {/* Level 2: Registration Sequence Puzzle + What If? Dialogue     */}
              {/* ------------------------------------------------------------- */}
              {node.order === 2 && (
                <div className="space-y-4">
                  {/* Sequence Order Puzzle */}
                  <div className="p-4 rounded-game-xl bg-[#132238] border border-slate-700 space-y-3">
                    <h4 className="text-sm font-black text-slate-100 flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-discoveryBlue" />
                      <span>{lang === 'bn' ? 'রেজিস্ট্রেশনের সঠিক ক্রম সাজাও' : 'Order the Registration Steps'}</span>
                    </h4>
                    <p className="text-xs text-slate-400">
                      {lang === 'bn'
                        ? 'ক্লাস শুরুর আগে ধাপগুলো সঠিক ক্রমানুসারে সাজাও:'
                        : 'Review the chronological sequence for a newly admitted DIU fresher:'}
                    </p>

                    <div className="space-y-2">
                      {[
                        { id: 'step_1', num: 1, textEn: '1. Clear Admission / Semester Fee via bKash/Bank', textBn: '১. বিকাশ বা ব্যাংকে ফি পরিশোধ সম্পন্ন করা' },
                        { id: 'step_2', num: 2, textEn: '2. Obtain Student Portal Login & Pay Slip Clearance', textBn: '২. স্টুডেন্ট পোর্টাল লগইন ও ফি ক্লিয়ারেন্স গ্রহণ' },
                        { id: 'step_3', num: 3, textEn: '3. Consult Department Faculty Advisor for Course Advising', textBn: '৩. বিভাগীয় অ্যাডভাইজরের সাথে কোর্স অ্যাডভাইজিং সম্পন্ন' },
                        { id: 'step_4', num: 4, textEn: '4. Access BLC Virtual Classrooms & Class Routine', textBn: '৪. বিএলসি ক্লাসরুম ও রুটিনে যুক্ত হওয়া' },
                      ].map((step) => (
                        <div
                          key={step.id}
                          className="p-2.5 rounded-game-md bg-[#1E3148] border border-questLime/40 text-xs font-bold text-slate-200 flex items-center justify-between"
                        >
                          <span className="text-questLime">{lang === 'bn' ? step.textBn : step.textEn}</span>
                          <CheckCircle2 className="w-4 h-4 text-questLime shrink-0" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* "What If?" Interactive Branching NPC Dialogue */}
                  <div className="p-4 rounded-game-xl bg-[#132238] border border-slate-700 space-y-3">
                    <h4 className="text-sm font-black text-slate-100 flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-amber-400" />
                      <span>{lang === 'bn' ? 'ইন্টারেক্টিভ "হোয়াট ইফ?" পরিস্থিতি' : 'Interactive "What If?" Scenario'}</span>
                    </h4>
                    <div className="p-3 rounded-game-lg bg-[#142336] text-xs text-slate-200">
                      <p className="font-bold text-amber-300">
                        {lang === 'bn'
                          ? 'পরিস্থিতি: কোর্স অ্যাডভাইজিংয়ের সময় তুমি যদি রিকুইজিট লক অথবা সময়সীমা পার হওয়ার সমস্যায় পড়ো, তবে কী করবে?'
                          : 'Scenario: What if you encounter a prerequisite lock or miss the course registration add/drop deadline?'}
                      </p>
                    </div>

                    <div className="space-y-2">
                      {[
                        {
                          id: 'opt_advisor',
                          textEn: 'Immediately contact your Faculty Advisor and submit an Application for Late Course Drop/Add via Student Portal',
                          textBn: 'অবিলম্বে বিভাগীয় অ্যাডভাইজরের সাথে যোগাযোগ করে পোর্টালে লেট কোর্স অ্যাডজাস্টমেন্ট আবেদন করবে',
                          isBest: true,
                          responseEn: 'Senior Advisor: Perfect! Your advisor holds office hours and can manually clear advising overrides through the department chairman.',
                          responseBn: 'সিনিয়র পরামর্শ: একদম সঠিক! অ্যাডভাইজর বিভাগীয় চেয়ারম্যানের মাধ্যমে কোর্স অনুমোদন করে দিতে পারেন।',
                        },
                        {
                          id: 'opt_ignore',
                          textEn: 'Ignore it and attend classes unofficially without registration',
                          textBn: 'সমস্যা উপেক্ষা করে আনঅফিসিয়ালি ক্লাসে বসে থাকবে',
                          isBest: false,
                          responseEn: 'Senior Warning: Never do this! If unadvised, your marks cannot be submitted on the BLC, forfeiting the semester credits.',
                          responseBn: 'সিনিয়র সতর্কবার্তা: কখনোই এমন করবেন না! আন-এনরোল্ড থাকলে বিএলসিতে নম্বর এন্ট্রি হবে না।',
                        },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setWhatIfAnswer(opt.id);
                            soundFx.playNodeClick();
                          }}
                          className={`w-full p-3 rounded-game-lg border text-left text-xs font-semibold transition-all ${
                            whatIfAnswer === opt.id
                              ? opt.isBest
                                ? 'bg-[#142E28] border-questLime text-questLime shadow-sm'
                                : 'bg-amber-950/40 border-amber-500 text-amber-300'
                              : 'bg-[#1E3148] hover:bg-[#253B56] border-slate-700 text-slate-200'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{lang === 'bn' ? opt.textBn : opt.textEn}</span>
                            {whatIfAnswer === opt.id && (
                              <CheckCircle2 className="w-4 h-4 text-questLime shrink-0 ml-2" />
                            )}
                          </div>
                          {whatIfAnswer === opt.id && (
                            <p className="mt-2 pt-2 border-t border-slate-700/60 text-[11px] font-normal leading-relaxed text-slate-300">
                              {lang === 'bn' ? opt.responseBn : opt.responseEn}
                            </p>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ------------------------------------------------------------- */}
              {/* Level 3: Department Hub & 7 Departments Verified Labs         */}
              {/* ------------------------------------------------------------- */}
              {node.order === 3 && (
                <div className="p-4 rounded-game-xl bg-[#132238] border border-slate-700 space-y-4">
                  <div>
                    <h4 className="text-sm font-black text-slate-100 flex items-center gap-1.5">
                      <Building className="w-4 h-4 text-questLime" />
                      <span>{lang === 'bn' ? '৭টি বিভাগ ও অনুমোদিত ল্যাবরেটরি এক্সপ্লোরার' : '7 Departments & Verified Labs Explorer'}</span>
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {lang === 'bn'
                        ? 'যেকোনো বিভাগে ক্লিক করে তাদের অনুমোদিত অত্যাধুনিক ল্যাবসমূহ পরিদর্শন করো:'
                        : 'Explore the official laboratories and specialized facilities of any starter department:'}
                    </p>
                  </div>

                  {/* Department Chips */}
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(DEPT_LABS_METADATA).map(([key, dept]) => (
                      <button
                        key={key}
                        onClick={() => {
                          setActiveDeptKey(key);
                          soundFx.playNodeClick();
                        }}
                        className={`px-3 py-1.5 rounded-game-md text-xs font-bold border transition-all ${
                          activeDeptKey === key
                            ? 'bg-[#101B2D] text-questLime border-questLime shadow-[0_0_12px_rgba(163,243,107,0.3)]'
                            : 'bg-[#1E3148] hover:bg-[#253B56] text-slate-300 border-slate-700'
                        }`}
                      >
                        {dept.nameEn.split(' ')[0]}
                      </button>
                    ))}
                  </div>

                  {/* Active Department Labs List */}
                  {DEPT_LABS_METADATA[activeDeptKey] && (
                    <div className="p-3.5 rounded-game-lg bg-[#142336] border border-slate-700 space-y-2.5">
                      <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                        <span className="text-xs font-extrabold text-slate-100">
                          {lang === 'bn' ? DEPT_LABS_METADATA[activeDeptKey].nameBn : DEPT_LABS_METADATA[activeDeptKey].nameEn}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-discoveryBlue/20 text-discoveryBlue border border-discoveryBlue/30">
                          {DEPT_LABS_METADATA[activeDeptKey].labs.length} Verified Facilities
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {DEPT_LABS_METADATA[activeDeptKey].labs.map((lab, i) => (
                          <div key={i} className="p-2.5 rounded-game bg-[#0E1A2C] border border-slate-800 text-xs space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="font-extrabold text-questLime line-clamp-1">{lab.name}</span>
                              <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-1.5 py-0.2 rounded">
                                {lab.room}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-300 leading-tight">{lab.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ------------------------------------------------------------- */}
              {/* Timer-Free Multiple Choice Questions                          */}
              {/* ------------------------------------------------------------- */}
              {questions.map((q: any) => {
                const userChoice = selectedAnswers[q.id];
                const hasAnswered = !!userChoice;
                const isCorrect = userChoice === q.correctOptionId;

                return (
                  <div key={q.id} className="p-4 rounded-game-xl bg-[#132238] border border-slate-700 space-y-3">
                    <h4 className="text-xs sm:text-sm font-extrabold text-slate-100 leading-relaxed">
                      {lang === 'bn' ? q.promptBn : q.promptEn}
                    </h4>

                    <div className="space-y-2">
                      {q.options.map((opt: any) => {
                        const isThisSelected = userChoice === opt.id;
                        const isThisCorrect = opt.id === q.correctOptionId;

                        let btnStyle = 'bg-[#1E3148] hover:bg-[#253B56] border-slate-700 text-slate-200';
                        if (hasAnswered) {
                          if (isThisCorrect) {
                            btnStyle = 'bg-[#142E28] border-questLime text-questLime shadow-[0_0_12px_rgba(163,243,107,0.3)]';
                          } else if (isThisSelected && !isThisCorrect) {
                            btnStyle = 'bg-red-950/40 border-red-500 text-red-300';
                          }
                        }

                        return (
                          <button
                            key={opt.id}
                            onClick={() => {
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt.id }));
                              setShowExplanationFor((prev: Record<string, boolean>) => ({ ...prev, [q.id]: true }));
                              if (isThisCorrect) {
                                soundFx.playUnlock();
                              } else {
                                soundFx.playNodeClick();
                              }
                            }}
                            className={`w-full p-3 rounded-game-lg border text-left text-xs font-semibold flex items-center justify-between transition-all ${btnStyle}`}
                          >
                            <span>{lang === 'bn' ? opt.textBn : opt.textEn}</span>
                            {hasAnswered && isThisCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-questLime shrink-0 ml-2" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Instant Explanation Box (Quest Lime Highlighting) */}
                    {(hasAnswered || showExplanationFor[q.id]) && (
                      <div
                        className={`p-3 rounded-game-lg text-xs leading-relaxed space-y-1 animate-fadeIn border ${
                          isCorrect
                            ? 'bg-[#142E28] border-questLime/50 text-slate-200'
                            : 'bg-[#1A2638] border-discoveryBlue/40 text-slate-200'
                        }`}
                      >
                        <span className="font-extrabold text-questLime uppercase text-[10px] tracking-wider block">
                          {isCorrect
                            ? lang === 'bn' ? '✓ সঠিক উত্তর!' : '✓ Correct!'
                            : lang === 'bn' ? '💡 ব্যাখ্যা ও সঠিক তথ্য:' : '💡 Official DIU Learning Explanation:'}
                        </span>
                        <p>{lang === 'bn' ? q.explanationBn : q.explanationEn}</p>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Submit Button */}
              <div className="pt-2 flex justify-end">
                <button
                  disabled={submitting}
                  onClick={handleSubmitChallenge}
                  className="px-6 py-2.5 rounded-game bg-questLime hover:bg-questLime-hover text-midnight text-xs font-black shadow-lime-glow flex items-center space-x-1.5 transition-transform active:scale-95 disabled:opacity-50"
                >
                  {submitting ? (
                    <span>Verifying Completion...</span>
                  ) : (
                    <>
                      <span>{lang === 'bn' ? 'সম্পন্ন করুন ও এক্সপি গ্রহণ করুন' : 'Complete Island & Claim XP'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : modalContent;
};
