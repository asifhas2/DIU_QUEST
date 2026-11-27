import React, { useState } from 'react';
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { RoadmapNodeItem, UserProfile } from '@/types';
import { soundFx } from '@/lib/soundFx';
import { SubLevelMosque } from '../sublevels/SubLevelMosque';
import { SubLevelFoodCourt } from '../sublevels/SubLevelFoodCourt';
import { SubLevelClubHub } from '../sublevels/SubLevelClubHub';
import { SubLevelLabsCluster } from '../sublevels/SubLevelLabsCluster';
import { SubLevelSportsHub } from '../sublevels/SubLevelSportsHub';
import { SubLevelHallsHub } from '../sublevels/SubLevelHallsHub';
import { SubLevelZooBonomaya } from '../sublevels/SubLevelZooBonomaya';

interface Level4OpenCampusHubProps {
  node: RoadmapNodeItem;
  user?: UserProfile | null;
  onComplete: () => void;
  onClose: () => void;
  lang: 'en' | 'bn';
}

const CAMPUS_ZONES = [
  {
    id: 'zone_mosque',
    name: 'DIU Central Mosque',
    nameBn: 'ডিআইইউ কেন্দ্রীয় মসজিদ',
    subtitle: 'Spiritual Center & Architectural Marvel',
    imageUrl: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1400&q=80',
    color: '#06B6D4',
    icon: '🕌',
    details: [
      'The DIU Central Mosque is an iconic architectural masterpiece located at Daffodil Smart City, featuring a majestic emerald dome, four slender minarets, and illuminated archways.',
      'It accommodates over 5,000 worshippers across air-conditioned multi-level prayer halls, featuring a serene outdoor ablution pool and spiritual study library.',
      'Open daily to students, faculty, and visitors, fostering peace, ethical reflection, and community brotherhood across the smart campus.',
    ],
    highlight: 'Capacity: 5,000+ worshippers • Sustainable natural ventilation & rainwater harvesting.',
  },
  {
    id: 'zone_food_court',
    name: 'Food Court & Green Garden Pavilion',
    nameBn: 'ফুড কোর্ট ও গ্রিন গার্ডেন প্যাভিলিয়ন',
    subtitle: 'Vibrant Multi-Cuisine Dining & Open-Air Pergola',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    color: '#EC4899',
    icon: '🍱',
    details: [
      'A multi-tier timber dining pavilion surrounded by outdoor dining tables with colorful parasols, offering hygienic subsidized meals and healthy snacks.',
      'Features international and local culinary kiosks serving breakfast, fresh juices, Asian cuisine, and nutritious university meal plans.',
      'Adjacent to the landscaped flowerbeds and green walkways, serving as the central social crossroads where freshers, seniors, and teachers connect.',
    ],
    highlight: 'Hygienic multi-cuisine counters • Subsidized fresh student meals daily from 8:00 AM to 9:00 PM.',
  },
  {
    id: 'zone_halls',
    name: 'YKSG & RASG Residence Halls',
    nameBn: 'ওয়াইকেএসজি ও আরএএসজি আবাসিক হল',
    subtitle: 'Younus Khan & Rowshan Ara Scholar Gardens',
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80',
    color: '#F59E0B',
    icon: '🔑',
    details: [
      'Multi-story modern student dormitories: Younus Khan Scholar Garden (YKSG Male) & Rowshan Ara Scholar Garden (RASG Female) providing home-away-from-home living.',
      'Equipped with 24/7 high-speed fiber WiFi, dedicated study rooms, common gymnasiums, indoor sports halls, dining dining facilities, and laundry service.',
      'Secured with biometric access control, CCTV surveillance, professional resident hall tutors, and regular cultural and sports tournaments.',
    ],
    highlight: 'Capacity for 4,000+ residents • 24/7 biometric security, continuous electricity backup & high-speed internet.',
  },
  {
    id: 'zone_sports',
    name: 'Sports & Arena Complex',
    nameBn: 'স্পোর্টস অ্যান্ড অ্যারেনা কমপ্লেক্স',
    subtitle: 'Full-Scale Stadium, Running Track & Floodlights',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
    color: '#EAB308',
    icon: '🏆',
    details: [
      'An expansive international-standard athletic sports complex with a lush emerald football pitch, red Olympic running track, and cricket nets.',
      'Equipped with 4 tall stadium floodlight towers with halogen banks, enabling night football matches, annual athletic meets, and Department Derby championships.',
      'Features sideline spectator grandstand bleachers, basketball and volleyball courts, and modern changing locker facilities.',
    ],
    highlight: 'Full-sized football ground & cricket nets • Hosts the prestigious annual DIU Department Derby.',
  },
  {
    id: 'zone_labs',
    name: 'Official Labs Cluster',
    nameBn: 'অফিসিয়াল ল্যাবরেটরি ক্লাস্টার',
    subtitle: 'Knowledge Tower & Academic High-Tech Sanctum',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    color: '#10B981',
    icon: '🔬',
    details: [
      'A dense concentration of state-of-the-art engineering laboratories in Knowledge Tower and Academic Buildings.',
      'Includes the Data Science & AI Research Lab, FabLab DIU (3D printers, CNC laser cutters), Robotics & IoT Lab, and SQA Testing Labs.',
      'Students conduct hands-on experiments, capstone hardware-software prototyping, and faculty-guided scientific research for international publications.',
    ],
    highlight: 'Over 25+ specialized technical labs • $5M+ invested in research instrumentation & cloud servers.',
  },
  {
    id: 'zone_clubs',
    name: 'Clubs & CPC 4-Wings Hub',
    nameBn: 'ক্লাবস ও সিপিসি ৪-উইংস হাব',
    subtitle: 'Co-Curricular Leadership & Innovation Center',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    color: '#3B82F6',
    icon: '⭐',
    details: [
      'The vibrant nerve center for 30+ co-curricular clubs, anchored by the renowned DIU Computer and Programming Club (CPC).',
      'DIU CPC operates 4 distinct specialized wings: ACM Contest Wing, Software Development Wing, Cyber Security Wing, and Research Wing.',
      'Also houses the DIU Debating Club, Cultural Club, Robotics Club, Rover Scouts, and Volunteer Service Club.',
    ],
    highlight: '30+ active student clubs • Organizes national hackathons, cultural fests, and leadership bootcamps.',
  },
  {
    id: 'zone_zoo',
    name: 'Zoo & Bonomaya Green Ecosystem',
    nameBn: 'চিড়িয়াখানা ও বনমায়া গ্রিন ইকোলজিক্যাল জোন',
    subtitle: 'Eco-Friendly Wildlife Sanctuary & Lake Promenade',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    color: '#84CC16',
    icon: '🌿',
    details: [
      'A unique 150+ acre eco-friendly sanctuary featuring deer enclosures, bird aviaries, herbal medicinal tree orchards, and peaceful lotus ponds.',
      'Integrated with the Birulia lakeside promenade, arched wooden pedestrian footbridges, and pedal boats for student relaxation.',
      'Demonstrates DIU commitment to UI GreenMetric World University Rankings as Bangladesh’s top green sustainable campus.',
    ],
    highlight: 'Ranked #1 Green Campus in Bangladesh • Deer park, fruit orchards, and scenic pedal boating lake.',
  },
];

