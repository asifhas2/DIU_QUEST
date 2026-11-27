import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { RoadmapNodeItem, UserProfile } from '@/types';
import { soundFx } from '@/lib/soundFx';

interface SubLevelClubHubProps {
  node: RoadmapNodeItem;
  user?: UserProfile | null;
  onComplete: () => void;
  onClose: () => void;
  lang: 'en' | 'bn';
}

interface ClubCardData {
  clubNum: number;
  name: string;
  nameBn: string;
  category: string;
  icon: string;
  bgImage: string;
  intro: { en: string; bn: string };
  activities: { en: string; bn: string };
  membershipHowTo: { en: string; bn: string };
  membershipReqs: { en: string; bn: string };
  regularEvents: { en: string; bn: string };
  achievements: { en: string; bn: string };
  skillsNetworking: { en: string; bn: string };
  officialLink: string;
}

const DIU_CLUBS: ClubCardData[] = [
  {
    clubNum: 1,
    name: '1. DIU Computer and Programming Club (DIU CPC)',
    nameBn: '১. ডিআইইউ কম্পিউটার অ্যান্ড প্রোগ্রামিং ক্লাব (DIU CPC)',
    category: 'Technical Core',
    icon: '💻',
    bgImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
    intro: {
      en: 'The premier technical student organization at DIU, fostering problem solving, software engineering, and competitive programming excellence across 4 specialized wings.',
      bn: 'ডিআইইউর শীর্ষস্থানীয় টেকনিক্যাল ক্লাব, যা ৪টি বিশেষায়িত উইংয়ের মাধ্যমে প্রবলেম সলভিং ও সফটওয়্যার উদ্ভাবন পরিচালনা করে।',
    },
    activities: {
      en: 'Hosts Take-Off programming contests for freshers, intra-university hackathons, code bootcamps, and developer workshops.',
      bn: 'নবীনদের জন্য টেক-অফ প্রোগ্রামিং কনটেস্ট, হ্যাকাথন, ডেভেলপমেন্ট বুটক্যাম্প এবং নিয়মিত কোডিং প্রতিযোগিতা আয়োজন।',
    },
    membershipHowTo: {
      en: 'Register online via the DIU Students\' Hub portal during the bi-annual semester recruitment drive and attend the orientation interview.',
      bn: 'প্রতি সেমিস্টারের শুরুতে ডিআইইউ স্টুডেন্টস হাব পোর্টালের মাধ্যমে অনলাইন ফরম পূরণ ও ওরিয়েন্টেশনের মাধ্যমে যোগদান।',
    },
    membershipReqs: {
      en: 'Open to all enrolled students with passion for technology; basic algorithmic curiosity or project development interest is encouraged.',
      bn: 'প্রযুক্তি ও প্রোগ্রামিং শেখার আগ্রহ থাকা যে কোনো নিয়মিত শিক্ষার্থীর জন্য উন্মুক্ত।',
    },
    regularEvents: {
      en: 'Weekly ACM algorithm problem solving camps, Project Showcasing Fairs, GitHub masterclasses, and ICPC regional preliminaries.',
      bn: 'সাপ্তাহিক অ্যালগরিদম সলভিং ক্লাস, সফটওয়্যার প্রজেক্ট প্রদর্শনী এবং আইসিপিসি প্রস্তুতি ক্যাম্প।',
    },
    achievements: {
      en: 'Multiple national championship trophies in ACM-ICPC Dhaka Regional, National Collegiate Programming Contests (NCPC), and IEEE Hackathons.',
      bn: 'ন্যাশনাল কলেজিয়েট প্রোগ্রামিং কনটেস্ট (NCPC) এবং আইসিপিসি ঢাকা রিজিওনালে গৌরবোজ্জ্বল চ্যাম্পিয়নশিপ ট্রফি।',
    },
    skillsNetworking: {
      en: 'Direct mentorship from alumni working at Google, Microsoft, AWS, and Brain Station 23; peer code reviews and team leadership.',
      bn: 'গুগল, মাইক্রোসফট ও শীর্ষ সফটওয়্যার ফার্মে কর্মরত অ্যালামনাইদের সরাসরি মেন্টরশিপ ও ক্যারিয়ার নেটওয়ার্ক।',
    },
    officialLink: 'https://cpc.daffodilvarsity.edu.bd',
  },
  {
    clubNum: 2,
    name: '2. DIU Robotics Club (DIURC)',
    nameBn: '২. ডিআইইউ রোবোটিক্স ক্লাব (DIURC)',
    category: 'Hardware & Automation',
    icon: '🤖',
    bgImage: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    intro: {
      en: 'Dedicated to autonomous robotics, embedded microcontrollers, IoT hardware innovation, and artificial intelligence integration.',
      bn: 'স্বয়ংক্রিয় রোবট তৈরি, মাইক্রোকন্ট্রোলার সার্কিট এবং আইওটি হার্ডওয়্যার গবেষণায় নিবেদিত সংগঠন।',
    },
    activities: {
      en: 'Builds Line Follower Robots (LFR), autonomous rovers, drones, and soccer robots for national and international robotics olympiads.',
      bn: 'লাইন ফলোয়ার রোবট, ড্রোন ও সকার রোবট তৈরি এবং জাতীয় ও আন্তর্জাতিক রোবটিক্স অলিম্পিয়াডে অংশগ্রহণ।',
    },
    membershipHowTo: {
      en: 'Join through the seasonal recruitment booth at the Innovation Lab or register through the official club form on Students\' Hub.',
      bn: 'ইনোভেশন ল্যাবের ক্লাব বুথ অথবা অনলাইন পোর্টালের মাধ্যমে আবেদন সম্পন্ন করে মেম্বারশিপ নেওয়া যায়।',
    },
    membershipReqs: {
      en: 'Open to engineering and science students; basic curiosity about Arduino, Raspberry Pi, circuits, and sensors is valued.',
      bn: 'সার্কিট, সেন্সর ও আরডুইনো নিয়ে কাজ করতে আগ্রহী যে কোনো বিজ্ঞান ও ইঞ্জিনিয়ারিংয়ের শিক্ষার্থী।',
    },
    regularEvents: {
      en: 'Hands-on PCB design bootcamps, 3D printing workshops in Fab Lab DIU, and Robo-Carnival competitions.',
      bn: 'হাতে-কলমে পিসিবি ডিজাইন ও থ্রিডি প্রিন্টিং কর্মশালা এবং বার্ষিক রোবো-কার্নিভাল প্রতিযোগিতা।',
    },
    achievements: {
      en: 'Champions in National Robo Combat, Runner-Up at NASA Space Apps Challenge regional round, and international robotics exhibitions.',
      bn: 'জাতীয় রোবো কমব্যাট চ্যাম্পিয়নশিপ জয় এবং নাসা স্পেস অ্যাপস চ্যালেঞ্জে আঞ্চলিক সাফল্য।',
    },
    skillsNetworking: {
      en: 'Hardware-software co-design, rapid prototyping in Fab Lab DIU, and industry connections with IoT startups.',
      bn: 'হার্ডওয়্যার প্রোটোটাইপিং ও আইওটি ইন্ডাস্ট্রির সাথে বাস্তব কাজের সংযোগ।',
    },
    officialLink: 'https://studentshub.daffodilvarsity.edu.bd/club',
  },
  {
    clubNum: 3,
    name: '3. DIU Cyber Security Club (DIU CSC)',
    nameBn: '৩. ডিআইইউ সাইবার সিকিউরিটি ক্লাব (DIU CSC)',
    category: 'Information Security',
    icon: '🛡️',
    bgImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    intro: {
      en: 'Empowering future ethical hackers, security analysts, and digital defense architects to protect critical digital infrastructures.',
      bn: 'এথিক্যাল হ্যাকিং, নেটওয়ার্ক নিরাপত্তা এবং সাইবার অপরাধ প্রতিরোধে দক্ষ পেশাদার তৈরিতে অগ্রণী ক্লাব।',
    },
    activities: {
      en: 'Organizes Capture The Flag (CTF) security hacking competitions, vulnerability disclosure seminars, and Linux security workshops.',
      bn: 'ক্যাপচার দ্য ফ্ল্যাগ (CTF) হ্যাকিং প্রতিযোগিতা, সাইবার সিকিউরিটি সেমিনার ও লিনাক্স ওয়ার্কশপ আয়োজন।',
    },
    membershipHowTo: {
      en: 'Submit an online application during club recruitment week on Students\' Hub and complete the entry level security aptitude quiz.',
      bn: 'সেমিস্টার রিক্রুটমেন্টে অনলাইন আবেদন এবং প্রাথমিক সিকিউরিটি কুইজে অংশগ্রহণের মাধ্যমে সদস্যপদ লাভ।',
    },
    membershipReqs: {
      en: 'Enrolled DIU student who pledges to uphold the strict white-hat ethical hacker code of conduct and academic integrity.',
      bn: 'হোয়াইট হ্যাট এথিক্যাল হ্যাকিং নীতিমালা মেনে চলতে প্রতিশ্রুতিবদ্ধ ডিআইইউর যে কোনো শিক্ষার্থী।',
    },
    regularEvents: {
      en: 'Monthly DIU Inter-Department CTF tournaments, bug bounty training camps, and OWASP Top 10 web security audits.',
      bn: 'মাসিক আন্তঃবিভাগ CTF প্রতিযোগিতা এবং বাগ বাউন্টি ও ওয়েব সিকিউরিটি প্রশিক্ষণ কর্মশালা।',
    },
    achievements: {
      en: 'Top 3 ranking at National Cyber Security Contests; multiple members listed in hall of fames of Google, Apple, and international tech firms.',
      bn: 'জাতীয় সাইবার নিরাপত্তা প্রতিযোগিতায় শীর্ষ স্থান এবং সদস্যদের গুগল ও অ্যাপল হল অব ফেমে অন্তর্ভুক্তি।',
    },
    skillsNetworking: {
      en: 'Network penetration testing, reverse engineering, digital forensics, and direct interaction with national SOC analysts.',
      bn: 'পেনিট্রেশন টেস্টিং, ডিজিটাল ফরেনসিক্স এবং সাইবার সিকিউরিটি পেশাদারদের সাথে নেটওয়ার্কিং।',
    },
    officialLink: 'https://studentshub.daffodilvarsity.edu.bd/club',
  },
  {
    clubNum: 4,
    name: '4. DIU Cultural Club (DIUCC)',
    nameBn: '৪. ডিআইইউ কালচারাল ক্লাব (DIUCC)',
    category: 'Arts & Music',
    icon: '🎭',
    bgImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    intro: {
      en: 'Nurturing student talents in vocal music, classical & modern dance, theatrical drama, instrumental arts, and Bengali heritage celebrations.',
      bn: 'সঙ্গীত, নৃত্য, নাটক, আবৃত্তি ও ঐতিহ্যবাহী সাংস্কৃতিক চর্চার মাধ্যমে শিক্ষার্থীদের মেধা বিকাশের প্রাণকেন্দ্র।',
    },
    activities: {
      en: 'Produces central university celebrations for Pohela Boishakh, Spring Festival (Boshonto Utshob), national days, and inter-university drama fests.',
      bn: 'পহেলা বৈশাখ, বসন্ত উৎসব, জাতীয় দিবসসমূহ ও বার্ষিক সাংস্কৃতিক উৎসবের জাঁকজমকপূর্ণ পরিবেশনা।',
    },
    membershipHowTo: {
      en: 'Audition in your chosen category (Singing, Dancing, Acting, Instrument, or Stage Management) during semester auditions.',
      bn: 'গান, নাচ, অভিনয় বা বাদ্যযন্ত্রের যে কোনো একটি ক্যাটাগরিতে অডিশনে অংশ নিয়ে সদস্য হওয়া যায়।',
    },
    membershipReqs: {
      en: 'Creativity, enthusiasm for performing arts, and dedication to regular rehearsals before major university festivals.',
      bn: 'শিল্প ও সংস্কৃতির প্রতি ভালোবাসা এবং নিয়মিত রিহার্সেলে অংশগ্রহণের আন্তরিকতা।',
    },
    regularEvents: {
      en: 'Seasonal musical acoustic evenings, street drama productions on campus awareness, and vocal training masterclasses.',
      bn: 'ক্যাম্পাসে উন্মুক্ত অ্যাকোস্টিক কনসার্ট, সামাজিক সচেতনতামূলক পথনাটক ও সঙ্গীত কর্মশালা।',
    },
    achievements: {
      en: 'Awarded Champions in National Inter-University Drama & Cultural Festivals broadcast on national television channels.',
      bn: 'জাতীয় আন্তঃবিশ্ববিদ্যালয় সাংস্কৃতিক উৎসবে চ্যাম্পিয়নশিপ ও জাতীয় গণমাধ্যমে বিশেষ সম্মাননা।',
    },
    skillsNetworking: {
      en: 'Stage presence, public confidence, artistic collaboration, and sound/lighting production event management.',
      bn: 'মঞ্চে উপস্থাপনা দক্ষতা, আত্মবিশ্বাস বৃদ্ধি এবং জাতীয় পর্যায়ের শিল্পীদের সাথে পরিচিতি।',
    },
    officialLink: 'https://studentshub.daffodilvarsity.edu.bd/club',
  },
  {
    clubNum: 5,
    name: '5. DIU Debating Club (DIUDC)',
    nameBn: '৫. ডিআইইউ ডিবেটিং ক্লাব (DIUDC)',
    category: 'Public Speaking',
    icon: '🎙️',
    bgImage: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
    intro: {
      en: 'Cultivating critical thinking, eloquent articulation, and rigorous public policy analysis through parliamentary and Asian debating formats.',
      bn: 'যুক্তিবাদী মনন, বাচনভঙ্গি ও নীতিগত বিষয়াদি পর্যালোচনায় শিক্ষার্থীদের যুক্তির লড়াইয়ে প্রস্তুতকারী সংগঠন।',
    },
    activities: {
      en: 'Conducts Bengali and English parliamentary debate tournaments, public speaking workshops, and logical reasoning clinics.',
      bn: 'বাংলা ও ইংরেজি সংসদীয় বিতর্ক প্রতিযোগিতা, যুক্তি কর্মশালা ও পাবলিক স্পিকিং সেশন পরিচালনা।',
    },
    membershipHowTo: {
      en: 'Participate in the freshers\' debate workshop or register online on the Students\' Hub platform during club recruitment week.',
      bn: 'ক্লাব রিক্রুটমেন্টের সময় স্টুডেন্টস হাবে আবেদন এবং প্রাথমিক বিতর্ক কর্মশালায় অংশ নিয়ে সদস্যপদ নিশ্চিতকরণ।',
    },
    membershipReqs: {
      en: 'Curiosity about current global affairs, willingness to engage in respectful dialogue, and passion for persuasive speaking.',
      bn: 'সমসাময়িক রাজনীতি, অর্থনীতি ও বৈশ্বিক বিষয়াদি সম্পর্কে জানার আগ্রহ এবং যুক্তিবাদী মানসিকতা।',
    },
    regularEvents: {
      en: 'Weekly debate practice sessions, DIU National Debate Championship, and mock parliamentary trials.',
      bn: 'সাপ্তাহিক বিতর্ক অনুশীলন, ডিআইইউ জাতীয় বিতর্ক প্রতিযোগিতা এবং পাবলিক পলিসি গোলটেবিল বৈঠক।',
    },
    achievements: {
      en: 'Champions at National TV Debate Competitions and finalists at prestigious Inter-University Parliamentary Championships.',
      bn: 'জাতীয় টেলিভিশন বিতর্ক প্রতিযোগিতায় চ্যাম্পিয়ন এবং জাতীয় আন্তঃবিশ্ববিদ্যালয় বিতর্ক আসরে সেরা স্থান অর্জন।',
    },
    skillsNetworking: {
      en: 'Analytical persuasion, quick critical thinking under pressure, spontaneous eloquence, and networking with civil society leaders.',
      bn: 'যুক্তিপূর্ণ বিশ্লেষণ ক্ষমতা, উপস্থিত বক্তৃতা ও জাতীয় পর্যায়ের বিতার্কিকদের সাথে সংযোগ।',
    },
    officialLink: 'https://studentshub.daffodilvarsity.edu.bd/club',
  },
  {
    clubNum: 6,
    name: '6. DIU Sports Club (DIUSC)',
    nameBn: '৬. ডিআইইউ স্পোর্টস ক্লাব (DIUSC)',
    category: 'Athletics & Fitness',
    icon: '🏆',
    bgImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
    intro: {
      en: 'Managing intra-university leagues, varsity team athlete conditioning, and competitive participation across cricket, football, and athletics.',
      bn: 'ক্যাম্পাসের খেলোয়াড়দের শারীরিক ফিটনেস, ক্রীড়া চর্চা ও জাতীয় পর্যায়ে অংশগ্রহণে পরিচালনাকারী ক্লাব।',
    },
    activities: {
      en: 'Coordinates the annual DIU Department Derby, Inter-University Football Championships, cricket leagues, and marathon runs.',
      bn: 'বার্ষিক ডিপার্টমেন্ট ডার্বি, আন্তঃবিশ্ববিদ্যালয় ক্রিকেট ও ফুটবল টুর্নামেন্ট এবং ম্যারাথন দৌড় আয়োজন।',
    },
    membershipHowTo: {
      en: 'Register via Students\' Hub as a player athlete or as an event management sports organizer.',
      bn: 'খেলোয়াড় হিসেবে ট্রায়ালে অংশ নিয়ে অথবা স্পোর্টস ইভেন্ট ম্যানেজমেন্ট সংগঠক হিসেবে ক্লাবে যোগদান।',
    },
    membershipReqs: {
      en: 'Sportsmanship, passion for athletics, teamwork, and commitment to fitness discipline.',
      bn: 'ক্রীড়াসুলভ মনোভাব, নিয়মিত অনুশীলনের নিষ্ঠা ও দলগত সমন্বয়।',
    },
    regularEvents: {
      en: 'DIU Premier League (DPL) Cricket, Chancellor Cup Football, annual athletic sprint meets, and table tennis tournaments.',
      bn: 'ডিআইইউ প্রিমিয়ার লিগ (DPL) ক্রিকেট, ফুটবল টুর্নামেন্ট ও বার্ষিক অ্যাথলেটিক্স প্রতিযোগিতা।',
    },
    achievements: {
      en: 'National Champions of Bangabandhu Inter-University Sports Championship in Cricket and Football.',
      bn: 'বঙ্গবন্ধু আন্তঃবিশ্ববিদ্যালয় স্পোর্টস চ্যাম্পিয়নশিপে ক্রিকেট ও ফুটবলে জাতীয় চ্যাম্পিয়ন হওয়ার গৌরব।',
    },
    skillsNetworking: {
      en: 'Leadership under pressure, teamwork, athletic discipline, and sports management credentials.',
      bn: 'দলগত নেতৃত্ব, শারীরিক সুস্থতা ও ক্রীড়া ব্যবস্থাপনার অভিজ্ঞতা।',
    },
    officialLink: 'https://studentshub.daffodilvarsity.edu.bd/club',
  },
  {
    clubNum: 7,
    name: '7. DIU English Language Club (DIU ELC)',
    nameBn: '৭. ডিআইইউ ইংলিশ ল্যাঙ্গুয়েজ ক্লাব (DIU ELC)',
    category: 'Communication',
    icon: '🗣️',
    bgImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    intro: {
      en: 'Boosting students\' spoken English fluency, corporate business communication, IELTS preparation, and professional writing skills.',
      bn: 'শিক্ষার্থীদের ইংরেজিতে কথা বলার জড়তা দূরীকরণ, আইইএলটিএস প্রস্তুতি ও আন্তর্জাতিক যোগাযোগের উৎকর্ষ সাধন।',
    },
    activities: {
      en: 'Conducts free-speech conversation circles, vocabulary Olympiads, business presentation contests, and accent reduction workshops.',
      bn: 'উন্মুক্ত ইংরেজি কথোপকথন সেশন, ভোকাবুলারি অলিম্পিয়াড ও করপোরেট প্রেজেন্টেশন কর্মশালা।',
    },
    membershipHowTo: {
      en: 'Sign up online on the Students\' Hub portal and join the weekly speaking circle sessions.',
      bn: 'স্টুডেন্টস হাব পোর্টালে অনলাইন ফর্ম পূরণ করে সাপ্তাহিক স্পিকিং ক্লাবে সরাসরি অংশগ্রহণ।',
    },
    membershipReqs: {
      en: 'Desire to overcome fear of public speaking in English; open to all students regardless of starting proficiency level.',
      bn: 'ইংরেজি ভীতি দূর করে আত্মবিশ্বাসের সাথে কথা বলার মানসিকতাসম্পন্ন যে কোনো শিক্ষার্থী।',
    },
    regularEvents: {
      en: 'Friday Spoken English Circles, Spell Master Championships, IELTS mock exams, and professional email writing seminars.',
      bn: 'শুক্রবার স্পোকেন ইংলিশ আড্ডা, স্পেলিং প্রতিযোগিতা, আইইএলটিএস মক টেস্ট ও প্রফেশনাল ইমেইল রাইটিং কর্মশালা।',
    },
    achievements: {
      en: 'Helped over 15,000+ students achieve confident professional English fluency and top scores in overseas scholarship examinations.',
      bn: '১৫,০০০-এর বেশি শিক্ষার্থীর ইংরেজি ভীতি দূর করে আন্তর্জাতিক স্কলারশিপ ও চাকরিতে সাফল্য নিশ্চিতকরণ।',
    },
    skillsNetworking: {
      en: 'Corporate fluency, executive presentation polish, and cross-cultural networking with international guest speakers.',
      bn: 'আন্তর্জাতিক যোগাযোগ দক্ষতা ও করপোরেট ইন্টারভিউতে সফলভাবে উপস্থাপনার অভিজ্ঞতা।',
    },
    officialLink: 'https://studentshub.daffodilvarsity.edu.bd/club',
  },
  {
    clubNum: 8,
    name: '8. DIU Photography Society (DIUPS)',
    nameBn: '৮. ডিআইইউ ফটোগ্রাফি সোসাইটি (DIUPS)',
    category: 'Visual Arts',
    icon: '📷',
    bgImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
    intro: {
      en: 'Capturing campus moments, nature, and social stories through the art of photography, cinematography, and digital post-processing.',
      bn: 'ক্যাম্পাসের স্মরণীয় মুহূর্ত, প্রকৃতি ও প্রামাণ্যচিত্র তুলে ধরার মাধ্যমে আলোকচিত্রকলার শৈল্পিক বিকাশ।',
    },
    activities: {
      en: 'Covers all major university events, arranges photo-walks across Bangladesh, and hosts national photography exhibitions.',
      bn: 'বিশ্ববিদ্যালয়ের সকল অনুষ্ঠানের অফিশিয়াল কভারেজ, ফটো-ওয়াক আয়োজন এবং জাতীয় আলোকচিত্র প্রদর্শনী।',
    },
    membershipHowTo: {
      en: 'Submit a portfolio of 3 original photographs (taken by DSLR or smartphone) during semester recruitment.',
      bn: 'ডিএসএলআর বা স্মার্টফোনে তোলা ৩টি ছবি জমা দিয়ে অডিশনের মাধ্যমে ক্লাবের সদস্য হওয়া যায়।',
    },
    membershipReqs: {
      en: 'Creative eye, enthusiasm for visual storytelling; owning an expensive camera is not mandatory.',
      bn: 'ছবি তোলার প্রতি গভীর আগ্রহ ও সৃজনশীল চোখ; দামি ক্যামেরা থাকা বাধ্যতামূলক নয়।',
    },
    regularEvents: {
      en: 'Photo Expose International Exhibition, Adobe Lightroom/Photoshop grading workshops, and nature documentary shoots.',
      bn: 'ফটো এক্সপোজ আন্তর্জাতিক প্রদর্শনী এবং অ্যাডোবি লাইটরুম ও ফটোশপ এডিটিং কর্মশালা।',
    },
    achievements: {
      en: 'Members\' photographs featured in National Geographic, Sony World Photography Awards, and major daily newspapers.',
      bn: 'সদস্যদের ছবি ন্যাশনাল জিওগ্রাফিক, আন্তর্জাতিক পুরস্কার ও দেশের শীর্ষ পত্রিকায় প্রকাশ।',
    },
    skillsNetworking: {
      en: 'Visual composition, framing, professional camera operations, and portfolio development for freelance media careers.',
      bn: 'ভিজ্যুয়াল কম্পোজিশন, কালার গ্রেডিং ও ফ্রিল্যান্স ফটোগ্রাফিতে সফল ক্যারিয়ার তৈরির সুযোগ।',
    },
    officialLink: 'https://studentshub.daffodilvarsity.edu.bd/club',
  },
  {
    clubNum: 9,
    name: '9. DIU Rotaract Club',
    nameBn: '৯. ডিআইইউ রোটার‍্যাক্ট ক্লাব',
    category: 'Social Impact',
    icon: '🤝',
    bgImage: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80',
    intro: {
      en: 'Committed to humanitarian service, community development, emergency relief, and youth leadership under Rotary International.',
      bn: 'রোটারি ইন্টারন্যাশনালের অধীনে মানবিক সেবা, সমাজকল্যাণ, রক্তদান ও নেতৃত্ব বিকাশে নিবেদিত সংগঠন।',
    },
    activities: {
      en: 'Runs free medical clinics, winter warm-clothes distribution, annual tree plantation drives, and volunteer youth leadership summits.',
      bn: 'বন্যা ও শীতে ত্রাণ বিতরণ, ফ্রি রক্তদান কর্মসূচি, বৃক্ষরোপণ অভিযান এবং সুবিধাবঞ্চিত শিশুদের শিক্ষাদান।',
    },
    membershipHowTo: {
      en: 'Register through the Students\' Hub recruitment drive or attend the monthly general service meeting.',
      bn: 'স্টুডেন্টস হাবের মাধ্যমে আবেদন অথবা মাসিক সাধারণ সভায় উপস্থিত হয়ে মেম্বারশিপ গ্রহণ।',
    },
    membershipReqs: {
      en: 'Altruistic spirit, dedication to volunteering, and passion for making a tangible difference in underprivileged communities.',
      bn: 'মানবকল্যাণে কাজ করার সদিচ্ছা ও সামাজিক কর্মকাণ্ডে সময় দেওয়ার মানসিকতা।',
    },
    regularEvents: {
      en: 'Green Campus Tree Plantation, Annual Mega Blood Donation Camp, and Rotaract District Conferences.',
      bn: 'গ্রিন ক্যাম্পাস বৃক্ষরোপণ উৎসব, মেগা রক্তদান কর্মসূচি ও রোটার‍্যাক্ট জেলা সম্মেলন।',
    },
    achievements: {
      en: 'Recognized as Best Rotaract Club in Rotary District 3281 for outstanding humanitarian impact and continuous community service.',
      bn: 'রোটারি ডিস্ট্রিক্ট ৩২৮১-এ সেরা সমাজসেবামূলক ক্লাব হিসেবে জাতীয় পুরস্কার অর্জন।',
    },
    skillsNetworking: {
      en: 'Social project planning, community leadership, crisis relief management, and global fellowship with Rotary members.',
      bn: 'সামাজিক প্রজেক্ট ম্যানেজমেন্ট, নেতৃত্ব এবং বিশ্বজুড়ে রোটারিয়ানদের সাথে আন্তর্জাতিক নেটওয়ার্ক।',
    },
    officialLink: 'https://studentshub.daffodilvarsity.edu.bd/club',
  },
  {
    clubNum: 10,
    name: '10. DIU Model United Nations Club (DIU MUNC)',
    nameBn: '১০. ডিআইইউ মডেল ইউনাইটেড নেশনস ক্লাব (DIU MUNC)',
    category: 'Diplomacy & Global Policy',
    icon: '🌐',
    bgImage: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80',
    intro: {
      en: 'Simulating United Nations diplomatic assemblies to empower students in diplomacy, international law, negotiations, and multilateral resolutions.',
      bn: 'জাতিসংঘের আদলে বৈশ্বিক কূটনীতি, আন্তর্জাতিক আইন ও দ্বিপাক্ষিক সমঝোতার বাস্তব মহড়া প্রদানকারী ক্লাব।',
    },
    activities: {
      en: 'Hosts the annual DIUMUN International Conference, geopolitical negotiation workshops, and crisis management committees.',
      bn: 'বার্ষিক আন্তর্জাতিক ডিআইইউ-মুন (DIUMUN) সম্মেলন ও বৈশ্বিক কূটনীতি বিষয়ক কর্মশালা আয়োজন।',
    },
    membershipHowTo: {
      en: 'Apply during the club recruitment cycle on Students\' Hub and participate in the mock diplomatic committee trial.',
      bn: 'স্টুডেন্টস হাবে আবেদন ও প্রাথমিক ডিপ্লোম্যাটিক কমিটির মহড়ায় অংশগ্রহণের মাধ্যমে যোগদান।',
    },
    membershipReqs: {
      en: 'Passion for international relations, global geopolitics, conflict resolution, and formal diplomatic communication.',
      bn: 'আন্তর্জাতিক সম্পর্ক, বিশ্বরাজনীতি এবং সমঝোতামূলক সংলাপে আগ্রহ।',
    },
    regularEvents: {
      en: 'DIUMUN Annual Conference, delegate grooming bootcamps, and resolution drafting seminars.',
      bn: 'আন্তর্জাতিক ডিআইইউ-মুন কনফারেন্স, ডেলিগেট গ্রুমিং ও রেজোলিউশন ড্রাফটিং কর্মশালা।',
    },
    achievements: {
      en: 'Won Outstanding Delegation and Best Diplomat awards across Harvard MUN, Oxford MUN, and Asian inter-university circuits.',
      bn: 'হার্ভার্ড মুন ও এশীয় আঞ্চলিক জাতিসংঘ সিমুলেশনে ‘বেস্ট ডেলিগেট’ ও সেরা কূটনৈতিক সম্মাননা অর্জন।',
    },
    skillsNetworking: {
      en: 'Strategic negotiation, diplomatic compromise, foreign policy analysis, and direct interaction with international ambassadors.',
      bn: 'কূটনৈতিক দরকষাকষি, জাতিসংঘ রেজোলিউশন তৈরির দক্ষতা ও রাষ্ট্রদূতদের সাথে সরাসরি মতবিনিময়।',
    },
    officialLink: 'https://studentshub.daffodilvarsity.edu.bd/club',
  },
];

