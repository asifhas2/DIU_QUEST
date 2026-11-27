import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  X,
  Users,
  Check,
  Languages
} from 'lucide-react';
import { apiClient } from '@/services/api';

interface MatchmakerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyRecommendation: (deptId: string, clubIds: string[]) => void;
}

interface Question {
  id: string;
  questionEn: string;
  questionBn: string;
  options: {
    id: string;
    deptCode: 'SWE' | 'CSE' | 'BBA' | 'EEE' | 'NFE' | 'LAW' | 'PHARM';
    labelEn: string;
    labelBn: string;
  }[];
}

const MATCHMAKER_QUESTIONS: Question[] = [
  {
    id: 'q1_interest',
    questionEn: 'What kind of challenges excite you the most?',
    questionBn: 'কোন ধরনের চ্যালেঞ্জ আপনাকে সবচেয়ে বেশি উৎসাহিত করে?',
    options: [
      { id: 'swe_1', deptCode: 'SWE', labelEn: 'Building practical mobile apps, web systems & team products', labelBn: 'প্র্যাকটিক্যাল অ্যাপ, ওয়েব সিস্টেম ও টিম প্রোডাক্ট তৈরি করা' },
      { id: 'cse_1', deptCode: 'CSE', labelEn: 'Deep algorithms, competitive programming & artificial intelligence', labelBn: 'ডিপ অ্যালগরিদম, কম্পিটিটিভ প্রোগ্রামিং ও কৃত্রিম বুদ্ধিমত্তা' },
      { id: 'bba_1', deptCode: 'BBA', labelEn: 'Startup strategy, leadership, finance, marketing & global business', labelBn: 'স্টার্টআপ কৌশল, নেতৃত্ব, ফাইন্যান্স, মার্কেটিং ও ব্যবসা পরিচালনা' },
      { id: 'eee_1', deptCode: 'EEE', labelEn: 'Hands-on electronic circuits, robotics, microcontrollers & energy', labelBn: 'ইলেকট্রনিক সার্কিট, রোবটিক্স, মাইক্রোকন্ট্রোলার ও ক্লিন এনার্জি' },
      { id: 'nfe_1', deptCode: 'NFE', labelEn: 'Food science, clinical nutrition, dietetics & organic processing', labelBn: 'খাদ্য বিজ্ঞান, ক্লিনিক্যাল পুষ্টি, ডায়েট এবং অর্গানিক ফুড প্রসেসিং' },
      { id: 'law_1', deptCode: 'LAW', labelEn: 'Legal reasoning, constitutional justice, debate & advocacy in court', labelBn: 'আইনি যুক্তি, সাংবিধানিক ন্যায়বিচার, বিতর্ক ও আদালতের ওকালতি' },
      { id: 'pharm_1', deptCode: 'PHARM', labelEn: 'Drug discovery, pharmacology, medicinal chemistry & patient health', labelBn: 'ঔষধ আবিষ্কার, ফার্মাকোলজি, মেডিসিনাল কেমিস্ট্রি ও রোগী সেবা' },
    ],
  },
  {
    id: 'q2_environment',
    questionEn: 'Where do you see yourself thriving daily?',
    questionBn: 'প্রতিদিন আপনি কোন পরিবেশে সবচেয়ে স্বাচ্ছন্দ্যবোধ করবেন?',
    options: [
      { id: 'swe_2', deptCode: 'SWE', labelEn: 'In a modern agile software room with Git, sprints & real users', labelBn: 'গিট, স্প্রিন্ট ও ইউজার ফিডব্যাকসহ একটি মডার্ন সফটওয়্যার রুমে' },
      { id: 'cse_2', deptCode: 'CSE', labelEn: 'In an ICPC lab or high-performance GPU computing research cluster', labelBn: 'আইসিপিসি ল্যাব অথবা হাই-পারফরম্যান্স জিপিইউ কম্পিউটিং ক্লাস্টারে' },
      { id: 'bba_2', deptCode: 'BBA', labelEn: 'Pitching to investors, analyzing stock portfolios & leading campaigns', labelBn: 'বিনিয়োগকারীদের সামনে পিচিং, আর্থিক বিশ্লেষণ ও প্রচারণার নেতৃত্বে' },
      { id: 'eee_2', deptCode: 'EEE', labelEn: 'Surrounded by oscilloscopes, soldering tools & smart grid sensors', labelBn: 'অসিলোস্কোপ, সার্কিট বোর্ড এবং স্মার্ট গ্রিড সেন্সরের মাঝে' },
      { id: 'nfe_2', deptCode: 'NFE', labelEn: 'In a certified food analytical lab testing food purity & vitamins', labelBn: 'খাবারের বিশুদ্ধতা ও ভিটামিন পরীক্ষাগারে অ্যানালিটিক্যাল ল্যাবে' },
      { id: 'law_2', deptCode: 'LAW', labelEn: 'In a formal moot court defending rights and reviewing precedents', labelBn: 'আইনের নজির পর্যালোচনা করে ফর্মাল মুট কোর্টে অধিকার সুরক্ষায়' },
      { id: 'pharm_2', deptCode: 'PHARM', labelEn: 'In a pharmaceutical formulation lab synthesizing therapeutic drugs', labelBn: 'থেরাপিউটিক ড্রাগ তৈরির জন্য ফার্মাসিউটিক্যাল ফর্মুলেশন ল্যাবে' },
    ],
  },
  {
    id: 'q3_club',
    questionEn: 'Which campus club activities sound most fun?',
    questionBn: 'কোন ধরনের ক্লাব অ্যাক্টিভিটি আপনার কাছে সবচেয়ে আকর্ষণীয় মনে হয়?',
    options: [
      { id: 'swe_3', deptCode: 'SWE', labelEn: '48-hour national hackathons, open-source sprints & dev summits', labelBn: '৪৮ ঘণ্টার হ্যাকাথন, ওপেন সোর্স স্প্রিন্ট এবং ডেভেলপার সামিট' },
      { id: 'cse_3', deptCode: 'CSE', labelEn: 'ICPC mock contests, AI research paper reading & cyber defense', labelBn: 'আইসিপিসি মক কনটেস্ট, এআই পেপার স্টাডি এবং সাইবার সিকিউরিটি ড্রিল' },
      { id: 'bba_3', deptCode: 'BBA', labelEn: 'Business case competitions, startup incubators & entrepreneur expos', labelBn: 'বিজনেস কেস কম্পিটিশন, স্টার্টআপ ইনকিউবেটর এবং উদ্যোক্তা মেলা' },
      { id: 'eee_3', deptCode: 'EEE', labelEn: 'Autonomous line-follower robotics challenges & drone building', labelBn: 'স্বয়ংক্রিয় রোবট রেস এবং ড্রোন মেকিং ওয়ার্কশপ' },
      { id: 'nfe_3', deptCode: 'NFE', labelEn: 'Campus nutrition awareness camps, food festivals & diet counseling', labelBn: 'ক্যাম্পাস পুষ্টি সচেতনতা ক্যাম্প, ফুড ফেস্ট এবং ডায়েট কাউন্সেলিং' },
      { id: 'law_3', deptCode: 'LAW', labelEn: 'National moot court competitions, legal debates & legal aid clinics', labelBn: 'জাতীয় মুট কোর্ট প্রতিযোগিতা, আইনি বিতর্ক এবং ফ্রি লিগ্যাল এইড' },
      { id: 'pharm_3', deptCode: 'PHARM', labelEn: 'DIU Pharma Fest, health checkup booths & industrial plant visits', labelBn: 'ডিআইইউ ফার্মা ফেস্ট, ফ্রি হেলথ চেকআপ এবং ফার্মাসিউটিক্যাল প্ল্যান্ট ভিজিট' },
    ],
  },
  {
    id: 'q4_career',
    questionEn: 'What is your ultimate 4-year graduation ambition?',
    questionBn: '৪ বছর পর গ্র্যাজুয়েশন শেষে আপনার চূড়ান্ত ক্যারিয়ার লক্ষ্য কী?',
    options: [
      { id: 'swe_4', deptCode: 'SWE', labelEn: 'Senior Software Engineer / DevOps Architect / Tech Startup Founder', labelBn: 'সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার / ডেভঅপস আর্কিটেক্ট / টেক উদ্যোক্তা' },
      { id: 'cse_4', deptCode: 'CSE', labelEn: 'AI & Data Science Researcher / Cyber Security Lead / Algorithmist', labelBn: 'এআই ও ডেটা সায়েন্স রিসার্চার / সাইবার সিকিউরিটি লিড / অ্যালগরিদমিক্স' },
      { id: 'bba_4', deptCode: 'BBA', labelEn: 'Corporate Business Executive / FinTech Manager / Brand Strategist', labelBn: 'কর্পোরেট এক্সিকিউটিভ / ফিনটেক ম্যানেজার / ব্র্যান্ড স্ট্র্যাটেজিস্ট' },
      { id: 'eee_4', deptCode: 'EEE', labelEn: 'Robotics Engineer / Embedded Systems Lead / Clean Energy Specialist', labelBn: 'রোবটিক্স ইঞ্জিনিয়ার / এমবেডেড সিস্টেমস লিড / রিনিউয়েবল এনার্জি স্পেশালিস্ট' },
      { id: 'nfe_4', deptCode: 'NFE', labelEn: 'Certified Clinical Dietitian / Food Safety Officer / QA Specialist', labelBn: 'সার্টিফাইড ক্লিনিক্যাল ডায়েটিশিয়ান / ফুড সেফটি অফিসার / কোয়ালিটি লিড' },
      { id: 'law_4', deptCode: 'LAW', labelEn: 'High Court Advocate / Corporate Legal Advisor / Judicial Magistrate', labelBn: 'হাইকোর্ট অ্যাডভোকেট / কর্পোরেট লিগ্যাল অ্যাডভাইজার / জুডিশিয়াল ম্যাজিস্ট্রেট' },
      { id: 'pharm_4', deptCode: 'PHARM', labelEn: 'Pharmaceutical R&D Scientist / Clinical Hospital Pharmacist / QA Lead', labelBn: 'ফার্মা আরঅ্যান্ডডি সায়েন্টিস্ট / ক্লিনিক্যাল হসপিটাল ফার্মাসিস্ট / কিউএ লিড' },
    ],
  },
];

