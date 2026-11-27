import React, { useState } from 'react';
import {
  Trophy,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  PartyPopper,
  Heart,
} from 'lucide-react';
import { RoadmapNodeItem, UserProfile } from '@/types';
import { soundFx } from '@/lib/soundFx';

interface Level7CampusLegendFinaleProps {
  node: RoadmapNodeItem;
  user?: UserProfile | null;
  onComplete: () => void;
  onClose: () => void;
  lang: 'en' | 'bn';
}

const FINALE_CARDS = [
  {
    cardNum: 1,
    title: 'Card 1: How to Find Job Opportunities',
    titleBn: 'কার্ড ১: চাকরির সুযোগ ও সার্কুলার অনুসন্ধান',
    icon: '🔍',
    color: '#3B82F6',
    sections: [
      {
        heading: 'Job Search Platforms',
        headingBn: 'অনলাইন জব পোর্টালসমূহ',
        details: [
          'National Platforms: BDJobs, Chakri.com for top national corporate & software firms.',
          'Global & Remote Platforms: LinkedIn Jobs, Wellfound (AngelList), RemoteOK, We Work Remotely.',
          'Dedicated Tech Communities: Devs of Bangladesh, GitHub Jobs archives, tech Discord & Telegram hubs.',
        ],
        detailsBn: [
          'জাতীয় প্ল্যাটফর্ম: বিডিজবস ও দেশীয় সফটওয়্যার ফার্মের সার্কুলার পোর্টাল।',
          'আন্তর্জাতিক ও রিমোট প্ল্যাটফর্ম: লিঙ্কডইন জবস, ওয়েলফাউন্ড ও রিমোটওকে।',
          'টেক কমিউনিটি: ডেভস অব বাংলাদেশ, ফেসবুক টেক গ্রুপ ও ডিসকর্ড কমিউনিটি।',
        ],
      },
      {
        heading: 'Company Career Portals & Direct Applications',
        headingBn: 'কোম্পানি ক্যারিয়ার পেজ ও সরাসরি আবেদন',
        details: [
          'Target top tech employers in Bangladesh: Brain Station 23, Therap BD, Enosis Solutions, bKash, Optimizely, Kaz Software, Cefalo, TigerIT.',
          'Visit company websites directly under the "/careers" tab; many top firms post vacancies on their career pages weeks before public job boards.',
        ],
        detailsBn: [
          'শীর্ষস্থানীয় সফটওয়্যার ফার্ম যেমন ব্রেন স্টেশন ২৩, থেরাপ, এনসিস, বিকাশ, অপটিমাইযলি ও সেফালোর ক্যারিয়ার পোর্টাল পর্যবেক্ষণ করা।',
          'কোম্পানির নিজস্ব ওয়েবসাইটের Careers পেজ নিয়মিত ভিজিট করা, কারণ অনেক সার্কুলার সরাসরি ওয়েবসাইটে আগে প্রকাশ করা হয়।',
        ],
      },
      {
        heading: 'LinkedIn Job Hunting Strategies',
        headingBn: 'লিঙ্কডইন জব সার্চ স্ট্র্যাটেজি',
        details: [
          'Use advanced Boolean search operators: "Software Engineer" AND ("Junior" OR "Associate" OR "Trainee") AND "Dhaka".',
          'Turn on daily Job Alerts for targeted keywords and company names.',
          'Direct InMail/Message to Technical Recruiters & Engineering Managers politely expressing interest with a 2-line intro and portfolio link.',
        ],
        detailsBn: [
          'বুলিয়ান সার্চ ফিল্টার ব্যবহার করে জুনিয়র বা ট্রেইনি পদের সুনির্দিষ্ট সার্কুলার ফিল্টার করা।',
          'টার্গেটেড কি-ওয়ার্ড ও পছন্দের কোম্পানির জন্য দৈনিক জব অ্যালার্ট সক্রিয় রাখা।',
          'টেকনিক্যাল রিক্রুটার বা টিম লিডকে বিনীতভাবে ২ লাইনের মেসেজ ও পোর্টফোলিও লিঙ্কসহ ইনবক্স করা।',
        ],
      },
      {
        heading: 'Networking & Referral Power',
        headingBn: 'নেটওয়ার্কিং ও রেফারেল শক্তি',
        details: [
          'DIU Career Development Center (CDC): Attend DIU Job Utshob, on-campus corporate recruitment drives, and employer meetups.',
          'DIU Alumni Network: Connect with DIU graduates working at your dream companies on LinkedIn and politely request an internal employee referral.',
          'Statistics show over 60% of tech jobs are filled via employee referrals before ever being publicly advertised!',
        ],
        detailsBn: [
          'ডিআইইউ সিডিসি (Career Development Center): ক্যাম্পাসের জব উৎসব ও ক্যারিয়ার ফেয়ারে অংশগ্রহণ।',
          'অ্যালামনাই নেটওয়ার্ক: লিঙ্কডইনে বিভিন্ন প্রতিষ্ঠানে কর্মরত ডিআইইউ গ্র্যাজুয়েটদের সাথে নেটওয়ার্কিং ও ইন্টারনাল রেফারেল চাওয়া।',
          'গবেষণায় দেখা গেছে ৬০%-এর বেশি টেক চাকরি সরাসরি অভ্যন্তরীণ রেফারেলের মাধ্যমে সম্পন্ন হয়!',
        ],
      },
    ],
  },
  {
    cardNum: 2,
    title: 'Card 2: CV and Resume Building',
    titleBn: 'কার্ড ২: পেশাদার সিভি ও রেজুমে তৈরি',
    icon: '📄',
    color: '#10B981',
    sections: [
      {
        heading: 'Professional CV Format & Layout',
        headingBn: 'পেশাদার সিভির কাঠামো ও লেআউট',
        details: [
          'Keep to exactly 1 single page for freshers and undergraduates (clean, single-column, ATS-friendly).',
          'Use standard professional typography (Inter, Roboto, Calibri, or Arial) at 10-11pt body font with 0.5-0.75 inch margins.',
          'Export and submit as a clean, text-searchable PDF (never submit editable Word docs or scanned images).',
        ],
        detailsBn: [
          'ফ্রেশারদের জন্য সিভি অবশ্যই ১ পৃষ্ঠার (১-পেজ) পরিষ্কার ও ATS-বান্ধব লেআউটে হতে হবে।',
          'সহজে পড়া যায় এমন প্রফেশনাল ফন্ট (Inter, Roboto, Arial) ১০-১১pt সাইজে ব্যবহার করা।',
          'সবসময় টেক্সট-সার্চেবল পিডিএফ (PDF) ফরম্যাটে জমা দেওয়া।',
        ],
      },
      {
        heading: 'Mandatory Sections to Include',
        headingBn: 'সিভিতে যেসব সেকশন থাকা আবশ্যক',
        details: [
          'Header: Full Name, Professional Title (e.g. Junior Software Engineer), Phone, Email, Location (Dhaka), GitHub link, LinkedIn URL, Portfolio URL.',
          'Technical Skills: Categorized into Languages, Frameworks, Databases, Tools & Platforms (avoid arbitrary 85% progress bars).',
          'Featured Projects (3 items): Project Name, Live Demo URL, GitHub Repo, Tech Stack used, and 2-3 bullet points.',
          'Work Experience / Internships: Role, Company, Location, Date range, and impact accomplishments.',
          'Education: B.Sc. in SWE/CSE, Daffodil International University, Graduation Year, CGPA.',
        ],
        detailsBn: [
          'হেডার: নাম, প্রফেশনাল টাইটেল, ফোন, ইমেইল, ঢাকা, গিটহাব ও লিঙ্কডইন লিঙ্ক।',
          'টেকনিক্যাল স্কিলস: ক্যাটাগরি অনুযায়ী সাজানো (ল্যাঙ্গুয়েজ, ফ্রেমওয়ার্ক, ডাটাবেস, ক্লাউড/টুলস)।',
          'প্রজেক্টস (৩টি সেরা প্রজেক্ট): নাম, লাইভ ডেমো লিঙ্ক, গিটহাব লিঙ্ক ও ব্যবহৃত টেকনোলজি।',
          'কাজের অভিজ্ঞতা/ইন্টার্নশিপ ও শিক্ষাগত যোগ্যতা (ডিআইইউ, গ্র্যাজুয়েশন সাল ও সিজিপিএ)।',
        ],
      },
      {
        heading: 'Google "XYZ" Formula for Bullet Points',
        headingBn: 'গুগল এক্সওয়াইজেড (XYZ) ফর্মুলা',
        details: [
          'Format every project and work bullet point using Google’s proven formula: "Accomplished [X], as measured by [Y], by doing [Z]."',
          'Example: "Reduced database query latency by 45% [Y] across 15,000 monthly active users [X] by implementing Redis caching and indexing PostgreSQL query joins [Z]."',
        ],
        detailsBn: [
          'প্রতিটি পয়েন্ট গুগলের ফর্মুলায় লেখা: "[X] অর্জন করেছি, যা [Y] পরিমাপে প্রমাণিত, [Z] বাস্তবায়নের মাধ্যমে।"',
          'উদাহরণ: "রেডিস ক্যাশিং ও ইনডেক্সিং প্রয়োগ করে ১৫,০০০ ইউজারের সিস্টেমে কোয়েরি রেসপন্স টাইম ৪৫% কমিয়ে এনেছি।"',
        ],
      },
      {
        heading: 'Common CV Mistakes to Avoid',
        headingBn: 'সিভিতে যেসব মারাত্মক ভুল বর্জনীয়',
        details: [
          'Typographical or grammatical errors — always proofread with Grammarly and peer review.',
          'Including unnecessary personal details (marital status, religion, father’s occupation, high school details).',
          'Listing generic buzzwords ("hard worker", "quick learner") without concrete numerical proof.',
          'Broken GitHub or live demo hyperlinks that lead to 404 pages.',
        ],
        detailsBn: [
          'বানান বা ব্যাকরণগত ভুল থাকা — অবশ্যই একাধিকবার রিভিশন দেওয়া।',
          'অপ্রয়োজনীয় ব্যক্তিগত তথ্য (বৈবাহিক অবস্থা, ধর্ম, বাবার পেশা ইত্যাদি) যুক্ত করা।',
          'প্রমাণ ছাড়া গতানুগতিক ফাঁকা বুলি ("হার্ড ওয়ার্কার") লেখা।',
          'ভুল বা ব্রোকেন গিটহাব ও ডেমো লিঙ্ক দেওয়া।',
        ],
      },
    ],
  },
  {
    cardNum: 3,
    title: 'Card 3: LinkedIn and Professional Branding',
    titleBn: 'কার্ড ৩: লিঙ্কডইন ও প্রফেশনাল ব্র্যান্ডিং',
    icon: '💼',
    color: '#06B6D4',
    sections: [
      {
        heading: 'High-Impact LinkedIn Profile Setup',
        headingBn: 'আকর্ষণীয় লিঙ্কডইন প্রোফাইল প্রস্তুতকরণ',
        details: [
          'Profile Photo: Clear, high-resolution headshot with natural smile and neutral/professional background (boosts profile views by 14x).',
          'Headline: Not just "Student at DIU" — use: "Junior Software Engineer | React, Node.js, TypeScript | B.Sc. in SWE @ DIU | Seeking Graduate Roles".',
          'Custom URL: Claim a clean username URL: linkedin.com/in/yourname (remove random trailing numbers).',
        ],
        detailsBn: [
          'প্রোফাইল ছবি: স্পষ্ট, হাসিমুখ ও প্রফেশনাল ব্যাকগ্রাউন্ডের ছবি (যা ১৪ গুণ বেশি ভিউ আনে)।',
          'হেডলাইন: শুধু "স্টুডেন্ট" না লিখে সুনির্দিষ্ট দক্ষতা ও কাঙ্ক্ষিত পদের নাম লেখা।',
          'কাস্টম ইউআরএল: অপ্রয়োজনীয় সংখ্যা বাদ দিয়ে পরিচ্ছন্ন ইউজারনেম লিঙ্ক তৈরি করা।',
        ],
      },
      {
        heading: 'Compelling "About" Summary & Featured Showcase',
        headingBn: 'আকর্ষণীয় ‘অ্যাবাউট’ ও ফিচারড সেকশন',
        details: [
          'Write a 3-paragraph story: Who you are, your passion for building software, your key tech achievements, and what impact you want to create.',
          'Pin to "Featured": Pin your top GitHub repository, live web app link, and any university hackathon victory certificates.',
        ],
        detailsBn: [
          'অ্যাবাউট সেকশনে ৩টি প্যারায় আপনার সফটওয়্যার তৈরির আগ্রহ, মূল টেকনোলজি ও ভবিষ্যৎ লক্ষ্য তুলে ধরা।',
          'ফিচারড সেকশনে সেরা গিটহাব প্রজেক্ট, লাইভ অ্যাপের লিঙ্ক এবং হ্যাকাথন অ্যাওয়ার্ড পিন করে রাখা।',
        ],
      },
      {
        heading: 'Network Building & Thought Leadership',
        headingBn: 'নেটওয়ার্ক বৃদ্ধি ও প্রযুক্তিগত মতবিনিময়',
        details: [
          'Send 5-10 personalized connection requests weekly with friendly notes to DIU alumni, senior software engineers, and hiring recruiters.',
          'Share learnings publicly: Post short articles or videos when you build a project, learn a tricky algorithm, or attend a tech conference (#BuildInPublic).',
          'Engage meaningfully: Leave insightful comments on tech leaders’ posts instead of just liking them.',
        ],
        detailsBn: [
          'প্রতি সপ্তাহে ৫-১০ জন অ্যালামনাই ও রিক্রুটারকে ছোট নোটসহ কানেকশন রিকোয়েস্ট পাঠানো।',
          'শেখার অভিজ্ঞতা শেয়ার করা: কোনো প্রজেক্ট শেষ করলে তা নিয়ে লিঙ্কডইনে পোস্ট দেওয়া (#BuildInPublic)।',
          'অন্যদের পোস্টে লাইক দেওয়ার পাশাপাশি গঠনমূলক মন্তব্য করে পরিচিতি বাড়ানো।',
        ],
      },
    ],
  },
  {
    cardNum: 4,
    title: 'Card 4: Interview Preparation',
    titleBn: 'কার্ড ৪: চাকরির ইন্টারভিউয়ের পূর্ণাঙ্গ প্রস্তুতি',
    icon: '🎯',
    color: '#8B5CF6',
    sections: [
      {
        heading: 'Technical & Coding Interview Mastery',
        headingBn: 'টেকনিক্যাল কোডিং রাউন্ড প্রস্তুতি',
        details: [
          'Data Structures & Algorithms: Practice LeetCode Easy & Medium (Arrays, Hash Maps, Two Pointers, Trees, BFS/DFS).',
          'Explain Your Thought Process Out Loud: Interviewers care far more about HOW you think, communicate trade-offs, and handle edge cases than just writing code silently.',
          'Core CS Principles: Review OOP concepts, SQL joins, HTTP methods/status codes, and multithreading basics.',
        ],
        detailsBn: [
          'ডাটা স্ট্রাকচার ও অ্যালগরিদম: LeetCode-এ অ্যারে, হ্যাশম্যাপ, ট্রি ও গ্রাফ প্রবলেম নিয়মিত চর্চা করা।',
          'কোডিংয়ের সময় উচ্চস্বরে চিন্তা ভাবনা প্রকাশ করা: শুধু নিরবে কোড না লিখে কীভাবে সমাধান করছেন তা ইন্টারভিউয়ারকে বুঝিয়ে বলা।',
          'সিএস ফান্ডামেন্টালস: ওওপি, এসকিউএল জয়েন এবং এইচটিটিপি প্রোটোকলের মূল বিষয় রিভিশন দেওয়া।',
        ],
      },
      {
        heading: 'Behavioral Interviews & The STAR Method',
        headingBn: 'আচরণগত ইন্টারভিউ ও স্টার (STAR) পদ্ধতি',
        details: [
          'Situation: Set the context of the challenge (e.g. "During our 3rd-year university hackathon...").',
          'Task: Explain your exact responsibility ("I had to implement real-time data synchronization under a 24-hour deadline").',
          'Action: Describe the specific actions and tools you used ("I implemented Socket.io with Redis pub/sub and coordinated the API contract with my team").',
          'Result: Conclude with quantifiable impact ("Our app ran with zero dropped messages and won 2nd place among 40 teams").',
        ],
        detailsBn: [
          'সিচুয়েশন (Situation): পরিস্থিতির পটভূমি বর্ণনা করা।',
          'টাস্ক (Task): আপনার নির্দিষ্ট দায়িত্ব কী ছিল তা বলা।',
          'অ্যাকশন (Action): সমস্যা সমাধানে আপনি নিজে কী পদক্ষেপ নিয়েছেন তা তুলে ধরা।',
          'রেজাল্ট (Result): পরিমাপযোগ্য সফল ফলাফল দিয়ে উত্তর শেষ করা।',
        ],
      },
      {
        heading: 'Communication & Confidence Techniques',
        headingBn: 'আত্মবিশ্বাস ও সফল যোগাযোগের কৌশল',
        details: [
          'Conduct mock interviews with peers or seniors to eliminate verbal fillers ("um", "like") and build poise under pressure.',
          'If you don’t know an answer, NEVER guess or fake it! Confidently say: "I haven\'t worked with that specific tool yet, but based on my knowledge of [X], here is how I would approach learning and resolving it..."',
          'Prepare 3 insightful questions for the interviewer at the end (e.g., "What does a typical day look like on this engineering team?", "What is the biggest technical challenge your team is tackling this quarter?").',
        ],
        detailsBn: [
          'সিনিয়র বা বন্ধুদের সাথে মক ইন্টারভিউ দিয়ে জড়তা ও ভয় দূর করা।',
          'কোনো উত্তর জানা না থাকলে মিথ্যা না বলে সততার সাথে শেখার আগ্রহ ও যৌক্তিক সমাধানের উপায় প্রকাশ করা।',
          'ইন্টারভিউয়ের শেষে ইন্টারভিউয়ারকে জিজ্ঞাসা করার জন্য ২টি চমৎকার প্রশ্ন আগেই প্রস্তুত রাখা।',
        ],
      },
    ],
  },
  {
    cardNum: 5,
    title: 'Card 5: Getting Your First Job',
    titleBn: 'কার্ড ৫: প্রথম চাকরি লাভ ও প্রফেশনাল পদার্পণ',
    icon: '🚀',
    color: '#A3F36B',
    sections: [
      {
        heading: 'Internship Launchpad',
        headingBn: 'ইন্টার্নশিপের মাধ্যমে ক্যারিয়ার সূচনা',
        details: [
          'Treat your 4th-year final internship as an extended 3-month job interview; over 70% of interns who demonstrate proactive ownership receive full-time return offers.',
          'Be proactive: ask questions, write clean documentation, respect code reviews, and always deliver tasks before deadlines.',
        ],
        detailsBn: [
          'চতুর্থ বর্ষের ইন্টার্নশিপকে চাকরির দীর্ঘমেয়াদী পরীক্ষা মনে করে গুরুত্ব দেওয়া; দায়িত্বশীল ইন্টার্নদের ৭০% সরাসরি স্থায়ী চাকরির অফার পান।',
          'সক্রিয়ভাবে কাজে অংশ নেওয়া, পরিচ্ছন্ন কোড লেখা এবং সিনিয়রদের ফিডব্যাক ইতিবাচকভাবে গ্রহণ করা।',
        ],
      },
      {
        heading: 'Strategic Applications & Follow-Up Protocol',
        headingBn: 'কৌশলী আবেদন ও ফলো-আপ নিয়মাবলি',
        details: [
          'Tailor your CV for every role: tweak keywords to match the specific job requirements instead of blindly sending 100 generic applications.',
          'Always send a polite, professional Thank-You email within 24 hours of completing an interview.',
          'If you haven’t heard back after 7-10 business days, send a respectful 2-sentence follow-up inquiry.',
        ],
        detailsBn: [
          'প্রতিটি সার্কুলারের চাহিদা অনুযায়ী সিভি কাস্টমাইজ করে আবেদন করা।',
          'ইন্টারভিউ শেষ হওয়ার ২৪ ঘণ্টার মধ্যে একটি বিনীত ‘ধন্যবাদ’ ইমেইল পাঠানো।',
          '৭-১০ কার্যদিবস পেরিয়ে গেলে বিনীতভাবে ফলো-আপ মেসেজ পাঠানো।',
        ],
      },
      {
        heading: 'First 90 Days Success Mindset',
        headingBn: 'চাকরির প্রথম ৯০ দিনের সাফল্যের মানসিকতা',
        details: [
          'Listen twice as much as you speak; understand the company’s codebase architecture and coding conventions thoroughly.',
          'Take copious notes during onboarding and meetings so seniors never have to repeat setup steps twice.',
          'Embrace a lifelong learner mindset: technology evolves constantly, and your university degree is merely the starting line of an extraordinary career!',
        ],
        detailsBn: [
          'প্রথম দিকে মনোযোগ দিয়ে প্রতিষ্ঠানের কোডবেস ও নিয়মাবলি শেখা।',
          'মিটিং ও অনবোর্ডিংয়ের সময় নোট লিখে রাখা যাতে একই বিষয় বারবার জিজ্ঞেস করতে না হয়।',
          'আজীবন শেখার মানসিকতা ধরে রাখা: প্রযুক্তি প্রতিনিয়ত পরিবর্তনশীল এবং বিশ্ববিদ্যালয় হলো এক উজ্জ্বল ক্যারিয়ারের শুরু মাত্র!',
        ],
      },
    ],
  },
];

