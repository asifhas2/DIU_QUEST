import React, { useState } from 'react';
import {
  GitBranch,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { RoadmapNodeItem, UserProfile } from '@/types';
import { soundFx } from '@/lib/soundFx';

interface Level5SkillsTreeProps {
  node: RoadmapNodeItem;
  user?: UserProfile | null;
  onComplete: () => void;
  onClose: () => void;
  lang: 'en' | 'bn';
}

const SKILL_YEARS = [
  {
    yearNum: 1,
    title: 'First Year – Foundation Skills',
    titleBn: 'প্রথম বর্ষ – মৌলিক ভিত্তি ও প্রোগ্রামিং সূচনা',
    badge: 'Year 1 Foundation',
    color: '#10B981',
    icon: '🌱',
    skills: [
      { name: 'Programming Fundamentals', desc: 'Mastery of C and Python: syntax, control flows, loops, functions, memory model, and debugging.' },
      { name: 'Problem-Solving & Logic', desc: 'Solving 100+ basic algorithmic problems on platforms like HackerRank, Beecrowd, and Codeforces.' },
      { name: 'Communication & Soft Skills', desc: 'Professional English proficiency, technical writing, presentation skills, and constructive team communication.' },
      { name: 'Basic Computer Science', desc: 'Discrete mathematics, digital logic design, Boolean algebra, and computer organization fundamentals.' },
      { name: 'Developer Tooling & Git', desc: 'Version control using Git & GitHub, Linux bash terminal commands, VS Code shortcuts, and touch typing.' },
    ],
    milestone: 'Milestone: Build your first functional CLI program and earn your first 50 badges on HackerRank.',
  },
  {
    yearNum: 2,
    title: 'Second Year – Skill Development',
    titleBn: 'দ্বিতীয় বর্ষ – অ্যালগরিদম, ওওপি ও ডাটাবেস দক্ষতা',
    badge: 'Year 2 Development',
    color: '#3B82F6',
    icon: '⚡',
    skills: [
      { name: 'Data Structures & Algorithms (DSA)', desc: 'Arrays, Linked Lists, Stacks, Queues, Binary Trees, Graphs, Sorting (Merge, Quick), BFS/DFS, and Big-O asymptotic analysis.' },
      { name: 'Object-Oriented Programming (OOP)', desc: 'Deep dive into Java/C++/Python with Encapsulation, Inheritance, Polymorphism, Abstraction, and SOLID architecture principles.' },
      { name: 'Database Management Systems (DBMS)', desc: 'Relational schema modeling, SQL normalization, complex joins, indexing, PostgreSQL, and document NoSQL databases.' },
      { name: 'Web Development Fundamentals', desc: 'Semantic HTML5, modern CSS/Tailwind, JavaScript ES6+, asynchronous Fetch API, and client-server REST architectures.' },
      { name: 'Collaborative Project Development', desc: 'Team-based software engineering using Git feature branches, pull requests, and agile scrum sprints.' },
    ],
    milestone: 'Milestone: Develop and deploy a full-stack CRUD application with authentication and persistent database storage.',
  },
  {
    yearNum: 3,
    title: 'Third Year – Specialization and Experience',
    titleBn: 'তৃতীয় বর্ষ – স্পেশালাইজেশন, ক্লাউড ও হ্যাকাথন অভিজ্ঞতা',
    badge: 'Year 3 Specialization',
    color: '#F59E0B',
    icon: '🚀',
    skills: [
      { name: 'Career Track Specialization', desc: 'Choosing your domain: Full-Stack Engineering (React/Node/Spring), AI & Machine Learning, Cloud & DevOps, or Cybersecurity.' },
      { name: 'Industry-Relevant Toolchains', desc: 'Hands-on experience with Docker containerization, CI/CD automated pipelines, AWS/GCP cloud hosting, and microservices.' },
      { name: 'Production-Grade Projects', desc: 'Architecting scalable applications with JWT authentication, Redis caching, message queues, and automated unit testing.' },
      { name: 'Hackathons & Competitions', desc: 'Participating in national collegiate hackathons, ICPC regional preliminaries, and contributing to open-source GitHub projects.' },
      { name: 'Internship Preparation', desc: 'Drafting an industry-ready resume, building showcase repositories, and networking with university tech club alumni.' },
    ],
    milestone: 'Milestone: Lead a team in a national hackathon and build a production-grade microservice or AI system.',
  },
  {
    yearNum: 4,
    title: 'Fourth Year – Career Preparation',
    titleBn: 'চতুর্থ বর্ষ – ক্যাপস্টোন প্রজেক্ট, ইন্টার্নশিপ ও চাকরি প্রস্তুতি',
    badge: 'Year 4 Career Launch',
    color: '#A3F36B',
    icon: '🎓',
    skills: [
      { name: 'Capstone Final-Year Project & Thesis', desc: 'Building a comprehensive real-world software system or scientific research publication in IEEE/Scopus format.' },
      { name: 'Industry Internship Immersion', desc: '3 to 6 months full-time workplace internship at a software company, corporate enterprise, or tech startup.' },
      { name: 'Portfolio & GitHub Showcase', desc: 'Curating 3-4 pinned GitHub repositories with clean documentation, live demos, and a custom personal portfolio site.' },
      { name: 'Technical & System Design Interviews', desc: 'Mastering LeetCode Medium algorithms, system design principles (load balancers, caching, DB scaling), and behavioral STAR method.' },
      { name: 'Job Applications & Recruitment', desc: 'Applying via LinkedIn, BDJobs, participating in DIU CDC Job Utshob, mock interviews, and negotiating job offers.' },
    ],
    milestone: 'Milestone: Successfully graduate with a verified corporate internship, polished portfolio, and a full-time software engineering job offer.',
  },
];

const LEVEL_5_QUESTIONS = [
  {
    id: 'l5_q1',
    promptEn: 'Which essential programming languages and foundational skills form the core of the First Year curriculum?',
    promptBn: 'প্রথম বর্ষের কারিকুলামে কোন প্রোগ্রামিং ভাষা ও প্রাথমিক দক্ষতার ওপর সর্বাধিক গুরুত্ব দেওয়া হয়?',
    options: [
      { id: 'a', textEn: 'C, Python, basic problem-solving, and Git version control', textBn: 'সি, পাইথন, প্রাথমিক প্রবলেম সলভিং ও গিট' },
      { id: 'b', textEn: 'Only playing video games', textBn: 'শুধু ভিডিও গেম খেলা' },
      { id: 'c', textEn: 'Rocket design formulas only', textBn: 'রকেট তৈরির সূত্র' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'First-year studies focus on mastering structured programming in C/Python, algorithmic problem-solving, and Git version control.',
    explanationBn: 'প্রথম বর্ষে প্রোগ্রামিংয়ের মূল ভিত্তি হিসেবে সি ও পাইথন ভাষা এবং গিট ও প্রবলেম সলভিং শেখা অত্যন্ত জরুরি।',
  },
  {
    id: 'l5_q2',
    promptEn: 'What crucial software engineering concepts are learned in the Second Year to write clean, scalable code?',
    promptBn: 'দ্বিতীয় বর্ষে পরিচ্ছন্ন ও স্কেলেবল কোড লেখার জন্য কোন গুরুত্বপূর্ণ বিষয়গুলো শেখানো হয়?',
    options: [
      { id: 'a', textEn: 'Data Structures & Algorithms (DSA), OOP, and Relational Databases', textBn: 'ডাটা স্ট্রাকচার ও অ্যালগরিদম (DSA), ওওপি ও ডাটাবেস' },
      { id: 'b', textEn: 'Astrology charts', textBn: 'জ্যোতিষশাস্ত্রের ছক' },
      { id: 'c', textEn: 'Typing with one finger only', textBn: 'এক আঙুলে টাইপিং' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Second year solidifies computational foundations: DSA, Object-Oriented Programming (OOP) in Java/C++, and SQL database management.',
    explanationBn: 'দ্বিতীয় বর্ষে অ্যালগরিদম, ডাটা স্ট্রাকচার, অবজেক্ট-ওরিয়েন্টেড প্রোগ্রামিং (OOP) ও এসকিউএল ডাটাবেস আয়ত্ত করতে হয়।',
  },
  {
    id: 'l5_q3',
    promptEn: 'What is the primary objective of a student in their Third Year of university?',
    promptBn: 'তৃতীয় বর্ষে একজন শিক্ষার্থীর প্রধান লক্ষ্য কী হওয়া উচিত?',
    options: [
      { id: 'a', textEn: 'Choose a career specialization, master modern industry tools (Docker/Cloud), and join hackathons', textBn: 'নির্দিষ্ট ক্যারিয়ার ট্র্যাকে স্পেশালাইজেশন, ক্লাউড/ডকার টুলস ও হ্যাকাথনে অংশ নেওয়া' },
      { id: 'b', textEn: 'Stop attending classes entirely', textBn: 'ক্লাসে যাওয়া পুরোপুরি বন্ধ করা' },
      { id: 'c', textEn: 'Delete all GitHub accounts', textBn: 'গিটহাব অ্যাকাউন্ট মুছে ফেলা' },
      { id: 'd', textEn: 'Wait until graduation before writing any code', textBn: 'গ্র্যাজুয়েশন পর্যন্ত কোনো কোড না লেখা' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Third year is the inflection point where students pick a specialization (Full-stack, AI, Cloud, Cyber), master industry tools, and build competitive resumes.',
    explanationBn: 'তৃতীয় বর্ষে নিজের ট্র্যাক নির্বাচন (যেমন: ওয়েব, এআই বা সাইবার), ক্লাউড টুলস এবং হ্যাকাথনে অংশ নিয়ে বাস্তব অভিজ্ঞতা অর্জন করতে হয়।',
  },
  {
    id: 'l5_q4',
    promptEn: 'What major practical milestones must a student complete during their Fourth (Final) Year?',
    promptBn: 'চতুর্থ বর্ষে (ফাইনাল ইয়ার) শিক্ষার্থীদের কোন দুটি মূল ব্যবহারিক মাইলফলক সম্পন্ন করতে হয়?',
    options: [
      { id: 'a', textEn: 'Capstone Project / Thesis, and an Industry Internship', textBn: 'ক্যাপস্টোন প্রজেক্ট/থিসিস এবং ইন্ডাস্ট্রিয়াল ইন্টার্নশিপ' },
      { id: 'b', textEn: 'Only buying a graduation gown', textBn: 'শুধু গাউন কিনে ছবি তোলা' },
      { id: 'c', textEn: 'Primary school homework', textBn: 'প্রাথমিক স্কুলের বাড়ির কাজ' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Fourth-year students defend their capstone research thesis and complete a 3-6 month professional internship in the tech industry.',
    explanationBn: 'চতুর্থ বর্ষে পূর্ণাঙ্গ ক্যাপস্টোন সফটওয়্যার প্রজেক্ট/গবেষণা থিসিস এবং প্রতিষ্ঠানে ইন্টার্নশিপ সম্পন্ন করা বাধ্যতামূলক।',
  },
  {
    id: 'l5_q5',
    promptEn: 'Which framework is widely recommended for answering behavioral interview questions during job applications?',
    promptBn: 'চাকরির ইন্টারভিউতে আচরণগত প্রশ্নের উত্তর দেওয়ার জন্য কোন বিশ্বখ্যাত ফ্রেমওয়ার্ক অনুসরণ করা হয়?',
    options: [
      { id: 'a', textEn: 'STAR Method (Situation, Task, Action, Result)', textBn: 'স্টার মেথড (STAR: সিচুয়েশন, টাস্ক, অ্যাকশন, রেজাল্ট)' },
      { id: 'b', textEn: 'GUESS Method (Guess, Uncertainty, Excuse, Silence)', textBn: 'অনুমান ভিত্তিক উত্তর' },
      { id: 'c', textEn: 'Blaming others method', textBn: 'অন্যের ওপর দোষ চাপানো' },
      { id: 'd', textEn: 'Reading random song lyrics', textBn: 'গানের কথা বলা' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The STAR Method (Situation, Task, Action, Result) is the gold standard for structuring compelling, data-driven behavioral interview responses.',
    explanationBn: 'ইন্টারভিউতে নিজের অভিজ্ঞতা ও নেতৃত্বের প্রমাণ দিতে ‘স্টার’ (STAR) পদ্ধতি বিশ্বব্যাপী সবচেয়ে কার্যকর ও প্রশংসিত।',
  },
];

export const Level5SkillsTree: React.FC<Level5SkillsTreeProps> = ({
  node,
  user: _user,
  onComplete,
  lang,
}) => {
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [inQuiz, setInQuiz] = useState<boolean>(false);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  const totalCards = SKILL_YEARS.length; // 4 cards
  const currentYear = SKILL_YEARS[currentCardIndex];

  const handleNextCard = () => {
    soundFx.playNodeClick();
    if (currentCardIndex < totalCards - 1) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      setInQuiz(true);
      setCurrentQIndex(0);
    }
  };

  const handlePrevCard = () => {
    soundFx.playNodeClick();
    if (currentCardIndex > 0) {
      setCurrentCardIndex((prev) => prev - 1);
    }
  };

  const currentQ = LEVEL_5_QUESTIONS[currentQIndex];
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
    if (currentQIndex < LEVEL_5_QUESTIONS.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {!inQuiz ? (
        /* =================================================================== */
        /* 4 SEQUENTIAL CARDS (ONE FOR EACH ACADEMIC YEAR 1-4)                 */
        /* =================================================================== */
        <div className="space-y-4">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-questLime">
              <GitBranch className="w-4 h-4" />
              <span>
                {lang === 'bn'
                  ? `স্কিল ট্রি রোডম্যাপ • বছর ${currentCardIndex + 1} / ${totalCards}`
                  : `Year 1–4 Skills Tree • Year ${currentCardIndex + 1} of ${totalCards}`}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {SKILL_YEARS.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${currentCardIndex === idx ? 'w-6 bg-questLime shadow-lime-glow-sm' : 'w-2 bg-slate-700'
                    }`}
                />
              ))}
            </div>
          </div>

          {/* Sequential Academic Year Card */}
          <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
            {/* Card Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{currentYear.icon}</span>
                <div>
                  <span
                    className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider"
                    style={{ backgroundColor: `${currentYear.color}25`, color: currentYear.color, border: `1px solid ${currentYear.color}50` }}
                  >
                    {currentYear.badge}
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                    {lang === 'bn' ? currentYear.titleBn : currentYear.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* Skills Checklist Grid */}
            <div className="space-y-2">
              {currentYear.skills.map((skill, idx) => (
                <div key={idx} className="p-2.5 rounded-game bg-[#0E1A2C] border border-slate-800 flex items-start gap-2.5 text-xs">
                  <span className="w-5 h-5 rounded-full bg-questLime/20 border border-questLime/40 text-questLime font-bold flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                    {idx + 1}
                  </span>
                  <div>
                    <h4 className="font-extrabold text-slate-100">{skill.name}</h4>
                    <p className="text-[11px] text-slate-300 leading-tight mt-0.5">{skill.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Year Milestone Callout */}
            <div className="p-3 rounded-game-lg bg-[#142E28] border border-questLime/40 flex items-center gap-2 text-xs font-bold text-questLime">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{currentYear.milestone}</span>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handlePrevCard}
              disabled={currentCardIndex === 0}
              className="px-3.5 py-2 rounded-game bg-[#1E3148] hover:bg-[#253B56] disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold text-slate-300 flex items-center space-x-1.5 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'পূর্ববর্তী বছর' : 'Previous Year'}</span>
            </button>

            <button
              onClick={handleNextCard}
              className="px-5 py-2.5 rounded-game bg-questLime hover:bg-questLime-hover text-midnight text-xs font-extrabold shadow-lime-glow flex items-center space-x-1.5 transition-transform active:scale-95"
            >
              <span>
                {currentCardIndex === totalCards - 1
                  ? lang === 'bn' ? 'কুইজ শুরু করুন (৫টি প্রশ্ন)' : 'Start 5 Skills Questions'
                  : lang === 'bn' ? 'পরবর্তী বছর' : 'Next Year'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* =================================================================== */
        /* 5-QUESTION SKILLS TREE QUIZ                                         */
        /* =================================================================== */
        <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-questLime tracking-wider">
                Level 5 Skills Verification Quiz
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                {lang === 'bn' ? `প্রশ্ন ${currentQIndex + 1} / ${LEVEL_5_QUESTIONS.length}` : `Question ${currentQIndex + 1} of ${LEVEL_5_QUESTIONS.length}`}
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
                  {currentQIndex === LEVEL_5_QUESTIONS.length - 1
                    ? lang === 'bn' ? 'সম্পন্ন করুন ও লেভেল ৬ আনলক করুন' : 'Complete & Unlock Level 6'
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