const LEVEL_4_QUESTIONS = [
  {
    id: 'l4_q1',
    promptEn: 'How many worshippers can the DIU Central Mosque accommodate in its multi-level prayer halls?',
    promptBn: 'ডিআইইউ কেন্দ্রীয় মসজিদ তার বহুতল প্রার্থনা হলে কতজন মুসল্লি ধারণ করতে পারে?',
    options: [
      { id: 'a', textEn: 'Over 5,000 worshippers', textBn: '৫,০০০-এর বেশি মুসল্লি' },
      { id: 'b', textEn: 'Only 50 people', textBn: 'মাত্র ৫০ জন' },
      { id: 'c', textEn: 'Exactly 12 people', textBn: '১২ জন' },
      { id: 'd', textEn: 'Zero, it is only a decorative model', textBn: 'কেউ নয়, এটি শুধু ডেকোরেশন' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The grand DIU Central Mosque is built to accommodate over 5,000 worshippers with modern facilities and natural ventilation.',
    explanationBn: 'ডিআইইউ কেন্দ্রীয় মসজিদ সাভার ক্যাম্পাসে ৫,০০০ এর অধিক মুসল্লি ধারণক্ষমতাসম্পন্ন একটি নান্দনিক উপাসনালয়।',
  },
  {
    id: 'l4_q2',
    promptEn: 'What are the names of the two main student residence dormitory complexes at Daffodil Smart City?',
    promptBn: 'ড্যাফোডিল স্মার্ট সিটির স্থায়ী ক্যাম্পাসে ছাত্র ও ছাত্রীদের প্রধান দুটি আবাসিক হলের নাম কী?',
    options: [
      { id: 'a', textEn: 'YKSG (Younus Khan) & RASG (Rowshan Ara) Scholar Gardens', textBn: 'ওয়াইকেএসজি (ইউনুস খান) ও আরএএসজি (রওশন আরা) স্কলার গার্ডেন' },
      { id: 'b', textEn: 'Green Hotel & Blue Hotel', textBn: 'গ্রিন হোটেল ও ব্লু হোটেল' },
      { id: 'c', textEn: 'Tent A & Tent B', textBn: 'তাঁবু এ ও তাঁবু বি' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'YKSG houses male students and RASG houses female students, both offering 24/7 high-speed internet, gyms, and dining.',
    explanationBn: 'ইউনুস খান স্কলার গার্ডেন (YKSG) ছাত্রদের জন্য এবং রওশন আরা স্কলার গার্ডেন (RASG) ছাত্রীদের জন্য আধুনিক আবাসিক হল।',
  },
  {
    id: 'l4_q3',
    promptEn: 'Which campus zone is home to deer enclosures, bird aviaries, and scenic pedal boating on the lake?',
    promptBn: 'ক্যাম্পাসের কোন জোনে হরিণের খামার, পাখির এভিয়ারি এবং লেকে প্যাডেল বোট চালানোর মনোরম পরিবেশ রয়েছে?',
    options: [
      { id: 'a', textEn: 'Zoo & Bonomaya Green Ecosystem', textBn: 'চিড়িয়াখানা ও বনমায়া গ্রিন ইকোলজিক্যাল জোন' },
      { id: 'b', textEn: 'Server room', textBn: 'সার্ভার রুমের ভেতর' },
      { id: 'c', textEn: 'Main road bus stand', textBn: 'বাস স্টপেজ' },
      { id: 'd', textEn: 'Accounts cash counter', textBn: 'অ্যাকাউন্টস কাউন্টার' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The Zoo & Bonomaya ecological zone highlights DIU leadership in the UI GreenMetric World rankings for biodiversity.',
    explanationBn: 'বনমায়া গ্রিন জোন ও চিড়িয়াখানায় হরিণ ও পাখি রয়েছে যা ডিআইইউকে দেশের শীর্ষ গ্রিন ক্যাম্পাসের স্বীকৃতি দিয়েছে।',
  },
  {
    id: 'l4_q4',
    promptEn: 'What athletic facilities are featured in the DIU Sports & Arena Complex?',
    promptBn: 'ডিআইইউ স্পোর্টস অ্যান্ড অ্যারেনা কমপ্লেক্সে কোন ধরনের ক্রীড়া সুবিধা রয়েছে?',
    options: [
      { id: 'a', textEn: 'Full football field, running track, cricket nets, and floodlights', textBn: 'পূর্ণাঙ্গ ফুটবল মাঠ, রানিং ট্র্যাক, ক্রিকেট নেট ও ফ্লাডলাইট' },
      { id: 'b', textEn: 'Single chess board only', textBn: 'শুধু একটি দাবার বোর্ড' },
      { id: 'c', textEn: 'Indoor video game arcade only', textBn: 'শুধুমাত্র ভিডিও গেম কর্নার' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The sports complex includes a regulation football pitch, synthetic/red running track, cricket practice nets, and spectator bleachers.',
    explanationBn: 'ডিআইইউ স্টেডিয়ামে আন্তর্জাতিক মানের ফুটবল মাঠ, দৌড়ের ট্র্যাক, ক্রিকেট নেট ও ফ্লাডলাইটের চমৎকার সুবিধা রয়েছে।',
  },
  {
    id: 'l4_q5',
    promptEn: 'What four specialized wings operate under the DIU Computer and Programming Club (CPC)?',
    promptBn: 'ডিআইইউ কম্পিউটার অ্যান্ড প্রোগ্রামিং ক্লাবের (CPC) অধীনে কোন ৪টি বিশেষায়িত উইং রয়েছে?',
    options: [
      { id: 'a', textEn: 'ACM/Contest Wing, Dev Wing, Cyber Wing, and Research Wing', textBn: 'এসিএম/কনটেস্ট উইং, ডেভ উইং, সাইবার উইং ও রিসার্চ উইং' },
      { id: 'b', textEn: 'Only photography wing', textBn: 'শুধুমাত্র ছবি তোলার উইং' },
      { id: 'c', textEn: 'Food eating wing only', textBn: 'খাবার খাওয়ার উইং' },
      { id: 'd', textEn: 'Sleeping wing', textBn: 'ঘুমের উইং' },
    ],
    correctOptionId: 'a',
    explanationEn: 'DIU CPC fosters excellence across four pillars: competitive contest programming, software engineering development, cyber defense, and academic research.',
    explanationBn: 'সিপিসি ৪টি মূল উইং নিয়ে শিক্ষার্থীদের প্রোগ্রামিং কনটেস্ট, সফটওয়্যার ডেভেলপমেন্ট, সাইবার সিকিউরিটি ও গবেষণায় দক্ষ করে।',
  },
];

export const Level4OpenCampusHub: React.FC<Level4OpenCampusHubProps> = ({
  node,
  user,
  onComplete,
  onClose,
  lang,
}) => {
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [inQuiz, setInQuiz] = useState<boolean>(false);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [activeSubZone, setActiveSubZone] = useState<string | null>(null);

  const totalCards = CAMPUS_ZONES.length; // 7 cards
  const currentZone = CAMPUS_ZONES[currentCardIndex];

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

  const currentQ = LEVEL_4_QUESTIONS[currentQIndex];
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
    if (currentQIndex < LEVEL_4_QUESTIONS.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  if (activeSubZone) {
    return (
      <div className="space-y-4 animate-fadeIn">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <button
            onClick={() => {
              soundFx.playNodeClick();
              setActiveSubZone(null);
            }}
            className="px-3.5 py-1.5 rounded-game bg-[#1E3148] hover:bg-[#253B56] text-xs font-bold text-slate-200 flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? '← ৭টি ক্যাম্পাস জোন সংক্ষেপণে ফিরুন' : '← Back to 7 Zones Overview'}</span>
          </button>
          <span className="text-[11px] font-bold text-questLime bg-questLime/15 border border-questLime/30 px-2 py-0.5 rounded-full">
            {lang === 'bn' ? 'সাব-লেভেল বিস্তারিত অনুসন্ধান' : 'Interactive Sub-Level Deep Dive'}
          </span>
        </div>

        {activeSubZone === 'zone_mosque' && (
          <SubLevelMosque
            node={{ ...node, id: 'sub_4_6_mosque', title: 'DIU Central Mosque' }}
            user={user}
            onComplete={() => setActiveSubZone(null)}
            onClose={onClose}
            lang={lang}
          />
        )}
        {activeSubZone === 'zone_food_court' && (
          <SubLevelFoodCourt
            node={{ ...node, id: 'sub_4_5_food_court', title: 'Food Court & Garden' }}
            user={user}
            onComplete={() => setActiveSubZone(null)}
            onClose={onClose}
            lang={lang}
          />
        )}
        {activeSubZone === 'zone_clubs' && (
          <SubLevelClubHub
            node={{ ...node, id: 'sub_4_2_clubs', title: 'Clubs & CPC 4-Wings' }}
            user={user}
            onComplete={() => setActiveSubZone(null)}
            onClose={onClose}
            lang={lang}
          />
        )}
        {activeSubZone === 'zone_labs' && (
          <SubLevelLabsCluster
            node={{ ...node, id: 'sub_4_1_labs', title: 'Official Labs Cluster' }}
            user={user}
            onComplete={() => setActiveSubZone(null)}
            onClose={onClose}
            lang={lang}
          />
        )}
        {activeSubZone === 'zone_sports' && (
          <SubLevelSportsHub
            node={{ ...node, id: 'sub_4_7_sports', title: 'Sports & Arena' }}
            user={user}
            onComplete={() => setActiveSubZone(null)}
            onClose={onClose}
            lang={lang}
          />
        )}
        {activeSubZone === 'zone_halls' && (
          <SubLevelHallsHub
            node={{ ...node, id: 'sub_4_3_halls', title: 'YKSG / RASG Halls' }}
            user={user}
            onComplete={() => setActiveSubZone(null)}
            onClose={onClose}
            lang={lang}
          />
        )}
        {activeSubZone === 'zone_zoo' && (
          <SubLevelZooBonomaya
            node={{ ...node, id: 'sub_4_4_green_zone', title: 'Zoo & Bonomaya' }}
            user={user}
            onComplete={() => setActiveSubZone(null)}
            onClose={onClose}
            lang={lang}
          />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fadeIn">
      {!inQuiz ? (
        /* =================================================================== */
        /* 7 VISUALLY ATTRACTIVE IMAGE-BASED CARDS (ONE FOR EACH CAMPUS ZONE)  */
        /* =================================================================== */
        <div className="space-y-4">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-questLime">
              <Compass className="w-4 h-4" />
              <span>
                {lang === 'bn'
                  ? `ক্যাম্পাস জোন এক্সপ্লোরার • কার্ড ${currentCardIndex + 1} / ${totalCards}`
                  : `Open Campus Hub • Zone ${currentCardIndex + 1} of ${totalCards}`}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {CAMPUS_ZONES.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    currentCardIndex === idx ? 'w-6 bg-questLime shadow-lime-glow-sm' : 'w-2 bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Interactive Image-Based Zone Card */}
          <div className="rounded-game-2xl bg-[#132238] border-2 border-slate-700 shadow-2xl overflow-hidden animate-fadeIn">
            {/* Visual Hero Banner with High Contrast Gradient Overlay */}
            <div className="relative h-48 sm:h-56 bg-slate-900 overflow-hidden">
              <img
                src={currentZone.imageUrl}
                alt={currentZone.name}
                className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A2C] via-[#0E1A2C]/60 to-transparent" />

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="text-2xl p-1.5 rounded-full bg-midnight/80 backdrop-blur-md border border-slate-700">
                  {currentZone.icon}
                </span>
                <span
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider backdrop-blur-md"
                  style={{
                    backgroundColor: `${currentZone.color}25`,
                    color: currentZone.color,
                    border: `1px solid ${currentZone.color}60`,
                  }}
                >
                  Zone {currentCardIndex + 1} of 7
                </span>
              </div>

              {/* Prominent Zone Name */}
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-xl sm:text-2xl font-black text-white drop-shadow-md">
                  {currentZone.name}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-questLime mt-0.5">
                  {currentZone.subtitle}
                </p>
              </div>
            </div>

            {/* Zone Detailed Information */}
            <div className="p-4 sm:p-5 space-y-3.5 bg-[#0E1A2C]">
              <div className="space-y-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                {currentZone.details.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Highlight Badge */}
              <div className="p-3 rounded-game-lg bg-[#142E28] border border-questLime/40 flex items-center gap-2 text-xs font-bold text-questLime">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{currentZone.highlight}</span>
              </div>

              {/* Sub-Level Deep Dive Button */}
              {currentZone.id !== 'zone_zoo' && (
                <div className="pt-1">
                  <button
                    onClick={() => {
                      soundFx.playNodeClick();
                      setActiveSubZone(currentZone.id);
                    }}
                    className="w-full py-2.5 px-4 rounded-game-lg bg-discoveryBlue/20 hover:bg-discoveryBlue/30 border border-discoveryBlue text-discoveryBlue hover:text-white font-extrabold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    <span>
                      {lang === 'bn'
                        ? '🔍 এই জোনের বিস্তারিত গাইড ও কুইজ অন্বেষণ করুন'
                        : '🔍 Explore Comprehensive Interactive Sub-Level'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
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
              <span>{lang === 'bn' ? 'পূর্ববর্তী জোন' : 'Previous Zone'}</span>
            </button>

            <button
              onClick={handleNextCard}
              className="px-5 py-2.5 rounded-game bg-questLime hover:bg-questLime-hover text-midnight text-xs font-extrabold shadow-lime-glow flex items-center space-x-1.5 transition-transform active:scale-95"
            >
              <span>
                {currentCardIndex === totalCards - 1
                  ? lang === 'bn' ? 'কুইজ শুরু করুন (৫টি প্রশ্ন)' : 'Start 5 Campus Questions'
                  : lang === 'bn' ? 'পরবর্তী জোন' : 'Next Zone'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* =================================================================== */
        /* 5-QUESTION CAMPUS ZONES QUIZ                                        */
        /* =================================================================== */
        <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-questLime tracking-wider">
                Level 4 Verification Quiz
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                {lang === 'bn' ? `প্রশ্ন ${currentQIndex + 1} / ${LEVEL_4_QUESTIONS.length}` : `Question ${currentQIndex + 1} of ${LEVEL_4_QUESTIONS.length}`}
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
              className={`p-3 rounded-game-lg text-xs leading-relaxed space-y-1 animate-fadeIn border ${
                isCorrect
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
                  {currentQIndex === LEVEL_4_QUESTIONS.length - 1
                    ? lang === 'bn' ? 'সম্পন্ন করুন ও লেভেল ৫ আনলক করুন' : 'Complete & Unlock Level 5'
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