const DEPT_INFO: Record<string, { id: string; nameEn: string; nameBn: string; color: string; clubs: string[]; rationaleEn: string; rationaleBn: string }> = {
  SWE: {
    id: 'dept_swe',
    nameEn: 'Software Engineering (B.Sc. SWE)',
    nameBn: 'সফটওয়্যার ইঞ্জিনিয়ারিং (বি.এস.সি.)',
    color: '#10B981',
    clubs: ['DIUSEC (Software Engineering Club)', 'DIU Computer & Programming Club (CPC)'],
    rationaleEn: 'You thrive when designing practical web, mobile, and cloud software in collaborative agile environments.',
    rationaleBn: 'আপনি ব্যবহারিক সফটওয়্যার, ওয়েব ও ক্লাউড সিস্টেম ডিজাইনে টিমওয়ার্ক পছন্দ করেন।',
  },
  CSE: {
    id: 'dept_cse',
    nameEn: 'Computer Science & Engineering (B.Sc. CSE)',
    nameBn: 'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং',
    color: '#3B82F6',
    clubs: ['DIU Computer & Programming Club (CPC)', 'DIU Cyber Security Club'],
    rationaleEn: 'You excel at core computational thinking, competitive programming, algorithms, and advanced AI research.',
    rationaleBn: 'আপনি কোর কম্পিউটেশনাল চিন্তাভাবনা, অ্যালগরিদম ও আধুনিক এআই গবেষণায় পারদর্শী।',
  },
  BBA: {
    id: 'dept_bba',
    nameEn: 'Business Administration (BBA)',
    nameBn: 'ব্যবসায় প্রশাসন (বিবিএ)',
    color: '#F59E0B',
    clubs: ['DIUBEC (Business & Education Club)', 'DIU Entrepreneurship Club'],
    rationaleEn: 'You are a natural strategist and communicator, drawn to business ventures, marketing, and leadership.',
    rationaleBn: 'আপনার মধ্যে রয়েছে স্ট্র্যাটেজিক নেতৃত্ব, উদ্যোগ এবং ব্যবসায়িক সিদ্ধান্ত নেওয়ার দক্ষতা।',
  },
  EEE: {
    id: 'dept_eee',
    nameEn: 'Electrical & Electronic Engineering (B.Sc. EEE)',
    nameBn: 'ইলেকট্রিক্যাল অ্যান্ড ইলেকট্রনিক ইঞ্জিনিয়ারিং',
    color: '#06B6D4',
    clubs: ['IEEE DIU Student Branch', 'DIU Robotics Club (DIURC)'],
    rationaleEn: 'You love physical circuitry, microcontrollers, robotics, and clean renewable power systems.',
    rationaleBn: 'আপনি ইলেকট্রনিক সার্কিট, রোবটিক্স এবং রিনিউয়েবল এনার্জি প্রযুক্তি নিয়ে কাজ করতে ভালোবাসেন।',
  },
  NFE: {
    id: 'dept_nfe',
    nameEn: 'Nutrition & Food Engineering (B.Sc. NFE)',
    nameBn: 'নিউট্রিশন অ্যান্ড ফুড ইঞ্জিনিয়ারিং',
    color: '#84CC16',
    clubs: ['DIU NFE Club', 'DIU Health Club'],
    rationaleEn: 'You are fascinated by the science of food processing, public nutritional health, and dietetics.',
    rationaleBn: 'আপনি খাদ্য বিজ্ঞান, জনস্বাস্থ্য পুষ্টি এবং ক্লিনিক্যাল ডায়েট নিয়ে কাজ করতে আগ্রহী।',
  },
  LAW: {
    id: 'dept_law',
    nameEn: 'Department of Law (LL.B. Hons.)',
    nameBn: 'আইন বিভাগ (এলএল.বি. অনার্স)',
    color: '#EF4444',
    clubs: ['Daffodil Moot Court Society (DMCS)', 'DIU Debating Club'],
    rationaleEn: 'You possess sharp argumentation skills, analytical precision, and deep dedication to justice.',
    rationaleBn: 'আপনার যুক্তিযুক্ত বিশ্লেষণ, আদালতের মুট কোর্ট বিতর্ক ও ন্যায়বিচারের প্রতি অঙ্গীকার রয়েছে।',
  },
  PHARM: {
    id: 'dept_pharm',
    nameEn: 'Department of Pharmacy (B.Pharm. Hons.)',
    nameBn: 'ফার্মেসি বিভাগ (বি.ফার্ম. অনার্স)',
    color: '#14B8A6',
    clubs: ['DIU Pharma Society', 'DIU Blood Donors Club'],
    rationaleEn: 'You have a passion for therapeutic chemistry, clinical drug compounding, and patient healthcare.',
    rationaleBn: 'আপনি ঔষধ আবিষ্কার, ক্লিনিক্যাল ড্রাগ কম্পাউন্ডিং এবং জনস্বাস্থ্য সেবায় আগ্রহী।',
  },
};