const CLUB_QUESTIONS = [
  {
    id: 'club_q1',
    promptEn: 'Which official DIU club organizes national competitive programming contests, code bootcamps, and ICPC trainings?',
    promptBn: 'কোন ক্লাবটি ডিআইইউতে জাতীয় প্রোগ্রামিং প্রতিযোগিতা, কোড বুটক্যাম্প ও আইসিপিসি প্রশিক্ষণের দায়িত্ব পালন করে?',
    options: [
      { id: 'a', textEn: 'DIU Computer and Programming Club (DIU CPC)', textBn: 'ডিআইইউ কম্পিউটার অ্যান্ড প্রোগ্রামিং ক্লাব (DIU CPC)' },
      { id: 'b', textEn: 'DIU Cooking Association', textBn: 'রান্না সমিতি' },
      { id: 'c', textEn: 'DIU Sleeping Society', textBn: 'ঘুম সমিতি' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'DIU CPC is the premier technical club organizing Take-Off, algorithm camps, and ICPC regional championship preparations.',
    explanationBn: 'ডিআইইউ সিপিসি (CPC) টেক-অফ প্রোগ্রামিং ও জাতীয় কনটেস্টের মাধ্যমে দক্ষ সফটওয়্যার ইঞ্জিনিয়ার তৈরি করে।',
  },
  {
    id: 'club_q2',
    promptEn: 'How do students officially register for membership in DIU clubs?',
    promptBn: 'শিক্ষার্থীরা আনুষ্ঠানিকভাবে কীভাবে ডিআইইউর বিভিন্ন ক্লাবে সদস্যপদ গ্রহণ করে?',
    options: [
      { id: 'a', textEn: 'Through the official DIU Students\' Hub portal during semester recruitment drives', textBn: 'সেমিস্টার রিক্রুটমেন্টের সময় অফিশিয়াল ডিআইইউ স্টুডেন্টস হাব পোর্টালের মাধ্যমে' },
      { id: 'b', textEn: 'By throwing letters into the river', textBn: 'নদীতে চিঠি ফেলে' },
      { id: 'c', textEn: 'No students are ever allowed to join', textBn: 'কাউকে কখনো জয়েন করতে দেওয়া হয় না' },
      { id: 'd', textEn: 'Paying money to random strangers', textBn: 'অপরিচিত কাউকে টাকা দিয়ে' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Club memberships are officially managed and verified through the university\'s centralized Students\' Hub portal.',
    explanationBn: 'বিশ্ববিদ্যালয়ের কেন্দ্রীয় স্টুডেন্টস হাব পোর্টালের (Students\' Hub) মাধ্যমে ক্লাবের সদস্য নিবন্ধন পরিচালিত হয়।',
  },
  {
    id: 'club_q3',
    promptEn: 'Which club represents DIU in national parliamentary debates, logic workshops, and public speaking championships?',
    promptBn: 'কোন ক্লাবটি জাতীয় সংসদীয় বিতর্ক, যুক্তির কর্মশালা ও পাবলিক স্পিকিং প্রতিযোগিতায় ডিআইইউকে প্রতিনিধিত্ব করে?',
    options: [
      { id: 'a', textEn: 'DIU Debating Club (DIUDC)', textBn: 'ডিআইইউ ডিবেটিং ক্লাব (DIUDC)' },
      { id: 'b', textEn: 'DIU Fishing Society', textBn: 'মাছ ধরা সমিতি' },
      { id: 'c', textEn: 'DIU Silent Group', textBn: 'নীরব দল' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'DIUDC trains students in logical argumentation, public discourse, and has achieved national debate television championships.',
    explanationBn: 'ডিআইইউ ডিবেটিং ক্লাব (DIUDC) শিক্ষার্থীদের যুক্তিপূর্ণ বাচনভঙ্গি ও জাতীয় টেলিভিশন বিতর্ক প্রতিযোগিতার বিজয়ী।',
  },
  {
    id: 'club_q4',
    promptEn: 'In which prestigious competition did the DIU Sports Club varsity team achieve national champion status?',
    promptBn: 'ডিআইইউ স্পোর্টস ক্লাবের খেলোয়াড়রা কোন জাতীয় প্রতিযোগিতায় জাতীয় চ্যাম্পিয়ন হওয়ার গৌরব অর্জন করেছে?',
    options: [
      { id: 'a', textEn: 'Bangabandhu Inter-University Sports Championship', textBn: 'বঙ্গবন্ধু আন্তঃবিশ্ববিদ্যালয় স্পোর্টস চ্যাম্পিয়নশিপ' },
      { id: 'b', textEn: 'Inter-kindergarten jump rope', textBn: 'ছোটদের দড়িলাফ' },
      { id: 'c', textEn: 'Video game casual arcade', textBn: 'ভিডিও গেম' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'DIU varsity teams earned gold and championship trophies in Cricket and Football at the Bangabandhu Inter-University Sports Championship.',
    explanationBn: 'ডিআইইউ স্পোর্টস টিম বঙ্গবন্ধু আন্তঃবিশ্ববিদ্যালয় ক্রীড়া আসরে ক্রিকেট ও ফুটবলে চ্যাম্পিয়ন হয়।',
  },
  {
    id: 'club_q5',
    promptEn: 'What major professional benefit do students gain from actively participating in official DIU clubs?',
    promptBn: 'ডিআইইউর অফিশিয়াল ক্লাবগুলোতে সক্রিয় ভূমিকা পালনের ফলে শিক্ষার্থীরা কোন বড় পেশাদার সুবিধা পায়?',
    options: [
      { id: 'a', textEn: 'Leadership experience, industry networking, portfolio projects, and co-curricular transcript credits', textBn: 'নেতৃত্বের অভিজ্ঞতা, করপোরেট নেটওয়ার্ক, প্রজেক্ট পোর্টফোলিও ও কো-কারিকুলার ট্রান্সক্রিপ্ট ক্রেডিট' },
      { id: 'b', textEn: 'Automatic free graduation without exams', textBn: 'পরীক্ষা ছাড়া পাস' },
      { id: 'c', textEn: 'Free cars for everyone', textBn: 'গাড়ি উপহার' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Club participation hones teamwork, communications, and real project leadership, producing verified co-curricular certificates valued by employers.',
    explanationBn: 'ক্লাব কার্যক্রম শিক্ষার্থীদের টিমওয়ার্ক ও বাস্তব লিডারশিপ শেখায় যা চাকরির বাজারে অসাধারণ মূল্যায়ন পায়।',
  },
];

export const SubLevelClubHub: React.FC<SubLevelClubHubProps> = ({
  node: _node,
  user: _user,
  onComplete,
  onClose: _onClose,
  lang,
}) => {
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [inQuiz, setInQuiz] = useState<boolean>(false);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  const totalCards = DIU_CLUBS.length; // 10 cards
  const club = DIU_CLUBS[currentCardIndex];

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

  const currentQ = CLUB_QUESTIONS[currentQIndex];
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
    if (currentQIndex < CLUB_QUESTIONS.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {!inQuiz ? (
        /* =================================================================== */
        /* 10 SEPARATE OFFICIAL DIU CLUB CARDS                                 */
        /* =================================================================== */
        <div className="space-y-4">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-discoveryBlue">
              <span className="text-base">{club.icon}</span>
              <span>
                {lang === 'bn'
                  ? `ডিআইইউ ক্লাব হাব • ক্লাব ${currentCardIndex + 1} / ${totalCards}`
                  : `DIU Club Hub • Club ${currentCardIndex + 1} of ${totalCards}`}
              </span>
            </span>
            <div className="flex items-center gap-1">
              {DIU_CLUBS.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    currentCardIndex === idx ? 'w-5 bg-discoveryBlue shadow-lg' : 'w-1.5 bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Sequential Card with Authentic Background Image & High Contrast Overlay */}
          <div className="relative rounded-game-2xl bg-[#0E1A2C] border-2 border-discoveryBlue/40 shadow-2xl overflow-hidden animate-fadeIn">
            {/* Background Image Container */}
            <div className="relative h-44 sm:h-52 bg-slate-900 overflow-hidden">
              <img
                src={club.bgImage}
                alt={club.name}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A2C] via-[#0E1A2C]/70 to-black/40" />

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="text-2xl p-1.5 rounded-full bg-midnight/80 backdrop-blur-md border border-slate-700">
                  {club.icon}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-discoveryBlue/25 text-discoveryBlue border border-discoveryBlue/50 backdrop-blur-md">
                  {club.category}
                </span>
                <span className="text-[10px] text-slate-300 font-bold backdrop-blur-md">
                  {currentCardIndex + 1} of 10
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-lg sm:text-xl font-black text-white drop-shadow-md">
                  {lang === 'bn' ? club.nameBn : club.name}
                </h3>
                <p className="text-xs text-cyan-200 mt-0.5 font-medium drop-shadow">
                  {lang === 'bn' ? club.intro.bn : club.intro.en}
                </p>
              </div>
            </div>

            {/* Complete Card Sections Grid */}
            <div className="p-4 sm:p-5 space-y-3 bg-[#0E1A2C]/95 text-xs text-slate-200">
              {/* 1. Main Activities and Events */}
              <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                <h4 className="font-extrabold text-discoveryBlue text-xs flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-questLime shrink-0" />
                  <span>{lang === 'bn' ? 'প্রধান কার্যক্রম ও ইভেন্টসমূহ' : 'Main Activities & Events'}</span>
                </h4>
                <p className="text-slate-300 leading-relaxed font-sans">
                  {lang === 'bn' ? club.activities.bn : club.activities.en}
                </p>
              </div>

              {/* 2 & 3. Membership How to & Requirements Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                  <h4 className="font-bold text-questLime text-[11px] uppercase tracking-wider">
                    {lang === 'bn' ? 'কীভাবে সদস্য হবেন?' : 'How to Become a Member'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'bn' ? club.membershipHowTo.bn : club.membershipHowTo.en}
                  </p>
                </div>
                <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                  <h4 className="font-bold text-amber-300 text-[11px] uppercase tracking-wider">
                    {lang === 'bn' ? 'সদস্যতার যোগ্যতা ও নিয়ম' : 'Requirements & Criteria'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'bn' ? club.membershipReqs.bn : club.membershipReqs.en}
                  </p>
                </div>
              </div>

              {/* 4 & 5. Regular Events & National Achievements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                  <h4 className="font-bold text-slate-200 text-[11px]">
                    📅 {lang === 'bn' ? 'নিয়মিত কর্মশালা ও প্রতিযোগিতা' : 'Workshops & Competitions'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'bn' ? club.regularEvents.bn : club.regularEvents.en}
                  </p>
                </div>
                <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                  <h4 className="font-bold text-amber-300 text-[11px]">
                    🏆 {lang === 'bn' ? 'অর্জিত সাফল্য ও গৌরবগাঁথা' : 'Achievements & Success Stories'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'bn' ? club.achievements.bn : club.achievements.en}
                  </p>
                </div>
              </div>

              {/* 6. Skill Development & Networking */}
              <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                <h4 className="font-bold text-emerald-400 text-[11px]">
                  🚀 {lang === 'bn' ? 'দক্ষতা উন্নয়ন ও ক্যারিয়ার নেটওয়ার্কিং' : 'Skill Development & Networking Opportunities'}
                </h4>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  {lang === 'bn' ? club.skillsNetworking.bn : club.skillsNetworking.en}
                </p>
              </div>

              {/* Official Source Provenance */}
              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-discoveryBlue">
                <div className="flex items-center gap-1.5 truncate">
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <a
                    href={club.officialLink}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:underline truncate"
                  >
                    Official Portal: {club.officialLink}
                  </a>
                </div>
                <span className="text-slate-400 font-bold shrink-0">Official DIU Club ✓</span>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="p-4 bg-[#101B2D] border-t border-slate-800 flex items-center justify-between">
              <button
                disabled={currentCardIndex === 0}
                onClick={handlePrevCard}
                className="px-4 py-2 rounded-game bg-[#1E3148] hover:bg-[#253B56] text-xs font-bold text-slate-300 disabled:opacity-30 disabled:pointer-events-none flex items-center space-x-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'পূর্ববর্তী ক্লাব' : 'Previous Club'}</span>
              </button>

              <button
                onClick={handleNextCard}
                className="px-5 py-2.5 rounded-game bg-questLime hover:bg-questLime-hover text-midnight text-xs font-black shadow-lime-glow flex items-center space-x-1.5 transition-transform active:scale-95"
              >
                <span>
                  {currentCardIndex < totalCards - 1
                    ? lang === 'bn'
                      ? 'পরবর্তী ক্লাব'
                      : 'Next Club'
                    : lang === 'bn'
                    ? 'ক্লাব কুইজ শুরু করুন'
                    : 'Start Club Quiz'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* =================================================================== */
        /* CLUB QUIZ: 5 QUESTIONS WITH IMMEDIATE FEEDBACK & POINTS             */
        /* =================================================================== */
        <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 space-y-4 animate-fadeIn">
          {/* Quiz Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-discoveryBlue/20 text-discoveryBlue border border-discoveryBlue/40">
                {lang === 'bn' ? 'ক্লাব জ্ঞান কুইজ' : 'DIU Club Knowledge Quiz'}
              </span>
              <h4 className="text-sm font-black text-slate-100 mt-1">
                {lang === 'bn'
                  ? `প্রশ্ন ${currentQIndex + 1} / ${CLUB_QUESTIONS.length}`
                  : `Question ${currentQIndex + 1} of ${CLUB_QUESTIONS.length}`}
              </h4>
            </div>
            <div className="flex items-center gap-1">
              {CLUB_QUESTIONS.map((q, idx) => (
                <div
                  key={idx}
                  className={`w-3 h-3 rounded-full ${
                    selectedOptions[q.id]
                      ? selectedOptions[q.id] === q.correctOptionId
                        ? 'bg-questLime'
                        : 'bg-red-400'
                      : currentQIndex === idx
                      ? 'bg-discoveryBlue animate-pulse'
                      : 'bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Question Prompt */}
          <p className="text-sm font-bold text-slate-100 leading-relaxed">
            {lang === 'bn' ? currentQ.promptBn : currentQ.promptEn}
          </p>

          {/* Multiple-Choice Options */}
          <div className="space-y-2">
            {currentQ.options.map((opt) => {
              const isSelected = userSelected === opt.id;
              const isThisCorrect = opt.id === currentQ.correctOptionId;

              let btnClass = 'bg-[#1E3148] hover:bg-[#253B56] border-slate-700 text-slate-200';
              if (userSelected) {
                if (isThisCorrect) {
                  btnClass = 'bg-[#142E28] border-questLime text-questLime font-bold shadow-[0_0_12px_rgba(163,243,107,0.25)]';
                } else if (isSelected) {
                  btnClass = 'bg-red-950/50 border-red-500 text-red-300 font-bold';
                } else {
                  btnClass = 'bg-[#142336] opacity-50 border-slate-800 text-slate-400';
                }
              }

              return (
                <button
                  key={opt.id}
                  disabled={Boolean(userSelected)}
                  onClick={() => handleSelectOption(opt.id)}
                  className={`w-full p-3 rounded-game-lg border text-left text-xs flex items-center justify-between transition-all ${btnClass}`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-300 text-[10px] font-black flex items-center justify-center shrink-0 uppercase">
                      {opt.id}
                    </span>
                    <span>{lang === 'bn' ? opt.textBn : opt.textEn}</span>
                  </div>
                  {userSelected && isThisCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-questLime shrink-0 ml-2" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Educational Feedback */}
          {showExplanation && (
            <div
              className={`p-3.5 rounded-game-lg text-xs leading-relaxed space-y-1 animate-fadeIn border ${
                isCorrect
                  ? 'bg-[#142E28] border-questLime/50 text-slate-200'
                  : 'bg-[#2A1820] border-red-500/50 text-slate-200'
              }`}
            >
              <span className={`font-extrabold uppercase text-[10px] tracking-wider block ${isCorrect ? 'text-questLime' : 'text-red-400'}`}>
                {isCorrect
                  ? lang === 'bn' ? '✓ সঠিক উত্তর!' : '✓ Correct Answer!'
                  : lang === 'bn' ? '✗ ভুল উত্তর — সঠিক ক্লাবের তথ্য:' : '✗ Incorrect — Official Club Info:'}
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
                  {currentQIndex < CLUB_QUESTIONS.length - 1
                    ? lang === 'bn'
                      ? 'পরবর্তী প্রশ্ন'
                      : 'Next Question'
                    : lang === 'bn'
                    ? 'ক্লাব হাব সম্পন্ন করুন ও পয়েন্ট নিন'
                    : 'Complete Club Hub & Claim Points'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
