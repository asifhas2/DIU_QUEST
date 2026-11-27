import React, { useState } from 'react';
import {
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  FileCheck,
  GraduationCap,
  Sparkles,
  Building,
  DollarSign,
  Award,
} from 'lucide-react';
import { RoadmapNodeItem, UserProfile } from '@/types';
import { soundFx } from '@/lib/soundFx';

interface Level1AdmissionGuideProps {
  node: RoadmapNodeItem;
  user?: UserProfile | null;
  onComplete: () => void;
  onClose: () => void;
  lang: 'en' | 'bn';
}

const DEPARTMENT_FEES = [
  { code: 'SWE', name: 'B.Sc. in Software Engineering', credits: 148, admFee: '৳25,000', totalCost: '৳8,15,000' },
  { code: 'CSE', name: 'B.Sc. in Computer Science & Eng.', credits: 148, admFee: '৳25,000', totalCost: '৳8,40,000' },
  { code: 'EEE', name: 'B.Sc. in Electrical & Electronic Eng.', credits: 144, admFee: '৳20,000', totalCost: '৳6,50,000' },
  { code: 'BBA', name: 'Bachelor of Business Administration', credits: 130, admFee: '৳20,000', totalCost: '৳6,20,000' },
  { code: 'PHARM', name: 'Bachelor of Pharmacy (B.Pharm)', credits: 160, admFee: '৳30,000', totalCost: '৳9,20,000' },
  { code: 'NFE', name: 'B.Sc. in Nutrition & Food Eng.', credits: 144, admFee: '৳20,000', totalCost: '৳5,80,000' },
  { code: 'LAW', name: 'Bachelor of Laws (LL.B. Hons)', credits: 136, admFee: '৳20,000', totalCost: '৳5,40,000' },
];

