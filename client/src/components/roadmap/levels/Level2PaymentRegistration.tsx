import React, { useState } from 'react';
import {
  CreditCard,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Calendar,
  AlertCircle,
  Smartphone,
  Building2,
  Layers,
} from 'lucide-react';
import { RoadmapNodeItem, UserProfile } from '@/types';
import { soundFx } from '@/lib/soundFx';

interface Level2PaymentRegistrationProps {
  node: RoadmapNodeItem;
  user?: UserProfile | null;
  onComplete: () => void;
  onClose: () => void;
  lang: 'en' | 'bn';
}

const LEVEL_2_QUESTIONS = [
  {
    id: 'l2_q1',
    promptEn: 'What is the standard payment installment breakdown for each semester at DIU?',
    promptBn: 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটিতে প্রতি সেমিস্টারে ফি প্রদানের স্ট্যান্ডার্ড কিস্তি বিন্যাস কোনটি?',
    options: [
      { id: 'a', textEn: '3 Installments: 40% at registration, 30% before midterm, 30% before final', textBn: '৩টি কিস্তি: ৪০% রেজিস্ট্রেশনের সময়, ৩০% মিডটার্মের আগে, ৩০% ফাইনালের আগে' },
      { id: 'b', textEn: 'Single 100% payment on the last day of graduation', textBn: 'গ্র্যাজুয়েশনের শেষ দিনে একবারে ১০০% পেমেন্ট' },
      { id: 'c', textEn: 'Daily cash payment at classroom door', textBn: 'ক্লাসরুমের দরজায় প্রতিদিন নগদ টাকা প্রদান' },
      { id: 'd', textEn: 'Payment only after finding a full-time job', textBn: 'চাকরি পাওয়ার পর একবারে সম্পূর্ণ ফি পরিশোধ' },
    ],
    correctOptionId: 'a',
    explanationEn: 'DIU operates a flexible 3-installment schedule per semester: 40% upon course registration, 30% before the midterm exam, and 30% before the final examination.',
    explanationBn: 'ডিআইইউর নিয়মানুযায়ী প্রতি সেমিস্টারের টিউশন ফি ৩টি কিস্তিতে (৪০%, ৩০%, ৩০%) পরিশোধের সুযোগ রয়েছে।',
  },
  {
    id: 'l2_q2',
    promptEn: 'What crucial reference number must students enter when paying tuition fees via bKash or online banking?',
    promptBn: 'বিকাশ বা অনলাইন ব্যাংকিংয়ে ফি প্রদানের সময় রেফারেন্স ঘরে কোন তথ্যটি দেওয়া আবশ্যক?',
    options: [
      { id: 'a', textEn: 'Student 11-digit DIU Student ID', textBn: 'শিক্ষার্থীর নিজস্ব ১১ ডিজিটের ডিআইইউ স্টুডেন্ট আইডি' },
      { id: 'b', textEn: 'Social media profile handle', textBn: 'সোশ্যাল মিডিয়া প্রোফাইলের ইউজারনেম' },
      { id: 'c', textEn: 'Classroom section letter only', textBn: 'শুধু ক্লাসের সেকশন নম্বর' },
      { id: 'd', textEn: 'No reference is needed', textBn: 'কোনো রেফারেন্স দেওয়ার প্রয়োজন নেই' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Entering the unique 11-digit Student ID as the transaction reference ensures instant automatic posting to your Student Portal ledger balance.',
    explanationBn: 'রেফারেন্স হিসেবে নিজস্ব ১১ ডিজিটের স্টুডেন্ট আইডি প্রদান করলে স্বয়ংক্রিয়ভাবে স্টুডেন্ট পোর্টালের অ্যাকাউন্টে ফি জমা হয়ে যায়।',
  },
  {
    id: 'l2_q3',
    promptEn: 'When must course advising and registration be completed each academic semester?',
    promptBn: 'প্রতি সেমিস্টারে কোর্স অ্যাডভাইজিং ও রেজিস্ট্রেশন কখন সম্পন্ন করতে হয়?',
    options: [
      { id: 'a', textEn: 'At the start of the semester before classes commence', textBn: 'সেমিস্টার শুরুর পূর্বে নির্ধারিত রেজিস্ট্রেশন সপ্তাহে' },
      { id: 'b', textEn: 'During the final examination week', textBn: 'ফাইনাল পরীক্ষার শেষ সপ্তাহে' },
      { id: 'c', textEn: 'After the final semester grades are published', textBn: 'সেমিস্টার পরীক্ষার ফলাফল প্রকাশের পর' },
      { id: 'd', textEn: 'Never, students can attend classes without registration', textBn: 'কখনোই না, রেজিস্ট্রেশন ছাড়াই ক্লাসে যাওয়া যায়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Course advising must be conducted with the assigned faculty advisor during the pre-semester registration window to generate valid class rosters and BLC modules.',
    explanationBn: 'ক্লাস শুরুর আগেই বিভাগীয় অ্যাডভাইজরের সাথে পরামর্শ করে কোর্স অ্যাডভাইজিং সম্পন্ন করা বাধ্যতামূলক।',
  },
  {
    id: 'l2_q4',
    promptEn: 'Which official university platform is used to track payment receipts, financial ledgers, and download exam admit cards?',
    promptBn: 'ফি পরিশোধের রশিদ, অ্যাকাউন্টের খতিয়ান ও পরীক্ষার প্রবেশপত্র ডাউনলোডের অফিসিয়াল প্ল্যাটফর্ম কোনটি?',
    options: [
      { id: 'a', textEn: 'DIU Student Portal (studentportal.diu.edu.bd)', textBn: 'ডিআইইউ স্টুডেন্ট পোর্টাল (studentportal.diu.edu.bd)' },
      { id: 'b', textEn: 'Public Facebook page comment section', textBn: 'ফেসবুক পেইজের কমেন্ট বক্স' },
      { id: 'c', textEn: 'Generic Wikipedia article', textBn: 'উইকিপিডিয়ার পাতা' },
      { id: 'd', textEn: 'YouTube video description box', textBn: 'ইউটিউব ভিডিও ডেসক্রিপশন বক্স' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The DIU Student Portal is the authenticated central management system where students review account statements, pay slips, and download examination admit cards.',
    explanationBn: 'ডিআইইউ স্টুডেন্ট পোর্টাল (studentportal.diu.edu.bd) হলো শিক্ষার্থীদের ফলাফল, পেমেন্ট হিস্ট্রি ও অ্যাডমিট কার্ড পাওয়ার কেন্দ্রীয় পোর্টাল।',
  },
  {
    id: 'l2_q5',
    promptEn: 'What happens if a student misses official course advising and attends classes unregistered?',
    promptBn: 'কোনো শিক্ষার্থী যদি অফিসিয়াল অ্যাডভাইজিং সম্পন্ন না করে ক্লাসে উপস্থিত থাকে, তবে কী সমস্যা হবে?',
    options: [
      { id: 'a', textEn: 'Marks cannot be recorded on BLC, and semester credits will be forfeited', textBn: 'বিএলসিতে নম্বর এন্ট্রি করা যাবে না এবং সেমিস্টার ক্রেডিট বাতিল হবে' },
      { id: 'b', textEn: 'The student automatically receives 4.00 CGPA', textBn: 'শিক্ষার্থী স্বয়ংক্রিয়ভাবে ৪.০০ সিজিপিএ পাবে' },
      { id: 'c', textEn: 'The university sends a cash prize', textBn: 'বিশ্ববিদ্যালয় তাকে নগদ পুরস্কার প্রদান করবে' },
      { id: 'd', textEn: 'Nothing happens, advising is completely optional', textBn: 'কোনো সমস্যা হবে না, অ্যাডভাইজিং সম্পূর্ণ ঐচ্ছিক' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Faculty can only submit coursework and exam grades for students on the official semester roster. Unregistered attendance cannot be credited under university regulations.',
    explanationBn: 'রেজিস্ট্রেশনহীন শিক্ষার্থীদের পরীক্ষার খাতা ও অ্যাসাইনমেন্ট বিএলসি পোর্টালে সাবমিট করা যায় না, ফলে সেমিস্টার অকার্যকর হয়ে যাবে।',
  },
];

export const Level2PaymentRegistration: React.FC<Level2PaymentRegistrationProps> = ({
  node,
  onComplete,
  lang,
}) => {
  const [currentCard, setCurrentCard] = useState<number>(0);
  const [inQuiz, setInQuiz] = useState<boolean>(false);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  const totalCards = 3;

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

  const currentQ = LEVEL_2_QUESTIONS[currentQIndex];
  const userSelected = selectedOptions[currentQ?.id];
  const isCorrect = userSelected === currentQ?.correctOptionId;

  const handleSelectOption = (optId: string) => {
    if (selectedOptions[currentQ.id]) return;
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
    if (currentQIndex < LEVEL_2_QUESTIONS.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {!inQuiz ? (
        /* =================================================================== */
        /* 3 SEQUENTIAL INFORMATION CARDS                                      */
        /* =================================================================== */
        <div className="space-y-4">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-discoveryBlue">
              <CreditCard className="w-4 h-4" />
              <span>
                {lang === 'bn'
                  ? `পেমেন্ট ও রেজিস্ট্রেশন • কার্ড ${currentCard + 1} / ${totalCards}`
                  : `Payment & Registration • Card ${currentCard + 1} of ${totalCards}`}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${currentCard === idx ? 'w-6 bg-questLime shadow-lime-glow-sm' : 'w-2 bg-slate-700'
                    }`}
                />
              ))}
            </div>
          </div>

          {/* CARD 1: Registration Process & Requirements */}
          {currentCard === 0 && (
            <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-questLime tracking-wider">
                    Step-by-Step Procedure
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                    {lang === 'bn' ? 'রেজিস্ট্রেশন প্রক্রিয়া ও প্রয়োজনীয় শর্তাবলি' : 'Registration Process & Requirements'}
                  </h3>
                </div>
                <div className="p-2 rounded-full bg-questLime/20 text-questLime">
                  <Layers className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    step: '1',
                    title: 'ভর্তি নিশ্চিতকরণ ও আইডি গ্রহণ (Admission Confirmation)',
                    desc: 'ভর্তি ফি প্রদানের পর অ্যাকাউন্টস ও অ্যাডমিশন ডেস্ক থেকে স্থায়ী ১১ ডিজিটের স্টুডেন্ট আইডি ও পোর্টাল লগইন টোকেন সংগ্রহ করতে হয়।',
                  },
                  {
                    step: '2',
                    title: 'স্টুডেন্ট পোর্টাল সচলকরণ (Student Portal Activation)',
                    desc: 'studentportal.diu.edu.bd পোর্টালে প্রথমবার লগইন করে পাসওয়ার্ড পরিবর্তন এবং নিজের প্রোফাইল ও বায়োমেট্রিক তথ্য যাচাই সম্পন্ন করতে হয়।',
                  },
                  {
                    step: '3',
                    title: 'বিভাগীয় কোর্স অ্যাডভাইজিং (Department Course Advising)',
                    desc: 'প্রতি সেমিস্টার শুরুর আগে নির্দিষ্ট ফ্যাকাল্টি অ্যাডভাইজরের সাথে সাক্ষাৎ করে ১২-১৫ ক্রেডিটের বিষয় নির্বাচন ও সেমিস্টার রুটিন অনুমোদন নিতে হয়।',
                  },
                  {
                    step: '4',
                    title: 'বিএলসি ক্লাস এনরোলমেন্ট (BLC Virtual Enrollment)',
                    desc: 'অ্যাডভাইজিং সম্পন্ন হওয়ার সাথে সাথে স্বয়ংক্রিয়ভাবে ব্লেন্ডেড লার্নিং সেন্টারে (elearn.daffodilvarsity.edu.bd) সেমিস্টার কোর্স ও লেকচার সামগ্রী উন্মুক্ত হয়।',
                  },
                ].map((item) => (
                  <div key={item.step} className="p-3 rounded-game-lg bg-[#0E1A2C] border border-slate-800 flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-questLime text-midnight font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-extrabold text-slate-100">{item.title}</h4>
                      <p className="text-[11px] text-slate-300 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CARD 2: Admission and Semester Payment Information */}
          {currentCard === 1 && (
            <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-discoveryBlue tracking-wider">
                    Financial Schedule & Policy
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                    {lang === 'bn' ? 'ভর্তি ও সেমিস্টার পেমেন্ট সংক্রান্ত তথ্যাবলি' : 'Admission & Semester Payment Information'}
                  </h3>
                </div>
                <div className="p-2 rounded-full bg-discoveryBlue/20 text-discoveryBlue">
                  <Calendar className="w-5 h-5" />
                </div>
              </div>

              {/* 3 Installments Highlight Card */}
              <div className="p-3.5 rounded-game-lg bg-[#142E28] border border-questLime/40 space-y-2">
                <span className="text-[10px] font-black uppercase text-questLime tracking-wider block">
                  ৩ কিস্তির সেমিস্টার পেমেন্ট পলিসি (3-Installment Semester Schedule)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div className="bg-[#0E1A2C] p-2.5 rounded-game border border-slate-800">
                    <span className="text-questLime font-extrabold block">১ম কিস্তি: ৪০%</span>
                    <span className="text-[10px] text-slate-300">সেমিস্টার রেজিস্ট্রেশন ও ক্লাস শুরুর সময় প্রদেয়।</span>
                  </div>
                  <div className="bg-[#0E1A2C] p-2.5 rounded-game border border-slate-800">
                    <span className="text-discoveryBlue font-extrabold block">২য় কিস্তি: ৩০%</span>
                    <span className="text-[10px] text-slate-300">মিডটার্ম পরীক্ষার পূর্বে অ্যাডমিট কার্ড তোলার জন্য।</span>
                  </div>
                  <div className="bg-[#0E1A2C] p-2.5 rounded-game border border-slate-800">
                    <span className="text-amber-300 font-extrabold block">৩য় কিস্তি: ৩০%</span>
                    <span className="text-[10px] text-slate-300">ফাইনাল পরীক্ষার পূর্বে বাকি সম্পূর্ণ বকেয়া পরিশোধ।</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
                <p>
                  • <strong>ভর্তিকালীন ফি:</strong> ভর্তির সময় বিভাগভেদে সাধারণত ৳১৫,০০০ থেকে ৳৩০,০০০ টাকা প্রাথমিক ডিপোজিট হিসেবে প্রদান করতে হয় যা প্রথম সেমিস্টারের মূল ফির সাথে সমন্বয় করা হয়।
                </p>
                <p>
                  • <strong>লেজার স্বচ্ছতা:</strong> স্টুডেন্ট পোর্টালের 'Accounts Ledger' সেকশনে প্রতিটি লেনদেন, মোট বকেয়া, সেমিস্টার ক্রেডিট ফি এবং প্রযোজ্য ওয়েভার স্বয়ংক্রিয়ভাবে রিয়েল-টাইমে প্রদর্শিত হয়।
                </p>
              </div>
            </div>
          )}

          {/* CARD 3: Payment Methods, Procedures, and Important Guidelines */}
          {currentCard === 2 && (
            <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-amber-400 tracking-wider">
                    Channels, Verification & Rules
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                    {lang === 'bn' ? 'পেমেন্ট পদ্ধতি, নিয়ম ও গুরুত্বপূর্ণ নির্দেশনা' : 'Payment Methods, Procedures & Essential Guidelines'}
                  </h3>
                </div>
                <div className="p-2 rounded-full bg-amber-400/20 text-amber-400">
                  <Smartphone className="w-5 h-5" />
                </div>
              </div>

              {/* Payment Gateways */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-game bg-[#0E1A2C] border border-slate-800 space-y-1">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-questLime" />
                    <span className="font-extrabold text-questLime">মোবাইল ব্যাংকিং (bKash/Nagad/Rocket)</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-tight">
                    বিকাশ অ্যাপে 'Make Payment' অপশনে গিয়ে DIU মার্চেন্ট অ্যাকাউন্ট সিলেক্ট করুন এবং রেফারেন্স ঘরে অবশ্যই নিজের ১১ ডিজিটের স্টুডেন্ট আইডি দিন।
                  </p>
                </div>

                <div className="p-2.5 rounded-game bg-[#0E1A2C] border border-slate-800 space-y-1">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-discoveryBlue" />
                    <span className="font-extrabold text-discoveryBlue">ক্যাম্পাস ব্যাংক বুথ ও কার্ড পেমেন্ট</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-tight">
                    ড্যাফোডিল স্মার্ট সিটিতে সাউথইস্ট ব্যাংক, প্রাইম ব্যাংক ও ইস্টার্ন ব্যাংকের নিজস্ব বুথ রয়েছে। এছাড়া ভিসা ও মাস্টারকার্ডে অনলাইনে ফি দেওয়া যায়।
                  </p>
                </div>
              </div>

              {/* Guidelines Box */}
              <div className="p-3 rounded-game-lg bg-[#142336] border border-amber-500/40 text-xs space-y-1 text-slate-200">
                <h4 className="font-bold text-amber-400 flex items-center gap-1.5 text-[11px]">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>গুরুত্বপূর্ণ আর্থিক সতর্কতা:</span>
                </h4>
                <ul className="list-disc list-inside space-y-0.5 text-[11px] text-slate-300 pl-1">
                  <li>পেমেন্ট সম্পন্ন হওয়ার পর ট্রানজ্যাকশন আইডি ও এসএমএস সংরক্ষণ করুন।</li>
                  <li>বিলম্ব ফি এড়াতে প্রতি সেমিস্টারে ঘোষিত ডেডলাইনের পূর্বে কিস্তি পরিশোধ করুন।</li>
                  <li>কোনো ট্রানজ্যাকশন নিয়ে জটিলতা হলে অ্যাডমিন ভবনের অ্যাকাউন্টস বিভাগে স্লিপসহ যোগাযোগ করুন।</li>
                </ul>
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
        /* 5-QUESTION QUIZ SYSTEM                                              */
        /* =================================================================== */
        <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-questLime tracking-wider">
                Interactive Quiz • Level 2 Verification
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                {lang === 'bn' ? `প্রশ্ন ${currentQIndex + 1} / ${LEVEL_2_QUESTIONS.length}` : `Question ${currentQIndex + 1} of ${LEVEL_2_QUESTIONS.length}`}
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
                  {currentQIndex === LEVEL_2_QUESTIONS.length - 1
                    ? lang === 'bn' ? 'সম্পন্ন করুন ও লেভেল ৩ আনলক করুন' : 'Complete & Unlock Level 3'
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