export const MatchmakerModal: React.FC<MatchmakerModalProps> = ({
  isOpen,
  onClose,
  onApplyRecommendation,
}) => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, { deptCode: string; labelEn: string }>>({});
  const [useBangla, setUseBangla] = useState(false);
  const [result, setResult] = useState<any | null>(null);

  if (!isOpen) return null;

  const currentQ = MATCHMAKER_QUESTIONS[currentQIndex];

  const handleSelectOption = (deptCode: 'SWE' | 'CSE' | 'BBA' | 'EEE' | 'NFE' | 'LAW' | 'PHARM', labelEn: string) => {
    const updated = {
      ...selectedAnswers,
      [currentQ.id]: { deptCode, labelEn },
    };
    setSelectedAnswers(updated);

    if (currentQIndex < MATCHMAKER_QUESTIONS.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      // Calculate top recommended department
      const scores: Record<string, number> = {};
      Object.values(updated).forEach((ans) => {
        scores[ans.deptCode] = (scores[ans.deptCode] || 0) + 1;
      });

      let topCode: any = 'SWE';
      let maxScore = -1;
      Object.entries(scores).forEach(([code, score]) => {
        if (score > maxScore) {
          maxScore = score;
          topCode = code;
        }
      });

      const recommendation = DEPT_INFO[topCode] || DEPT_INFO.SWE;
      setResult({
        deptCode: topCode,
        ...recommendation,
        scores,
      });

      // Also fire backend matchmaker for telemetry/profile sync
      apiClient.getMatchmakerRecommendation({
        primaryInterest: updated['q1_interest']?.labelEn || '',
        careerGoal: updated['q4_career']?.labelEn || '',
      }).catch((err) => console.warn('[Matchmaker] Sync warning:', err));
    }
  };

  const handleReset = () => {
    setCurrentQIndex(0);
    setSelectedAnswers({});
    setResult(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl bg-midnight-900 border border-slateSurface-border rounded-game-xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-slateSurface-border bg-gradient-to-r from-slateSurface to-midnight flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-game bg-questLime/20 border border-questLime/40 flex items-center justify-center text-questLime shadow-lime-glow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-questLime/15 text-questLime border border-questLime/30 uppercase">
                  30-Second Fast Matchmaker
                </span>
                <span className="text-xs text-slate-400">Power-Up 1</span>
              </div>
              <h3 className="text-base font-extrabold text-slate-100 font-manrope">
                7-Department & Club Recommender
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setUseBangla(!useBangla)}
              title="Toggle English / বাংলা"
              className="px-2.5 py-1 rounded-game bg-slateSurface border border-slateSurface-border text-xs font-bold text-slate-300 hover:text-questLime transition-colors flex items-center space-x-1"
            >
              <Languages className="w-3.5 h-3.5 text-discoveryBlue" />
              <span>{useBangla ? 'বাংলা' : 'EN'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-game text-slate-400 hover:text-slate-200 hover:bg-slateSurface transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {!result ? (
            /* Quiz In-Progress */
            <div className="space-y-5 animate-fadeIn">
              {/* Progress Tracker */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
                  <span>Question {currentQIndex + 1} of {MATCHMAKER_QUESTIONS.length}</span>
                  <span className="text-questLime font-bold">{Math.round(((currentQIndex) / MATCHMAKER_QUESTIONS.length) * 100)}% Complete</span>
                </div>
                <div className="w-full h-1.5 bg-slateSurface rounded-full overflow-hidden">
                  <div
                    className="h-full bg-questLime transition-all duration-300"
                    style={{ width: `${((currentQIndex + 1) / MATCHMAKER_QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question Heading */}
              <div>
                <h4 className="text-base font-bold text-slate-100 font-manrope leading-snug">
                  {useBangla ? currentQ.questionBn : currentQ.questionEn}
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  {useBangla ? 'আপনার আগ্রহের সাথে সবচেয়ে মিল থাকা অপশনটি বেছে নিন:' : 'Select the option that most resonates with your personality:'}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                {currentQ.options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt.deptCode, opt.labelEn)}
                    className="w-full text-left p-3.5 rounded-game bg-slateSurface hover:bg-slateSurface-light border border-slateSurface-border hover:border-discoveryBlue/60 text-xs text-slate-200 transition-all flex items-center justify-between group"
                  >
                    <span className="pr-2 leading-relaxed">
                      {useBangla ? opt.labelBn : opt.labelEn}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-discoveryBlue group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Match Result Screen */
            <div className="space-y-6 animate-fadeIn">
              <div className="p-5 rounded-game-xl border shadow-xl space-y-4" style={{ backgroundColor: `${result.color}15`, borderColor: `${result.color}50` }}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded border" style={{ backgroundColor: `${result.color}25`, borderColor: `${result.color}50`, color: result.color }}>
                    Top Recommendation • 100% Match
                  </span>
                  <CheckCircle2 className="w-5 h-5" style={{ color: result.color }} />
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-slate-100 font-manrope">
                    {useBangla ? result.nameBn : result.nameEn}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {useBangla ? result.rationaleBn : result.rationaleEn}
                  </p>
                </div>

                {/* Top Recommended Clubs */}
                <div className="pt-3 border-t border-slateSurface-border/60 space-y-2">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-200">
                    <Users className="w-3.5 h-3.5 text-questLime" />
                    <span>Recommended Campus Clubs to Join:</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {result.clubs.map((club: string, idx: number) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-game bg-midnight/80 border border-slateSurface-border text-xs text-slate-200 flex items-center space-x-2 font-medium"
                      >
                        <span className="w-2 h-2 rounded-full bg-questLime" />
                        <span className="truncate">{club}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Alternative Explore Options */}
              <div className="p-3.5 rounded-game bg-slateSurface border border-slateSurface-border space-y-1 text-xs text-slate-300">
                <span className="font-bold text-slate-200">Flexible Choice Policy:</span>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  DIU QUEST encourages multidisciplinary exploration. You can freely tour all 7 Department Hubs and explore all Labs in Level 3.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slateSurface-border bg-midnight-950 flex items-center justify-between">
          {result ? (
            <>
              <button
                type="button"
                onClick={handleReset}
                className="px-3.5 py-2 rounded-game text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors flex items-center space-x-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Quiz</span>
              </button>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-2 rounded-game text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onApplyRecommendation(result.id, result.clubs.map((c: any) => c.id));
                    onClose();
                  }}
                  className="px-5 py-2 rounded-game bg-questLime hover:bg-questLime-hover text-midnight-900 text-xs font-extrabold shadow-lime-glow flex items-center space-x-1.5 transition-transform active:scale-95"
                >
                  <Check className="w-4 h-4" />
                  <span>Adopt Department</span>
                </button>
              </div>
            </>
          ) : (
            <div className="w-full flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-game text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
              >
                Skip for Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