const LEVEL_1_QUESTIONS = [
  {
    id: 'l1_q1',
    promptEn: 'What is the minimum combined GPA required in SSC and HSC for undergraduate admission at DIU?',
    promptBn: 'ডিআইইউতে স্নাতক ভর্তির জন্য এসএসসি ও এইচএসসিতে নূন্যতম সম্মিলিত জিপিএ কত প্রয়োজন?',
    options: [
      { id: 'a', textEn: 'Minimum combined GPA 6.00 (with min 2.50 in each)', textBn: 'নূন্যতম সম্মিলিত জিপিএ ৬.০০ (প্রতিটিতে নূন্যতম ২.৫০)' },
      { id: 'b', textEn: 'Minimum combined GPA 3.00', textBn: 'নূন্যতম সম্মিলিত জিপিএ ৩.০০' },
      { id: 'c', textEn: 'Only GPA 5.00 is accepted', textBn: 'শুধুমাত্র জিপিএ ৫.০০ গ্রহণ করা হয়' },
      { id: 'd', textEn: 'GPA is not required', textBn: 'কোনো জিপিএ প্রয়োজন নেই' },
    ],
    correctOptionId: 'a',
    explanationEn: 'According to UGC regulations and official DIU policy, candidates must secure at least GPA 2.50 in both SSC and HSC separately, or a combined GPA of 6.00.',
    explanationBn: 'ইউজিসি ও ডিআইইউর ভর্তি নীতি অনুযায়ী এসএসসি ও এইচএসসিতে আলাদাভাবে নূন্যতম ২.৫০ অথবা সম্মিলিতভাবে নূন্যতম ৬.০০ থাকতে হয়।',
  },
  {
    id: 'l1_q2',
    promptEn: 'Which subjects are mandatory in HSC for admission into B.Sc. in Software Engineering (SWE) or CSE?',
    promptBn: 'সফটওয়্যার ইঞ্জিনিয়ারিং (SWE) অথবা সিএসই বিভাগে ভর্তির জন্য এইচএসসিতে কোন বিষয়গুলো থাকা বাধ্যতামূলক?',
    options: [
      { id: 'a', textEn: 'Physics and Mathematics', textBn: 'পদার্থবিজ্ঞান ও গণিত' },
      { id: 'b', textEn: 'Biology and Geography', textBn: 'জীববিজ্ঞান ও ভূগোল' },
      { id: 'c', textEn: 'Accounting and Finance', textBn: 'হিসাববিজ্ঞান ও ফিন্যান্স' },
      { id: 'd', textEn: 'History and Civics', textBn: 'ইতিহাস ও পৌরনীতি' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Engineering accreditation requires solid foundational knowledge in both Physics and Mathematics in HSC or equivalent.',
    explanationBn: 'ইঞ্জিনিয়ারিং অ্যাক্রিডিটেশন অনুযায়ী এইচএসসি বা সমমান পরীক্ষায় পদার্থবিজ্ঞান ও উচ্চতর গণিত থাকা বাধ্যতামূলক।',
  },
  {
    id: 'l1_q3',
    promptEn: 'What special merit waiver does DIU offer for high achievers with Golden GPA 5.00?',
    promptBn: 'এসএসসি ও এইচএসসিতে গোল্ডেন জিপিএ ৫.০০ প্রাপ্ত কৃতি শিক্ষার্থীদের জন্য ডিআইইউতে কী ধরনের ছাড় রয়েছে?',
    options: [
      { id: 'a', textEn: 'Up to 100% Merit Tuition Fee Waiver', textBn: '১০০% পর্যন্ত মেধাভিত্তিক টিউশন ফি ছাড়' },
      { id: 'b', textEn: 'Only 5% concession on library fine', textBn: 'শুধু লাইব্রেরি জরিমানায় ৫% ছাড়' },
      { id: 'c', textEn: 'No waiver is available', textBn: 'কোনো ছাড় দেওয়া হয় না' },
      { id: 'd', textEn: 'Free laptop only with zero waiver', textBn: 'শুধুমাত্র ফ্রি ল্যাপটপ কোনো ফি ছাড় ছাড়া' },
    ],
    correctOptionId: 'a',
    explanationEn: 'DIU rewards academic excellence by granting up to 100% tuition waiver for Golden GPA 5.00 achievers throughout their degree (subject to semester CGPA criteria).',
    explanationBn: 'ডিআইইউ মেধাবী শিক্ষার্থীদের উৎসাহিত করতে গোল্ডেন জিপিএ ৫.০০ প্রাপ্তদের ১০০% পর্যন্ত টিউশন ফি ওয়েভার প্রদান করে।',
  },
  {
    id: 'l1_q4',
    promptEn: 'Which of the following is NOT a required document for undergraduate admission at DIU?',
    promptBn: 'ডিআইইউতে ভর্তির সময় নিচের কোন কাগজটি প্রদর্শন বা জমা দেওয়ার প্রয়োজন নেই?',
    options: [
      { id: 'a', textEn: 'High school sports ribbon or international tourist visa', textBn: 'স্কুলের ক্রীড়া ফিতা বা আন্তর্জাতিক ভ্রমণ ভিসা' },
      { id: 'b', textEn: 'Official SSC & HSC marksheets and transcripts', textBn: 'এসএসসি ও এইচএসসির মূল মার্কশিট ও ট্রান্সক্রিপ্ট' },
      { id: 'c', textEn: 'Passport-size color photographs', textBn: 'পাসপোর্ট সাইজ রঙিন ছবি' },
      { id: 'd', textEn: 'Student National ID or Digital Birth Certificate', textBn: 'শিক্ষার্থীর জাতীয় পরিচয়পত্র বা ডিজিটাল জন্মনিবন্ধন' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Mandatory documentation includes board marksheets, certificates, photos, and NID/Birth Certificate. Recreational ribbons or personal visas are not required.',
    explanationBn: 'বোর্ড মার্কশিট, প্রশংসাপত্র, ছবি ও জন্মনিবন্ধন/এনআইডি আবশ্যক; ব্যক্তিগত মেডেল বা ট্যুরিস্ট ভিসার কোনো প্রয়োজন নেই।',
  },
  {
    id: 'l1_q5',
    promptEn: 'Where is the central Admission Office situated at Daffodil Smart City permanent campus?',
    promptBn: 'ড্যাফোডিল স্মার্ট সিটির স্থায়ী ক্যাম্পাসে কেন্দ্রীয় ভর্তি অফিসটি কোথায় অবস্থিত?',
    options: [
      { id: 'a', textEn: 'Ground Floor, Knowledge Tower / Administrative Complex', textBn: 'নলেজ টাওয়ার / প্রশাসনিক ভবনের নিচতলায়' },
      { id: 'b', textEn: 'Inside the campus zoo deer shed', textBn: 'ক্যাম্পাস চিড়িয়াখানার হরিণের শেডের ভেতর' },
      { id: 'c', textEn: 'In the middle of the sports field pitch', textBn: 'খেলার মাঠের পিচের ঠিক মাঝখানে' },
      { id: 'd', textEn: 'On top of the mosque minaret', textBn: 'মসজিদের মিনারের চূড়ায়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The central Admission Office is stationed on the Ground Floor of the Knowledge Tower/Admin building, providing counseling, form submission, and verification counters.',
    explanationBn: 'ড্যাফোডিল স্মার্ট সিটির প্রশাসনিক ভবন ও নলেজ টাওয়ারের নিচতলায় শিক্ষার্থীদের ওয়ান-স্টপ ভর্তি ও কাউন্সেলিং অফিস অবস্থিত।',
  },
];

export const Level1AdmissionGuide: React.FC<Level1AdmissionGuideProps> = ({
  node,
  onComplete,
  lang,
}) => {
  const [currentCard, setCurrentCard] = useState<number>(0);
  const [inQuiz, setInQuiz] = useState<boolean>(false);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  const totalCards = 4;

  const handleNextCard = () => {
    soundFx.playNodeClick();
    if (currentCard < totalCards - 1) {
      setCurrentCard((prev) => prev + 1);
    } else {
      setInQuiz(true);
      setCurrentQIndex(0);
    }
  };

  const handlePrevCard = () => {
    soundFx.playNodeClick();
    if (currentCard > 0) {
      setCurrentCard((prev) => prev - 1);
    }
  };

  const currentQ = LEVEL_1_QUESTIONS[currentQIndex];
  const userSelected = selectedOptions[currentQ?.id];
  const isCorrect = userSelected === currentQ?.correctOptionId;

  const handleSelectOption = (optId: string) => {
    if (selectedOptions[currentQ.id]) return; // already answered
    setSelectedOptions((prev) => ({ ...prev, [currentQ.id]: optId }));
    setShowExplanation(true);
    if (optId === currentQ.correctOptionId) {
      soundFx.playUnlock();
    } else {
      soundFx.playNodeClick();
    }
  };

  const handleNextQuestion = () => {
    soundFx.playNodeClick();
    setShowExplanation(false);
    if (currentQIndex < LEVEL_1_QUESTIONS.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {!inQuiz ? (
        /* =================================================================== */
        /* 4 SEQUENTIAL INFORMATION CARDS                                      */
        /* =================================================================== */
        <div className="space-y-4">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-discoveryBlue">
              <GraduationCap className="w-4 h-4" />
              <span>
                {lang === 'bn'
                  ? `ভর্তি নির্দেশিকা • কার্ড ${currentCard + 1} / ${totalCards}`
                  : `Admission Guide • Card ${currentCard + 1} of ${totalCards}`}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${currentCard === idx ? 'w-6 bg-questLime shadow-lime-glow-sm' : 'w-2 bg-slate-700'
                    }`}
                />
              ))}
            </div>
          </div>

          {/* CARD 1: Introduction to Daffodil International University */}
          {currentCard === 0 && (
            <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
              <div className="relative h-44 sm:h-52 rounded-game-lg overflow-hidden border border-slate-700 bg-slate-900 group">
                <img
                  src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80"
                  alt="Daffodil Smart City Campus"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A2C] via-[#0E1A2C]/40 to-transparent flex flex-col justify-end p-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-questLime bg-questLime/20 border border-questLime/40 px-2 py-0.5 rounded w-max mb-1">
                    Permanent Campus • 150+ Acres
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-slate-100">
                    Daffodil International University (DIU)
                  </h3>
                  <p className="text-xs text-slate-300 font-medium line-clamp-1">
                    Daffodil Smart City, Birulia, Savar, Dhaka, Bangladesh
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-slate-200 leading-relaxed">
                <p>
                  {lang === 'bn'
                    ? '২০০২ সালে প্রতিষ্ঠিত ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি (DIU) বাংলাদেশের শীর্ষস্থানীয় ও ইউজিসি অনুমোদিত একটি বেসরকারি বিশ্ববিদ্যালয়। সাভারের বিরুলিয়ায় অবস্থিত ১৫০+ একরের নয়নাভিরাম ড্যাফোডিল স্মার্ট সিটি স্থায়ী ক্যাম্পাসে বিশ্বমানের গ্রিন ও হাই-টেক শিক্ষার পরিবেশ নিশ্চিত করা হয়েছে।'
                    : 'Established in 2002, Daffodil International University (DIU) is recognized among top private universities in Bangladesh. Spanning over 150+ lush green acres at Daffodil Smart City, Birulia, Savar, DIU offers state-of-the-art educational infrastructure, high-tech research labs, and an energetic global academic culture.'}
                </p>
                <p>
                  {lang === 'bn'
                    ? 'এখানে রয়েছে ৩০,০০০+ শিক্ষার্থী, ১০০+ আধুনিক মাল্টিমিডিয়া ক্লাসরুম, বিশ্বমানের গবেষণাগার এবং আন্তর্জাতিক এক্সচেঞ্জ প্রোগ্রাম।'
                    : 'With over 30,000+ active students, 100+ digital multimedia classrooms, globally recognized research centers, and international student exchange programs, DIU empowers freshers to become tomorrow’s visionary leaders.'}
                </p>
              </div>

              {/* Official Admission Website Link Button */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <a
                  href="https://admission.daffodilvarsity.edu.bd"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-game bg-discoveryBlue/20 hover:bg-discoveryBlue/30 text-discoveryBlue border border-discoveryBlue/40 text-xs font-bold transition-all shadow-sm"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'অফিসিয়াল ভর্তি পোর্টাল ভিজিট করুন' : 'Official DIU Admission Portal'}</span>
                </a>
                <span className="text-[10px] text-slate-400 font-mono">admission.daffodilvarsity.edu.bd</span>
              </div>
            </div>
          )}

          {/* CARD 2: Department-wise Admission Fees & Total Cost */}
          {currentCard === 1 && (
            <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-questLime tracking-wider">
                    Official Fee Structure • 2026
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                    {lang === 'bn' ? 'বিভাগভিত্তিক ভর্তি ফি ও আনুমানিক মোট খরচ' : 'Department-wise Admission Fees & Estimated Total Costs'}
                  </h3>
                </div>
                <div className="p-2 rounded-full bg-questLime/20 text-questLime">
                  <DollarSign className="w-5 h-5" />
                </div>
              </div>

              <p className="text-xs text-slate-300">
                {lang === 'bn'
                  ? 'নিচে ডিআইইউর প্রধান বিভাগগুলোর ৪ বছরের আনুমানিক খরচ ও ভর্তি ফি তুলে ধরা হলো (সেমিস্টার কিস্তিতে প্রদেয়):'
                  : 'Review the official admission fees and estimated 4-year total degree tuition (payable over 12 semester installments):'}
              </p>

              {/* Department Fees Grid / Table */}
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {DEPARTMENT_FEES.map((dept) => (
                  <div
                    key={dept.code}
                    className="p-2.5 rounded-game-lg bg-[#0E1A2C] border border-slate-800 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-questLime font-mono">{dept.code}</span>
                        <span className="text-slate-200 font-bold">{dept.name}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">
                        Total Credits: {dept.credits} Credits
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-black text-slate-100 block">{dept.totalCost}</span>
                      <span className="text-[10px] text-discoveryBlue font-semibold">Adm: {dept.admFee}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-2.5 rounded-game bg-midnight/80 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                <span>💡 Installments: 3 payments per semester</span>
                <span className="text-questLime font-bold">Waivers applicable on tuition</span>
              </div>
            </div>
          )}

          {/* CARD 3: Admission Eligibility & Waivers */}
          {currentCard === 2 && (
            <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-discoveryBlue tracking-wider">
                    UGC & DIU Guidelines
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                    {lang === 'bn' ? 'ভর্তির নূন্যতম যোগ্যতা ও ওয়েভার সুবিধা' : 'Admission Eligibility & Scholarship Waivers'}
                  </h3>
                </div>
                <div className="p-2 rounded-full bg-discoveryBlue/20 text-discoveryBlue">
                  <Award className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-3 text-xs">
                {/* Requirements Section */}
                <div className="p-3 rounded-game-lg bg-[#0E1A2C] border border-slate-800 space-y-1.5">
                  <h4 className="font-bold text-slate-200 uppercase text-[11px] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-questLime" />
                    <span>{lang === 'bn' ? 'নূন্যতম জিপিএ ও পরীক্ষার নিয়ম' : 'Minimum GPA & Test Rules'}</span>
                  </h4>
                  <ul className="list-disc list-inside text-slate-300 space-y-1 pl-1 text-[11px]">
                    <li>SSC ও HSC উভয় পরীক্ষায় আলাদাভাবে নূন্যতম GPA 2.50 অথবা সম্মিলিতভাবে নূন্যতম GPA 6.00।</li>
                    <li>ইঞ্জিনিয়ারিং বিভাগে (SWE/CSE/EEE) ভর্তির জন্য এইচএসসিতে পদার্থবিজ্ঞান ও উচ্চতর গণিত বাধ্যতামূলক।</li>
                    <li>ফার্মেসি বিভাগের জন্য এসএসসি ও এইচএসসিতে নূন্যতম GPA 3.00 এবং রসায়ন ও জীববিজ্ঞান থাকা আবশ্যক।</li>
                    <li>সম্মিলিত GPA 8.00+ থাকলে লিখিত পরীক্ষা ব্যতীত সরাসরি ভর্তি হওয়া যায়।</li>
                  </ul>
                </div>

                {/* Waivers Section */}
                <div className="p-3 rounded-game-lg bg-[#142E28] border border-questLime/40 space-y-1.5">
                  <h4 className="font-bold text-questLime uppercase text-[11px] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-questLime" />
                    <span>{lang === 'bn' ? 'আকর্ষণীয় স্কলারশিপ ও ওয়েভার' : 'Available Waivers & Scholarships'}</span>
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-200">
                    <div className="bg-[#0E1A2C]/60 p-2 rounded">
                      <span className="font-black text-questLime">100% Merit Waiver</span>
                      <p className="text-[10px] text-slate-400">For Golden GPA 5.0 in SSC & HSC</p>
                    </div>
                    <div className="bg-[#0E1A2C]/60 p-2 rounded">
                      <span className="font-black text-discoveryBlue">10% - 25% Female Waiver</span>
                      <p className="text-[10px] text-slate-400">Promoting women in STEM degrees</p>
                    </div>
                    <div className="bg-[#0E1A2C]/60 p-2 rounded">
                      <span className="font-black text-amber-300">20% Sibling Discount</span>
                      <p className="text-[10px] text-slate-400">For concurrent sibling students</p>
                    </div>
                    <div className="bg-[#0E1A2C]/60 p-2 rounded">
                      <span className="font-black text-cyan-300">Freedom Fighter (FF)</span>
                      <p className="text-[10px] text-slate-400">100% full tuition waiver as per UGC</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CARD 4: Required Admission Documents & Office Guidelines */}
          {currentCard === 3 && (
            <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-amber-400 tracking-wider">
                    Physical Checklist & Office Conduct
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                    {lang === 'bn' ? 'প্রয়োজনীয় কাগজপত্র ও ভর্তি অফিসের নিয়মাবলি' : 'Required Documents & Admission Office Guidelines'}
                  </h3>
                </div>
                <div className="p-2 rounded-full bg-amber-400/20 text-amber-400">
                  <FileCheck className="w-5 h-5" />
                </div>
              </div>

              {/* Documents Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {[
                  { title: 'SSC & HSC Marksheets', desc: 'Original for verification + 2 attested copies' },
                  { title: 'Testimonials / Certificates', desc: 'Original provisional certificate from institution' },
                  { title: '4 Passport-Size Photographs', desc: 'Recent laboratory color photos of candidate' },
                  { title: 'National ID / Birth Certificate', desc: 'Photocopy of student digital NID or birth card' },
                  { title: 'Guardian National ID (NID)', desc: 'Photocopy of parent/guardian NID card' },
                  { title: 'HSC Registration & Admit Card', desc: 'For board verification at registration desk' },
                ].map((doc, idx) => (
                  <div key={idx} className="p-2.5 rounded-game bg-[#0E1A2C] border border-slate-800 space-y-0.5">
                    <span className="font-bold text-questLime flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-questLime" />
                      <span>{doc.title}</span>
                    </span>
                    <p className="text-[10px] text-slate-400 pl-4">{doc.desc}</p>
                  </div>
                ))}
              </div>

              {/* Admission Office Procedures & Student Conduct */}
              <div className="p-3 rounded-game-lg bg-[#142336] border border-slate-700 text-xs space-y-1">
                <h4 className="font-extrabold text-slate-200 flex items-center gap-1.5 text-[11px]">
                  <Building className="w-3.5 h-3.5 text-discoveryBlue" />
                  <span>Office Procedures & Student Conduct:</span>
                </h4>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  {lang === 'bn'
                    ? 'ভর্তি বুথে নির্ধারিত টোকেন নিয়ে ডেস্কে মূল সার্টিফিকেট প্রদর্শন করুন। ফি জমা দিয়ে মানি রিসিট ও পোর্টাল ক্রেডেনশিয়াল গ্রহণ করুন। ক্যাম্পাসে মার্জিত পোশাক, ধূমপানমুক্ত পরিবেশ ও র‍্যাগিংবিরোধী নিয়মানুবর্তিতা বজায় রাখা বাধ্যতামূলক।'
                    : 'Collect your token at the Knowledge Tower reception and present original transcripts at the verification counter. Obtain your Student ID token and deposit the initial fee. Students must maintain formal/decent attire, adhere to green eco-campus rules, and respect the zero-tolerance anti-ragging policy.'}
                </p>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handlePrevCard}
              disabled={currentCard === 0}
              className="px-3.5 py-2 rounded-game bg-[#1E3148] hover:bg-[#253B56] disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold text-slate-300 flex items-center space-x-1.5 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'পূর্ববর্তী কার্ড' : 'Previous'}</span>
            </button>

            <button
              onClick={handleNextCard}
              className="px-5 py-2.5 rounded-game bg-questLime hover:bg-questLime-hover text-midnight text-xs font-extrabold shadow-lime-glow flex items-center space-x-1.5 transition-transform active:scale-95"
            >
              <span>
                {currentCard === totalCards - 1
                  ? lang === 'bn' ? 'কুইজ শুরু করুন (৫টি প্রশ্ন)' : 'Start 5-Question Quiz'
                  : lang === 'bn' ? 'পরবর্তী কার্ড' : 'Next Card'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* =================================================================== */
        /* 5-QUESTION QUIZ SYSTEM WITH INSTANT FEEDBACK & LEVEL UNLOCK         */
        /* =================================================================== */
        <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
          {/* Quiz Header & Progress */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-questLime tracking-wider">
                Interactive Quiz • Level 1 Verification
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                {lang === 'bn' ? `প্রশ্ন ${currentQIndex + 1} / ${LEVEL_1_QUESTIONS.length}` : `Question ${currentQIndex + 1} of ${LEVEL_1_QUESTIONS.length}`}
              </h3>
            </div>
            <span className="text-xs font-bold text-questLime bg-questLime/20 border border-questLime/40 px-2.5 py-1 rounded-full">
              +{node.rewardXP || 100} XP on Completion
            </span>
          </div>

          {/* Question Prompt */}
          <div className="p-3.5 rounded-game-lg bg-[#0E1A2C] border border-slate-800">
            <h4 className="text-sm font-bold text-slate-100 leading-relaxed">
              {lang === 'bn' ? currentQ.promptBn : currentQ.promptEn}
            </h4>
          </div>

          {/* Options */}
          <div className="space-y-2">
            {currentQ.options.map((opt) => {
              const isSelected = userSelected === opt.id;
              const isOptionCorrect = opt.id === currentQ.correctOptionId;

              let btnStyle = 'bg-[#1E3148] hover:bg-[#253B56] border-slate-700 text-slate-200';
              if (userSelected) {
                if (isOptionCorrect) {
                  btnStyle = 'bg-[#142E28] border-questLime text-questLime shadow-[0_0_12px_rgba(163,243,107,0.3)]';
                } else if (isSelected) {
                  btnStyle = 'bg-red-950/40 border-red-500 text-red-300';
                }
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.id)}
                  disabled={!!userSelected}
                  className={`w-full p-3 rounded-game-lg border text-left text-xs font-semibold flex items-center justify-between transition-all ${btnStyle}`}
                >
                  <span>{lang === 'bn' ? opt.textBn : opt.textEn}</span>
                  {userSelected && isOptionCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-questLime shrink-0 ml-2" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Educational Feedback when answered */}
          {showExplanation && (
            <div
              className={`p-3 rounded-game-lg text-xs leading-relaxed space-y-1 animate-fadeIn border ${isCorrect
                ? 'bg-[#142E28] border-questLime/50 text-slate-200'
                : 'bg-[#1E293B] border-amber-500/50 text-slate-200'
                }`}
            >
              <span className="font-extrabold uppercase text-[10px] tracking-wider block text-questLime">
                {isCorrect ? '✓ Correct Answer!' : '💡 Correct Answer & Official Explanation:'}
              </span>
              <p>{lang === 'bn' ? currentQ.explanationBn : currentQ.explanationEn}</p>
            </div>
          )}

          {/* Next Question / Finish Button */}
          {userSelected && (
            <div className="pt-2 flex justify-end">
              <button
                onClick={handleNextQuestion}
                className="px-6 py-2.5 rounded-game bg-questLime hover:bg-questLime-hover text-midnight text-xs font-black shadow-lime-glow flex items-center space-x-1.5 transition-transform active:scale-95"
              >
                <span>
                  {currentQIndex === LEVEL_1_QUESTIONS.length - 1
                    ? lang === 'bn' ? 'সম্পন্ন করুন ও লেভেল ২ আনলক করুন' : 'Complete & Unlock Level 2'
                    : lang === 'bn' ? 'পরবর্তী প্রশ্ন' : 'Next Question'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