const LEVEL_7_QUESTIONS = [
  {
    id: 'l7_q1',
    promptEn: 'What is the most effective approach to formatting your CV/Resume as a graduating fresh student?',
    promptBn: 'গ্র্যাজুয়েট হওয়া ফ্রেশারদের জন্য সিভির সবচেয়ে কার্যকরী ও গ্রহণযোগ্য ফরম্যাট কোনটি?',
    options: [
      { id: 'a', textEn: '1-page clean ATS-friendly single-column layout with measurable project impacts', textBn: '১ পৃষ্ঠার পরিষ্কার ATS-বান্ধব লেআউট ও পরিমাপযোগ্য প্রজেক্টের বিবরণ' },
      { id: 'b', textEn: '5-page colorful booklet with childhood memories', textBn: '৫ পৃষ্ঠার রঙিন ছোটবেলার গল্পের বই' },
      { id: 'c', textEn: 'Blank piece of paper with only a signature', textBn: 'শুধু স্বাক্ষর দেওয়া সাদা কাগজ' },
      { id: 'd', textEn: 'Scanned handwritten page', textBn: 'হাতে লেখা কাগজের ছবি' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Recruiters spend 6-8 seconds reviewing a resume. A single-page, ATS-optimized layout with quantified achievements guarantees maximum callback rates.',
    explanationBn: 'রিক্রুটাররা সাধারণত ৬-৮ সেকেন্ড রেজুমে দেখেন। তাই ১ পৃষ্ঠার গোছানো ATS-বান্ধব সিভি সবচেয়ে কার্যকর।',
  },
  {
    id: 'l7_q2',
    promptEn: 'Which formula does Google recommend for describing project accomplishments on your CV?',
    promptBn: 'সিভিতে প্রজেক্টের কাজের বিবরণ লেখার জন্য গুগল কোন ফর্মুলা অনুসরণ করতে পরামর্শ দেয়?',
    options: [
      { id: 'a', textEn: 'Accomplished [X], as measured by [Y], by doing [Z]', textBn: '[X] অর্জন করেছি, যা [Y] পরিমাপে প্রমাণিত, [Z] বাস্তবায়নের মাধ্যমে' },
      { id: 'b', textEn: 'Hoping for [X], without [Y], by ignoring [Z]', textBn: 'কোনো কাজ না করে আশা করা' },
      { id: 'c', textEn: 'Copy-pasting Wikipedia paragraphs', textBn: 'উইকিপিডিয়া কপি করা' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Google\'s XYZ formula ("Accomplished X, as measured by Y, by doing Z") proves measurable impact using concrete data.',
    explanationBn: 'গুগলের XYZ ফর্মুলা কাজের বাস্তব সাফল্য ও পরিসংখ্যানগত ফলাফল স্পষ্টভাবে তুলে ধরে।',
  },
  {
    id: 'l7_q3',
    promptEn: 'What is the recommended professional practice if an interviewer asks a technical question you don\'t know the answer to?',
    promptBn: 'ইন্টারভিউতে কোনো টেকনিক্যাল প্রশ্নের উত্তর জানা না থাকলে কোনটি সবচেয়ে পেশাদার ও বুদ্ধিমত্তার পরিচয়?',
    options: [
      { id: 'a', textEn: 'Admit honestly, show curiosity, and explain how you would logically approach learning or solving it', textBn: 'সততার সাথে স্বীকার করা, আগ্রহ দেখানো এবং যৌক্তিকভাবে কীভাবে সমাধান করবেন তা বলা' },
      { id: 'b', textEn: 'Make up a fake answer confidently', textBn: 'বানিয়ে ভুল উত্তর দেওয়া' },
      { id: 'c', textEn: 'Walk out of the room immediately', textBn: 'রুম থেকে বের হয়ে যাওয়া' },
      { id: 'd', textEn: 'Blame the university teachers', textBn: 'শিক্ষকদের দোষারোপ করা' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Senior interviewers value intellectual honesty and problem-solving reasoning. Admitting gaps with a structured learning approach leaves a great impression.',
    explanationBn: 'সততা ও যৌক্তিক চিন্তাভাবনা প্রকাশ করা ইন্টারভিউয়ারদের কাছে অত্যন্ত প্রশংসিত হয়।',
  },
  {
    id: 'l7_q4',
    promptEn: 'What percentage of tech jobs are estimated to be filled through internal employee referrals and networking before public advertising?',
    promptBn: 'চাকরির সার্কুলার জনসমক্ষে প্রকাশের আগেই নেটওয়ার্কিং ও রেফারেলের মাধ্যমে প্রায় শতকরা কত ভাগ পদ পূরণ হয়ে যায়?',
    options: [
      { id: 'a', textEn: 'Over 60% of technical roles', textBn: '৬০%-এরও বেশি টেকনিক্যাল চাকরি' },
      { id: 'b', textEn: '0% (Nobody uses referrals)', textBn: '০% (কেউ রেফারেল ব্যবহার করে না)' },
      { id: 'c', textEn: 'Only 2%', textBn: 'মাত্র ২%' },
      { id: 'd', textEn: '100% of all jobs in the universe', textBn: 'সব চাকরি' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Industry data demonstrates that over 60% of open engineering roles are filled via trusted referrals from alumni and employees.',
    explanationBn: 'গবেষণায় দেখা গেছে ৬০%-এর বেশি টেকনিক্যাল চাকরি সরাসরি সহকর্মী বা অ্যালামনাই রেফারেলের মাধ্যমে সম্পন্ন হয়।',
  },
  {
    id: 'l7_q5',
    promptEn: 'What should you do within 24 hours of completing a job interview to reinforce a positive professional impression?',
    promptBn: 'ইন্টারভিউ সম্পন্ন হওয়ার ২৪ ঘণ্টার মধ্যে ইতিবাচক পেশাদার ভাবমূর্তি বজায় রাখতে আপনার কী করা উচিত?',
    options: [
      { id: 'a', textEn: 'Send a polite, concise Thank-You email expressing gratitude for the interviewer\'s time', textBn: 'ইন্টারভিউয়ারকে ধন্যবাদ জানিয়ে একটি সংক্ষিপ্ত ও বিনীত থ্যাংক-ইউ ইমেইল পাঠানো' },
      { id: 'b', textEn: 'Call the CEO at midnight', textBn: 'মাঝরাতে সিইওকে ফোন করা' },
      { id: 'c', textEn: 'Complain on social media', textBn: 'সোশ্যাল মিডিয়ায় ক্ষোভ প্রকাশ করা' },
      { id: 'd', textEn: 'Do nothing and forget about it', textBn: 'কিছু না করে ভুলে যাওয়া' },
    ],
    correctOptionId: 'a',
    explanationEn: 'A timely, thoughtful thank-you email reiterates your enthusiasm for the role and sets you apart from competing candidates.',
    explanationBn: '২৪ ঘণ্টার মধ্যে একটি আন্তরিক থ্যাংক-ইউ ইমেইল পাঠানো শিষ্টাচারের প্রতীক এবং আপনার আগ্রহের প্রমাণ দেয়।',
  },
];

export const Level7CampusLegendFinale: React.FC<Level7CampusLegendFinaleProps> = ({
  node,
  user: _user,
  onComplete,
  onClose,
  lang,
}) => {
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [inQuiz, setInQuiz] = useState<boolean>(false);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [showGrandFinale, setShowGrandFinale] = useState<boolean>(false);

  const totalCards = FINALE_CARDS.length; // 5 cards
  const card = FINALE_CARDS[currentCardIndex];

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

  const currentQ = LEVEL_7_QUESTIONS[currentQIndex];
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
    if (currentQIndex < LEVEL_7_QUESTIONS.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      soundFx.playCelebrate();
      setShowGrandFinale(true);
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {!inQuiz && !showGrandFinale ? (
        /* =================================================================== */
        /* 5 SEQUENTIAL CAREER PREPARATION CARDS                               */
        /* =================================================================== */
        <div className="space-y-4">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-questLime">
              <Trophy className="w-4 h-4" />
              <span>
                {lang === 'bn'
                  ? `ক্যাম্পাস লিজেন্ড ফাইনাল • কার্ড ${currentCardIndex + 1} / ${totalCards}`
                  : `Campus Legend Finale • Card ${currentCardIndex + 1} of ${totalCards}`}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {FINALE_CARDS.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    currentCardIndex === idx ? 'w-6 bg-questLime shadow-lime-glow-sm' : 'w-2 bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Sequential Card */}
          <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
            {/* Card Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{card.icon}</span>
                <div>
                  <span
                    className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider"
                    style={{
                      backgroundColor: `${card.color}25`,
                      color: card.color,
                      border: `1px solid ${card.color}50`,
                    }}
                  >
                    Level 7 Legend Milestone
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                    {lang === 'bn' ? card.titleBn : card.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* Card Sections */}
            <div className="space-y-3">
              {card.sections.map((sec, sIdx) => (
                <div key={sIdx} className="p-3.5 rounded-game-lg bg-[#0E1A2C] border border-slate-800 space-y-2 text-xs">
                  <h4 className="font-bold text-discoveryBlue flex items-center gap-1.5 text-xs">
                    <Sparkles className="w-3.5 h-3.5 text-questLime shrink-0" />
                    <span>{lang === 'bn' ? sec.headingBn : sec.heading}</span>
                  </h4>
                  <ul className="space-y-1.5 pl-1 text-slate-300">
                    {(lang === 'bn' ? sec.detailsBn : sec.details).map((item, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-questLime mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <button
                disabled={currentCardIndex === 0}
                onClick={handlePrevCard}
                className="px-4 py-2 rounded-game bg-[#1E3148] hover:bg-[#253B56] text-xs font-bold text-slate-300 disabled:opacity-30 disabled:pointer-events-none flex items-center space-x-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'পূর্ববর্তী কার্ড' : 'Previous Card'}</span>
              </button>

              <button
                onClick={handleNextCard}
                className="px-5 py-2.5 rounded-game bg-questLime hover:bg-questLime-hover text-midnight text-xs font-black shadow-lime-glow flex items-center space-x-1.5 transition-transform active:scale-95"
              >
                <span>
                  {currentCardIndex < totalCards - 1
                    ? lang === 'bn'
                      ? 'পরবর্তী কার্ড'
                      : 'Next Card'
                    : lang === 'bn'
                    ? 'ফাইনাল কুইজ শুরু করুন'
                    : 'Start Final Quiz'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : inQuiz && !showGrandFinale ? (
        /* =================================================================== */
        /* LEVEL 7 FINAL QUIZ: 5 QUESTIONS WITH INSTANT FEEDBACK               */
        /* =================================================================== */
        <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 space-y-4 animate-fadeIn">
          {/* Quiz Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-questLime/20 text-questLime border border-questLime/40">
                {lang === 'bn' ? 'ক্যাম্পাস লিজেন্ড ফাইনাল কুইজ' : 'Grand Finale Final Quiz'}
              </span>
              <h4 className="text-sm font-black text-slate-100 mt-1">
                {lang === 'bn'
                  ? `প্রশ্ন ${currentQIndex + 1} / ${LEVEL_7_QUESTIONS.length}`
                  : `Question ${currentQIndex + 1} of ${LEVEL_7_QUESTIONS.length}`}
              </h4>
            </div>
            <div className="flex items-center gap-1">
              {LEVEL_7_QUESTIONS.map((q, idx) => (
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

          {/* Instant Educational Feedback on Mistake or Correct Answer */}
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
                  : lang === 'bn' ? '✗ ভুল উত্তর — সঠিক পেশাদার গাইডলাইন:' : '✗ Incorrect — Official Career Standard:'}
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
                  {currentQIndex < LEVEL_7_QUESTIONS.length - 1
                    ? lang === 'bn'
                      ? 'পরবর্তী প্রশ্ন'
                      : 'Next Question'
                    : lang === 'bn'
                    ? 'ফাইনাল সম্পন্ন করুন ও সার্টিফিকেট দেখুন'
                    : 'Complete Quiz & View Grand Finale'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* =================================================================== */
        /* BEAUTIFUL ANIMATED THANK YOU CARD & CONGRATULATORY GRAND FINALE    */
        /* =================================================================== */
        <div className="relative p-6 sm:p-8 rounded-game-2xl bg-gradient-to-b from-[#14293D] via-[#0E1A2C] to-[#0A1320] border-2 border-questLime shadow-[0_0_50px_rgba(163,243,107,0.35)] text-center space-y-6 animate-fadeIn overflow-hidden">
          {/* Background Confetti & Glow Embellishments */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-questLime/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-discoveryBlue/15 rounded-full blur-3xl pointer-events-none" />

          {/* Animated Golden Trophy with Floating Badge */}
          <div className="relative inline-block mx-auto mt-2">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.5)] border-4 border-amber-200 animate-bounce">
              <Trophy className="w-12 h-12 text-midnight drop-shadow-md" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full bg-questLime border-2 border-midnight flex items-center justify-center text-midnight shadow-lg animate-pulse">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>

          {/* Congratulations Title Banner */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-questLime/20 border border-questLime/60 text-questLime text-xs font-black uppercase tracking-widest shadow-lime-glow-sm">
              <PartyPopper className="w-4 h-4" />
              <span>Campus Legend Achieved</span>
              <PartyPopper className="w-4 h-4" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-100 font-manrope">
              {lang === 'bn'
                ? 'অভিনন্দন! আপনি এখন ক্যাম্পাসের লিজেন্ড!'
                : 'Congratulations! You Are A Campus Legend!'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
              {lang === 'bn'
                ? 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটির পুরো ৩ডি ক্যাম্পাস ওয়ার্ল্ড, ভর্তি নির্দেশিকা, পেমেন্ট, ডিপার্টমেন্ট হাব, ৭টি ক্যাম্পাস জোন, ৪ বছরের স্কিল ট্রি এবং ৭টি ক্যারিয়ার ট্র্যাক সফলভাবে জয় করে আপনি আপনার যাত্রা সম্পন্ন করেছেন!'
                : 'You have mastered the entire 3D Campus World, admission guide, payment systems, department hubs, open campus zones, 4-year skills tree, and career roadmaps!'}
            </p>
          </div>

          {/* Thank You Card Box */}
          <div className="p-4 sm:p-5 rounded-game-xl bg-[#0E1A2C]/90 border border-questLime/40 max-w-md mx-auto text-left space-y-3 shadow-inner">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-400 fill-rose-400 animate-pulse" />
                <span className="font-extrabold text-xs text-slate-100">
                  {lang === 'bn' ? 'কৃতজ্ঞতা ও শুভেচ্ছা বার্তা' : 'A Heartfelt Thank You'}
                </span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-discoveryBlue/20 text-discoveryBlue">
                DIU QUEST 2026
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {lang === 'bn'
                ? 'ডিআইইউ কোয়েস্টে অংশগ্রহণ করার জন্য আপনাকে আন্তরিক ধন্যবাদ। আপনার নতুন বিশ্ববিদ্যালয় জীবন ও ভবিষ্যৎ কর্মক্ষেত্র হোক সাফল্য, নতুন উদ্ভাবন ও অর্জনে ভরপুর। ড্যাফোডিল পরিবার আপনার পাশে থাকবে আজীবন।'
                : 'Thank you for embarking on this immersive campus odyssey. May your academic journey at Daffodil International University and future professional career be crowned with brilliance, innovation, and triumphant milestones!'}
            </p>
            <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 font-semibold border-t border-slate-800/80">
              <span>DIU Pathfinder & Mentorship Guild</span>
              <span className="text-questLime font-bold">100% Odyssey Complete ✓</span>
            </div>
          </div>

          {/* Points & Legendary Stamp Badges */}
          <div className="grid grid-cols-3 gap-2.5 max-w-md mx-auto text-center">
            <div className="p-3 rounded-game bg-[#142336] border border-slate-700">
              <span className="text-[10px] text-slate-400 uppercase font-black block">Awarded Points</span>
              <span className="text-base font-black text-questLime">+{node.rewardXP || 100} XP</span>
            </div>
            <div className="p-3 rounded-game bg-[#142336] border border-slate-700">
              <span className="text-[10px] text-slate-400 uppercase font-black block">Title Earned</span>
              <span className="text-xs font-black text-amber-300 truncate block mt-0.5">Legendary</span>
            </div>
            <div className="p-3 rounded-game bg-[#142336] border border-slate-700">
              <span className="text-[10px] text-slate-400 uppercase font-black block">Campus Map</span>
              <span className="text-xs font-black text-discoveryBlue truncate block mt-0.5">100% Unlocked</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => {
                onComplete();
                onClose();
              }}
              className="w-full sm:w-auto px-8 py-3 rounded-game bg-questLime hover:bg-questLime-hover text-midnight text-xs font-black shadow-lime-glow flex items-center justify-center space-x-2 transition-transform active:scale-95"
            >
              <span>{lang === 'bn' ? 'ক্যাম্পাস ওয়ার্ল্ডে ফিরে যান' : 'Return to Campus Diorama'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
