import { connectDB, disconnectDB } from '../config/db.js';
import { WorldLevel } from '../models/WorldLevel.js';
import { Department } from '../models/Department.js';
import { Club } from '../models/Club.js';
import { SkillNode } from '../models/SkillNode.js';
import { CareerTrack } from '../models/CareerTrack.js';
import { BackpackGuide } from '../models/BackpackGuide.js';
import { Badge } from '../models/Badge.js';
import { User } from '../models/User.js';
import { PlayerStats } from '../models/PlayerStats.js';
import { ALL_DEPARTMENT_SKILLS, ALL_CAREER_TRACKS } from '../data/skillsAndCareersData.js';

export async function seedV3Database() {
  console.log('====================================================');
  console.log('  DIU QUEST v3.0 — MASTER SEEDER (Levels 0–7 & 7 Depts)');
  console.log('====================================================');

  await connectDB();

  // -------------------------------------------------------------
  // 1. Seed Badges
  // -------------------------------------------------------------
  console.log('[Seed] Seeding Official Badges...');
  const badges = [
    {
      _id: 'bdg_verified_student',
      name: 'Verified DIU Student',
      description: 'Institutional @diu.edu.bd authenticated student of Daffodil International University.',
      iconKey: 'shield-check',
      category: 'achievement',
      unlockRule: { type: 'domain_verified', targetId: 'diu.edu.bd' },
    },
    {
      _id: 'bdg_admitted_explorer',
      name: 'Admitted Explorer',
      description: 'Completed Level 1 Admission Gate eligibility & document requirements.',
      iconKey: 'file-check',
      category: 'story',
      unlockRule: { type: 'level_completed', targetId: 'lvl_01_admission' },
    },
    {
      _id: 'bdg_active_scholar',
      name: 'Active Scholar',
      description: 'Mastered Level 2 Payment, BLC portal & Course Registration flow.',
      iconKey: 'book-open',
      category: 'story',
      unlockRule: { type: 'level_completed', targetId: 'lvl_02_payment_reg' },
    },
    {
      _id: 'bdg_dept_specialist',
      name: 'Department Specialist',
      description: 'Chose a department and completed domain labs exploration in Level 3.',
      iconKey: 'award',
      category: 'exploration',
      unlockRule: { type: 'level_completed', targetId: 'lvl_03_department_hub' },
    },
    {
      _id: 'bdg_campus_navigator',
      name: 'Campus Navigator',
      description: 'Explored Level 4 Open Campus Hub: Labs, Clubs, Halls, Zoo, Food Court, Mosque & Sports.',
      iconKey: 'compass',
      category: 'exploration',
      unlockRule: { type: 'level_completed', targetId: 'lvl_04_open_campus' },
    },
    {
      _id: 'bdg_skill_master',
      name: 'Skill Tree Master',
      description: 'Completed Level 5 Year 1–4 Technical and Non-Technical development roadmaps.',
      iconKey: 'sparkles',
      category: 'achievement',
      unlockRule: { type: 'level_completed', targetId: 'lvl_05_skill_tree' },
    },
    {
      _id: 'bdg_career_pathfinder',
      name: 'Career Pathfinder',
      description: 'Selected graduation Career Track and completed the Career Boss Scenario in Level 6.',
      iconKey: 'target',
      category: 'special',
      unlockRule: { type: 'level_completed', targetId: 'lvl_06_career_roadmap' },
    },
    {
      _id: 'bdg_campus_legend',
      name: 'DIU Campus Legend',
      description: 'Conquered Level 7 4-Year Readiness Boss Challenge & unlocked the Legend ID card.',
      iconKey: 'trophy',
      category: 'special',
      unlockRule: { type: 'level_completed', targetId: 'lvl_07_campus_legend' },
    },
  ];

  for (const b of badges) {
    await Badge.findByIdAndUpdate(b._id, b, { upsert: true });
  }

  // -------------------------------------------------------------
  // 2. Seed All 7 Starter Departments (Section 3.1–3.7)
  // -------------------------------------------------------------
  console.log('[Seed] Seeding 7 Starter Departments (SWE, CSE, BBA, EEE, NFE, LAW, Pharmacy)...');
  const departments = [
    {
      _id: 'dept_swe',
      code: 'SWE',
      name: 'Department of Software Engineering',
      nameBn: 'সফটওয়্যার ইঞ্জিনিয়ারিং বিভাগ',
      themeColor: '#53B8FF',
      subLevelIds: ['sub_swe_labs'],
      labs: [
        {
          id: 'swe_lab_ds',
          name: 'Data Science Lab (AB4-601)',
          room: 'AB4-601',
          building: 'Academic Building 4 (AB4)',
          focusEn: 'Big Data analytics, Machine Learning pipelines, and predictive modeling.',
          focusBn: 'বিগ ডেটা অ্যানালিটিক্স, মেশিন লার্নিং পাইপলাইন ও প্রেডিক্টিভ মডেলিং।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/swe',
        },
        {
          id: 'swe_lab_cyber',
          name: 'Cyber Security Center & Lab (AB4-614)',
          room: 'AB4-614',
          building: 'Academic Building 4 (AB4)',
          focusEn: 'Penetration testing, secure coding audits, and ethical hacking simulations.',
          focusBn: 'পেনিট্রেশন টেস্টিং, সিকিউর কোডিং অডিট ও এথিক্যাল হ্যাকিং সিমুলেশন।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/swe',
        },
        {
          id: 'swe_lab_robotics',
          name: 'Robotics Lab (AB4-613)',
          room: 'AB4-613',
          building: 'Academic Building 4 (AB4)',
          focusEn: 'Embedded software, ROS programming, and IoT hardware interfacing.',
          focusBn: 'এমবেডেড সফটওয়্যার, আর ও এস প্রোগ্রামিং ও আইওটি ইন্টারফেসিং।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/swe',
        },
        {
          id: 'swe_lab_sqa',
          name: 'Software Quality Assurance (SQA) & Testing Lab',
          room: 'AB4-610',
          building: 'Academic Building 4 (AB4)',
          focusEn: 'Selenium/Cypress automated testing, performance benchmarking, and test plan creation.',
          focusBn: 'অটোমেটেড টেস্টিং, পারফর্মেন্স বেঞ্চমার্কিং ও টেস্ট প্ল্যানিং।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/swe',
        },
        {
          id: 'swe_lab_prog',
          name: 'Core SWE Programming Labs (AB4-609, 616)',
          room: 'AB4-609 & 616',
          building: 'Academic Building 4 (AB4)',
          focusEn: 'C, Java, Python, and Full-Stack web architecture practice.',
          focusBn: 'সি, জাভা, পাইথন এবং ফুলস্ট্যাক ওয়েব আর্কিটেকচার অনুশীলন।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/swe',
        },
      ],
      seniorWarnings: [
        {
          year: 1,
          warningEn: 'Do NOT skip Git/GitHub from Year 1; storing code on cloud prevents losing final project submissions.',
          warningBn: '১ম বর্ষ থেকে গিট/গিটহাব এড়িয়ে যাবেন না; কোড ব্যাকআপ থাকা প্রজেক্ট সাবমিশনে অত্যাবশ্যক।',
        },
        {
          year: 2,
          warningEn: 'Failing to master Data Structures & OOP will severely hurt your 3rd year Capstone and interview screening.',
          warningBn: 'ডাটা স্ট্রাকচার ও ওওপি আয়ত্ত না করলে ৩য় বর্ষের ক্যাপস্টোন প্রজেক্টে বড় বিপদে পড়বেন।',
        },
        {
          year: 3,
          warningEn: 'Start your Capstone Project problem statement early; do not leave architectural decisions for Year 4.',
          warningBn: 'ক্যাপস্টোন প্রজেক্টের আইডিয়া ও আর্কিটেকচার ৩য় বর্ষেই চূড়ান্ত করে ফেলুন।',
        },
        {
          year: 4,
          warningEn: 'Do not submit generic tutorial clones in your CV; build at least one deployed, production-ready product with tests.',
          warningBn: 'সিভিতে টিউটোরিয়াল কপি-পেস্ট প্রজেক্ট দেবেন না; অন্তত একটি লাইভ ডিপ্লয়েড প্রজেক্ট রাখুন।',
        },
      ],
      sourceUrl: 'https://daffodilvarsity.edu.bd/department/swe',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'dept_cse',
      code: 'CSE',
      name: 'Department of Computer Science & Engineering',
      nameBn: 'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগ',
      themeColor: '#A3F36B',
      subLevelIds: ['sub_cse_labs'],
      labs: [
        {
          id: 'cse_lab_acm',
          name: 'ACM Lab & ICPC Training Center',
          room: 'KT-302',
          building: 'Knowledge Tower (KT)',
          focusEn: 'Competitive programming mentoring, advanced algorithms, and ICPC practice.',
          focusBn: 'কম্পিটিটিভ প্রোগ্রামিং মেন্টরিং, অ্যাডভান্সড অ্যালগরিদম ও আইসিপিসি প্র্যাকটিস।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/cse',
        },
        {
          id: 'cse_lab_nlp',
          name: 'DIU NLP & ML Research Lab (KT-203A)',
          room: 'KT-203A',
          building: 'Knowledge Tower (KT)',
          focusEn: 'Bangla NLP research, LLM fine-tuning, and Deep Learning vision models.',
          focusBn: 'বাংলা এনএলপি গবেষণা, এলএলএম ফাইন-টিউনিং ও ডিপ লার্নিং ভিশন মডেল।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/cse',
        },
        {
          id: 'cse_lab_arvr',
          name: 'AR/VR & Game Development Lab (KT-202A)',
          room: 'KT-202A',
          building: 'Knowledge Tower (KT)',
          focusEn: 'Unity/Unreal engine game development, Meta Quest XR apps, and 3D modeling.',
          focusBn: 'ইউনিটি/আনরিয়াল গেম ডেভেলপমেন্ট ও মেটা কোয়েস্ট এক্সআর অ্যাপস।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/cse',
        },
        {
          id: 'cse_lab_iot',
          name: 'IoT Lab (KT-502) & ESRC (KT-301)',
          room: 'KT-502 / KT-301',
          building: 'Knowledge Tower (KT)',
          focusEn: 'Microcontroller sensor networks, smart campus telemetry, and edge computing.',
          focusBn: 'মাইক্রোকন্ট্রোলার সেন্সর নেটওয়ার্ক, স্মার্ট ক্যাম্পাস টেলিমেট্রি।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/cse',
        },
        {
          id: 'cse_lab_fab',
          name: 'Fab Lab, DIU (Innovation Lab Ground Floor)',
          room: 'Ground Floor',
          building: 'Innovation Lab Complex',
          focusEn: 'Rapid hardware prototyping, 3D printing, laser engraving, and CNC milling.',
          focusBn: 'র‌্যাপিড হার্ডওয়্যার প্রোটোটাইপিং, ৩ডি প্রিন্টিং ও লেজার কাটিং।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/lab-facilities',
        },
      ],
      seniorWarnings: [
        {
          year: 1,
          warningEn: 'Do not procrastinate on solving online judge problems (Codeforces/Beecrowd/LeetCode); solve 100+ in Year 1.',
          warningBn: '১ম বর্ষ থেকেই অনলাইন জাজে প্রবলেম সলভ করুন; অন্তত ১০০টি সমস্যার সমাধান করুন।',
        },
        {
          year: 2,
          warningEn: 'Database queries and computer networks are tested in every technical interview; do not treat them as rote exams.',
          warningBn: 'ডাটাবেজ ও কম্পিউটার নেটওয়ার্কস টেকনিক্যাল ইন্টারভিউয়ের প্রধান স্তম্ভ।',
        },
        {
          year: 3,
          warningEn: 'Pick one deep track (AI, Systems, or Web); jumping between 5 frameworks results in zero finished portfolio pieces.',
          warningBn: 'একাধিক ট্র্যাকে বিভ্রান্ত না হয়ে যেকোনো একটি স্পেশালাইজেশনে গভীর দক্ষতা অর্জন করুন।',
        },
        {
          year: 4,
          warningEn: 'Thesis publications take 6–9 months for peer review; start writing in the 7th semester if targeting abroad.',
          warningBn: 'হাইয়ার স্টাডিজের লক্ষ্য থাকলে ৭ম সেমিস্টার থেকেই পেপার লেখা শুরু করুন।',
        },
      ],
      sourceUrl: 'https://daffodilvarsity.edu.bd/department/cse',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'dept_bba',
      code: 'BBA',
      name: 'Department of Business Administration',
      nameBn: 'বিজনেস অ্যাডমিনিস্ট্রেশন বিভাগ',
      themeColor: '#F59E0B',
      subLevelIds: ['sub_bba_labs'],
      labs: [
        {
          id: 'bba_lab_innov',
          name: 'BBA Innovation Lab',
          room: 'KT 10th Floor',
          building: 'Knowledge Tower (KT)',
          focusEn: 'Business incubation, financial modeling, and venture capital pitch training.',
          focusBn: 'বিজনেস ইনকিউবেশন, ফিন্যান্সিয়াল মডেলিং ও ভেঞ্চার ক্যাপিটাল পিচিং।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/bba',
        },
        {
          id: 'bba_lab_mkt',
          name: 'DIU Marketing Lab',
          room: 'KT 11th Floor',
          building: 'Knowledge Tower (KT)',
          focusEn: 'Digital marketing analytics, consumer behavior research, and brand design.',
          focusBn: 'ডিজিটাল মার্কেটিং অ্যানালিটিক্স ও কনজিউমার বিহেভিয়ার রিসার্চ।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/bba',
        },
        {
          id: 'bba_lab_comp',
          name: 'BBA Computer Lab & Business Analytics',
          room: 'KT 11th Floor',
          building: 'Knowledge Tower (KT)',
          focusEn: 'Advanced MS Excel modeling, Power BI dashboarding, and ERP simulation.',
          focusBn: 'এক্সেল ফিন্যান্সিয়াল মডেলিং, পাওয়ার বিআই ড্যাশবোর্ড ও ইআরপি সিমুলেশন।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/bba',
        },
      ],
      seniorWarnings: [
        {
          year: 1,
          warningEn: 'Do not overlook business communication and MS Excel; every corporate internship requires advanced spreadsheets.',
          warningBn: 'এক্সেল ও প্রেজেন্টেশন স্কিল প্রথম বর্ষ থেকেই চর্চা করুন।',
        },
        {
          year: 2,
          warningEn: 'Join national business case competitions early through DIUBEC to build proven teamwork credentials.',
          warningBn: 'বিজনেস কেইস কম্পিটিশনে অংশ নিয়ে বাস্তব সমস্যা সমাধানের অভিজ্ঞতা নিন।',
        },
        {
          year: 3,
          warningEn: 'Select your major (Finance, Marketing, HRM, SCM) based on market demand and personal affinity.',
          warningBn: 'মার্কেট ট্রেন্ড ও নিজের দক্ষতার সাথে মিলিয়ে মেজর পছন্দ করুন।',
        },
        {
          year: 4,
          warningEn: 'LinkedIn networking and corporate mentorship are crucial for securing multinational entry roles.',
          warningBn: 'গ্র্যাজুয়েশনের আগেই লিংকডইন নেটওয়ার্কিং ও ইন্টার্নশিপ অভিজ্ঞতা নিশ্চিত করুন।',
        },
      ],
      sourceUrl: 'https://daffodilvarsity.edu.bd/department/bba',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'dept_eee',
      code: 'EEE',
      name: 'Department of Electrical & Electronic Engineering',
      nameBn: 'ইলেকট্রিক্যাল অ্যান্ড ইলেকট্রনিক ইঞ্জিনিয়ারিং বিভাগ',
      themeColor: '#F97316',
      subLevelIds: ['sub_eee_labs'],
      labs: [
        {
          id: 'eee_lab_circ',
          name: 'Electrical Circuit Lab (105) & Electronics Lab (106)',
          room: 'Rooms 105 & 106',
          building: 'EEE Building',
          focusEn: 'AC/DC circuit experiments, oscilloscope measurements, and analog filter design.',
          focusBn: 'সার্কিট অ্যানালাইসিস, অসিলোস্কোপ মেজারমেন্ট ও অ্যানালগ ফিল্টার ডিজাইন।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/eee',
        },
        {
          id: 'eee_lab_micro',
          name: 'Microprocessor & Interfacing (108) & Control System (102)',
          room: 'Rooms 108 & 102',
          building: 'EEE Building',
          focusEn: '8086 microprocessors, PLC automation, and feedback control architectures.',
          focusBn: 'মাইক্রোপ্রসেসর ইন্টারফেসিং, পিএলসি অটোমেশন ও কন্ট্রোল সিস্টেম।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/eee',
        },
        {
          id: 'eee_lab_power',
          name: 'Power System (104) & Energy Conversion (101)',
          room: 'Rooms 104 & 101',
          building: 'EEE Building',
          focusEn: 'Transformers, AC/DC machines, transmission line modeling, and grid protection.',
          focusBn: 'ট্রান্সফরমার, ইলেকট্রিক মোটর ও পাওয়ার গ্রিড সুরক্ষা।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/eee',
        },
        {
          id: 'eee_lab_solar',
          name: 'Solar & Renewable Energy Research Lab (500)',
          room: 'Room 500',
          building: 'EEE Building',
          focusEn: 'Photovoltaic panel testing, smart inverters, and battery energy storage research.',
          focusBn: 'সোলার ফটোভোলটাইক গবেষণা ও রিনিউয়েবল এনার্জি সিস্টেম।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/eee',
        },
      ],
      seniorWarnings: [
        {
          year: 1,
          warningEn: 'Lab safety rules and multimeter polarity must be respected to prevent damaging expensive components.',
          warningBn: 'ল্যাব সেফটি ও পোলারিটি চেক না করে সার্কিট অন করবেন না।',
        },
        {
          year: 2,
          warningEn: 'Learn PCB layout design (KiCad/Proteus) and MATLAB early for industrial readiness.',
          warningBn: 'প্রোটিয়াস/কিক্যাড এবং ম্যাটল্যাব সফটওয়্যারে দক্ষতা বাড়ান।',
        },
        {
          year: 3,
          warningEn: 'Decide between Power/Energy versus Electronics/VLSI specialization before semester 6.',
          warningBn: 'পাওয়ার নাকি ইলেকট্রনিক্স ট্র্যাকে ক্যারিয়ার গড়বেন তা ৬ষ্ঠ সেমিস্টারের আগেই ঠিক করুন।',
        },
        {
          year: 4,
          warningEn: 'Ensure physical hardware validation for your capstone project; simulations alone are insufficient.',
          warningBn: 'ক্যাপস্টোন প্রজেক্টে সিমুলেশনের পাশাপাশি রিয়েল হার্ডওয়্যার আউটপুট নিশ্চিত করুন।',
        },
      ],
      sourceUrl: 'https://daffodilvarsity.edu.bd/department/eee',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'dept_nfe',
      code: 'NFE',
      name: 'Department of Nutrition & Food Engineering',
      nameBn: 'নিউট্রিশন অ্যান্ড ফুড ইঞ্জিনিয়ারিং বিভাগ',
      themeColor: '#10B981',
      subLevelIds: ['sub_nfe_labs'],
      labs: [
        {
          id: 'nfe_lab_analyt',
          name: 'Food Analytical Lab-1 (206, AB-1) & Lab-2 (505, AB-1)',
          room: 'Rooms 206 & 505',
          building: 'Academic Building 1 (AB-1)',
          focusEn: 'Chemical nutrient testing, moisture content, titration, and food adulteration assays.',
          focusBn: 'রাসায়নিক পুষ্টি বিশ্লেষণ, ভেজাল পরীক্ষা ও টাইট্রেশন।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/nfe',
        },
        {
          id: 'nfe_lab_proc',
          name: 'Food Processing Lab-1 (306, AB-1) & Lab-2 (506, Inspiration)',
          room: 'Room 306 (AB-1) / Room 506 (Inspiration)',
          building: 'AB-1 & Inspiration Building',
          focusEn: 'Pasteurization, canning, baking, beverage technology, and packaging design.',
          focusBn: 'পাস্তুরাইজেশন, ক্যানিং, বেকিং ও খাদ্য প্যাকেজিং প্রযুক্তি।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/nfe',
        },
        {
          id: 'nfe_lab_micro',
          name: 'Food Microbiology Lab (309, AB-1)',
          room: 'Room 309',
          building: 'Academic Building 1 (AB-1)',
          focusEn: 'Culturing foodborne pathogens, microbial shelf-life studies, and probiotic fermentation.',
          focusBn: 'মাইক্রোবায়োলজি কালচার, খাদ্য সংরক্ষণ ও ব্যাকটেরিয়া পরীক্ষা।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/nfe',
        },
        {
          id: 'nfe_lab_amar',
          name: 'Amar Food Lab & Green Garden Dining Training Hub',
          room: 'Near DIU Auditorium',
          building: 'DIU Auditorium Complex',
          focusEn: 'Live student-run organic food testing, culinary engineering, and hygiene audits.',
          focusBn: 'অর্গানিক ফুড টেস্টিং, হাইজিন অডিট ও ফুড প্রসেসিং ট্রেনিং।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/nfe',
        },
      ],
      seniorWarnings: [
        {
          year: 1,
          warningEn: 'Maintain pristine wet-lab hygiene; contamination ruins biological test results and invalidates logs.',
          warningBn: 'ল্যাবে সর্বোচ্চ স্বাস্থ্যবিধি ও পরিচ্ছন্নতা বজায় রাখুন।',
        },
        {
          year: 2,
          warningEn: 'Understand human anatomy & nutritional biochemistry; diet plans require rigorous metabolic science.',
          warningBn: 'ডায়েট প্ল্যানিংয়ের জন্য নিউট্রিশনাল বায়োকেমিস্ট্রির খুঁটিনাটি বুঝুন।',
        },
        {
          year: 3,
          warningEn: 'Study BSTI, ISO 22000, and HACCP standards thoroughly for multinational food QA roles.',
          warningBn: 'খাদ্য শিল্পের আন্তর্জাতিক স্ট্যান্ডার্ড যেমন HACCP ও ISO 22000 ভালোভাবে পড়ুন।',
        },
        {
          year: 4,
          warningEn: 'Participate in food innovation fairs and formulate an original prototype product before graduating.',
          warningBn: 'গ্র্যাজুয়েশনের আগে একটি নতুন খাদ্য পণ্যের ফর্মুলেশন তৈরি করুন।',
        },
      ],
      sourceUrl: 'https://daffodilvarsity.edu.bd/department/nfe',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'dept_law',
      code: 'LAW',
      name: 'Department of Law (LL.B. Hons.)',
      nameBn: 'আইন বিভাগ',
      themeColor: '#8B5CF6',
      subLevelIds: ['sub_law_labs'],
      labs: [
        {
          id: 'law_lab_moot',
          name: 'DIU Moot Court Room',
          room: 'Moot Court Complex',
          building: 'Academic Building',
          focusEn: 'Simulated courtroom trials, oral argument advocacy, and judicial procedure training.',
          focusBn: 'মক ট্রায়াল, মৌখিক যুক্তিতর্ক উপস্থাপন ও জুডিশিয়াল প্রসিডিউর।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/law',
        },
        {
          id: 'law_lab_archive',
          name: 'Legal Research & Case Law Archive Hub',
          room: 'Law Library Atrium',
          building: 'Academic Building',
          focusEn: 'Statutory interpretation, Supreme Court judgment analysis, and memorial drafting.',
          focusBn: 'আইনি নথিপত্র পর্যালোচনা, সুপ্রিম কোর্টের রায় বিশ্লেষণ ও মেমোরিয়াল ড্রাফটিং।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/law',
        },
      ],
      seniorWarnings: [
        {
          year: 1,
          warningEn: 'Do not memorize statutory sections blindly; understand principles and master OSCOLA legal citation early.',
          warningBn: 'আইনের ধারা মুখস্থ করার চেয়ে মূলনীতি ও কেস রেফারেন্স বোঝার চেষ্টা করুন।',
        },
        {
          year: 2,
          warningEn: 'Join Daffodil Moot Court Society (DMCS) to develop composure under judge cross-examination.',
          warningBn: 'ডিএমসিএস-এর সাথে যুক্ত হয়ে মুটকোর্ট ড্রাফটিং ও বক্তব্য দেওয়ার দক্ষতা বাড়ান।',
        },
        {
          year: 3,
          warningEn: 'Master procedural laws (CPC, CrPC, Evidence Act); substantive law is useless without procedure.',
          warningBn: 'সিপিসি, সিআরপিসি ও এভিডেন্স অ্যাক্টের কার্যপ্রণালী গভীরভাবে বুঝুন।',
        },
        {
          year: 4,
          warningEn: 'Attend court observation sessions and apprentice under senior advocates before the Bar Council exam.',
          warningBn: 'বার কাউন্সিল পরীক্ষার জন্য কোর্ট প্র্যাকটিস ও সিনিয়রদের সাথে চেম্বারিংয়ের অভিজ্ঞতা নিন।',
        },
      ],
      sourceUrl: 'https://daffodilvarsity.edu.bd/department/law',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'dept_pharm',
      code: 'PHARM',
      name: 'Department of Pharmacy (B.Pharm. Hons.)',
      nameBn: 'ফার্মেসি বিভাগ',
      themeColor: '#EC4899',
      subLevelIds: ['sub_pharm_labs'],
      labs: [
        {
          id: 'pharm_lab_chem',
          name: 'Inorganic & Organic Medicinal Chemistry Labs (703, 704)',
          room: 'Rooms 703 & 704',
          building: 'Inspiration Building (7th Floor)',
          focusEn: 'Chemical synthesis, purity testing, drug structure elucidation, and reagent safety.',
          focusBn: 'ড্রাগ সিন্থেসিস, কেমিক্যাল পিউরিটি টেস্টিং ও নিরাপদ রিএজেন্ট হ্যান্ডলিং।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/pharmacy',
        },
        {
          id: 'pharm_lab_micro',
          name: 'Pharmaceutical Microbiology & Pharmacognosy (602, 603)',
          room: 'Rooms 602 & 603',
          building: 'Inspiration Building (6th Floor)',
          focusEn: 'Antibiotic assays, sterility checks, and natural medicinal plant extraction.',
          focusBn: 'অ্যান্টিবায়োটিক অ্যাসে, স্টেরিলিটি পরীক্ষা ও ঔষধি উদ্ভিদের উপাদান নিষ্কাশন।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/pharmacy',
        },
        {
          id: 'pharm_lab_physio',
          name: 'Physiology, Pharmacology & Animal House (701, 702)',
          room: 'Rooms 701 & 702',
          building: 'Inspiration Building (7th Floor)',
          focusEn: 'In-vivo drug testing, organ system responses, and ethical bio-screening.',
          focusBn: 'ইন-ভিভো ড্রাগ টেস্টিং ও এথিক্যাল বায়ো-স্ক্রিনিং।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/pharmacy',
        },
        {
          id: 'pharm_lab_tech',
          name: 'Pharmaceutical Technology & Biopharmaceutics (605, 606, 706)',
          room: 'Rooms 605, 606 & 706',
          building: 'Inspiration Building (6th & 7th Floor)',
          focusEn: 'Tablet compression, dissolution rate profiling, HPLC/FTIR analysis, and dosage design.',
          focusBn: 'ট্যাবলেট পাঞ্চিং, ডিসোলিউশন টেস্ট, এইচপিএলসি অ্যানালাইসিস ও ওষুধ তৈরি।',
          sourceUrl: 'https://daffodilvarsity.edu.bd/department/pharmacy',
        },
      ],
      seniorWarnings: [
        {
          year: 1,
          warningEn: 'Never mix reagents without reviewing the Material Safety Data Sheet (MSDS); wear lab PPE always.',
          warningBn: 'সবসময় ল্যাব গাউন, গ্লাভস ও চশমা ব্যবহার করুন এবং রিএজেন্ট সাবধানে মেশান।',
        },
        {
          year: 2,
          warningEn: 'Memorize drug mechanisms of action (MOA) and organ pathways systematically rather than cramming.',
          warningBn: 'ফার্মাকোলজি মুখস্থ না করে ড্রাগের মেকানিজম অফ অ্যাকশন বুঝে পড়ুন।',
        },
        {
          year: 3,
          warningEn: 'Instrumental analysis (HPLC, UV-Vis, FTIR) is the gold standard for industrial pharmaceutical recruitment.',
          warningBn: 'ইন্ডাস্ট্রিয়াল কোয়ালিটি কন্ট্রোলের জন্য এইচপিএলসি ও ইউভি স্পেকট্রোস্কোপিতে দক্ষতা অর্জন করুন।',
        },
        {
          year: 4,
          warningEn: 'Prepare for the Pharmacy Council of Bangladesh (PCB) Grade-A registration exam with dedication.',
          warningBn: 'ফার্মেসি কাউন্সিলের এ-গ্রেড রেজিস্ট্রেশন পরীক্ষার প্রস্তুতি ফাইনাল ইয়ার থেকেই নিন।',
        },
      ],
      sourceUrl: 'https://daffodilvarsity.edu.bd/department/pharmacy',
      verificationStatus: 'verified_official',
    },
  ];

  for (const d of departments) {
    await Department.findByIdAndUpdate(d._id, d, { upsert: true });
  }

  // -------------------------------------------------------------
  // 3. Seed Expanded Clubs (Gate A Technical & Gate B Non-Technical)
  // -------------------------------------------------------------
  console.log('[Seed] Seeding Expanded Official DIU Clubs...');
  const clubs = [
    // Gate A Technical Clubs
    {
      _id: 'club_cpc',
      name: 'DIU Computer & Programming Club (CPC)',
      nameBn: 'ডিআইইউ কম্পিউটার অ্যান্ড প্রোগ্রামিং ক্লাব',
      gate: 'technical',
      category: 'Computing & Software',
      departmentCodes: ['CSE', 'SWE'],
      subWings: [
        { id: 'cpc_acm', name: 'ACM Task Force Wing', focus: 'ICPC, NCPC, and algorithmic contest training.' },
        { id: 'cpc_dev', name: 'Development Wing', focus: 'Web, mobile, full-stack, and open-source project building.' },
        { id: 'cpc_research', name: 'Research & Journal Wing', focus: 'AI, ML, and computer science conference research papers.' },
        { id: 'cpc_career', name: 'Job, Career & Industry Collaboration Wing', focus: 'Tech company placement, mock interviews, and resume reviews.' },
      ],
      introCards: [
        {
          headingEn: 'The Flagship Tech Club of DIU',
          headingBn: 'ডিআইইউর ফ্ল্যাগশিপ টেক ক্লাব',
          bodyEn: 'DIU CPC has trained thousands of software engineers and competitive programmers, organizing national hackathons and coding summits.',
          bodyBn: 'ডিআইইউ সিপিসি হাজারো সফটওয়্যার ইঞ্জিনিয়ার ও কম্পিটিটিভ প্রোগ্রামার তৈরিতে অগ্রণী ভূমিকা পালন করে আসছে।',
        },
      ],
      miniQuest: {
        promptEn: 'Which DIU CPC wing prepares students for ICPC and national competitive programming contests?',
        promptBn: 'ডিআইইউ সিপিসির কোন উইং শিক্ষার্থীদের আইসিপিসি ও জাতীয় প্রোগ্রামিং প্রতিযোগিতার জন্য প্রশিক্ষণ দেয়?',
        options: [
          { id: 'a', textEn: 'ACM Task Force Wing', textBn: 'এসিএম টাস্ক ফোর্স উইং' },
          { id: 'b', textEn: 'Cultural & Event Wing', textBn: 'কালচারাল উইং' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The ACM Task Force Wing is DIU CPC’s dedicated wing for algorithms and ICPC contests.',
        explanationBn: 'এসিএম টাস্ক ফোর্স উইং কম্পিটিটিভ প্রোগ্রামিং ও অ্যালগরিদমের জন্য ডেডিকেটেড।',
      },
      stickerIcon: 'code',
      sourceUrl: 'https://studentshub.daffodilvarsity.edu.bd/club',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'club_diusec',
      name: 'Software Engineering Club (DIUSEC)',
      nameBn: 'সফটওয়্যার ইঞ্জিনিয়ারিং ক্লাব',
      gate: 'technical',
      category: 'Software Engineering',
      departmentCodes: ['SWE'],
      subWings: [
        { id: 'diusec_dev', name: 'Full-Stack Software Wing', focus: 'Modern framework architecture & SaaS development.' },
        { id: 'diusec_sqa', name: 'SQA & Automation Wing', focus: 'Test automation, CI/CD, and quality assurance.' },
      ],
      introCards: [
        {
          headingEn: 'Crafting Production Software',
          headingBn: 'প্রোডাকশন-গ্রেড সফটওয়্যার তৈরি',
          bodyEn: 'DIUSEC connects software engineering students directly with industry tech leaders and organizes annual software exhibitions.',
          bodyBn: 'ডিআইইউএসইসি সফটওয়্যার ইঞ্জিনিয়ারিং শিক্ষার্থীদের ইন্ডাস্ট্রি লিডারদের সাথে সংযুক্ত করে।',
        },
      ],
      miniQuest: {
        promptEn: 'What is the core focus of DIUSEC?',
        promptBn: 'ডিআইইউএসইসি-এর মূল লক্ষ্য কী?',
        options: [
          { id: 'a', textEn: 'Production software architecture and agile engineering', textBn: 'প্রোডাকশন সফটওয়্যার আর্কিটেকচার ও ইঞ্জিনিয়ারিং' },
          { id: 'b', textEn: 'Classical acoustic music', textBn: 'ক্লাসিকাল মিউজিক' },
        ],
        correctOptionId: 'a',
        explanationEn: 'DIUSEC focuses on production software engineering, testing, and modern application development.',
        explanationBn: 'ডিআইইউএসইসি মূলত প্র্যাকটিক্যাল সফটওয়্যার ডেভেলপমেন্টে জোর দেয়।',
      },
      stickerIcon: 'cpu',
      sourceUrl: 'https://studentshub.daffodilvarsity.edu.bd/club',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'club_cyber',
      name: 'DIU Cyber Security Club',
      nameBn: 'ডিআইইউ সাইবার সিকিউরিটি ক্লাব',
      gate: 'technical',
      category: 'Cybersecurity',
      departmentCodes: ['CSE', 'SWE'],
      subWings: [
        { id: 'cyber_ctf', name: 'Capture The Flag (CTF) Wing', focus: 'Ethical hacking and international CTF tournaments.' },
        { id: 'cyber_def', name: 'Defensive Security Wing', focus: 'SOC analysis, network defense, and cryptography.' },
      ],
      introCards: [
        {
          headingEn: 'Defending Digital Frontiers',
          headingBn: 'সাইবার নিরাপত্তার অতন্দ্র প্রহরী',
          bodyEn: 'Hosts DIU CTF tournaments, bug bounty workshops, and cyber hygiene campaigns.',
          bodyBn: 'ডিআইইউ সিটিএফ টুর্নামেন্ট, বাগ বাউন্টি ওয়ার্কশপ ও সিকিউরিটি ট্রেনিং পরিচালনা করে।',
        },
      ],
      miniQuest: {
        promptEn: 'What type of competitive event tests offensive and defensive cyber security skills?',
        promptBn: 'সাইবার সিকিউরিটি দক্ষতা যাচাইয়ের জন্য আয়োজিত প্রতিযোগিতার নাম কী?',
        options: [
          { id: 'a', textEn: 'Capture The Flag (CTF)', textBn: 'ক্যাপচার দ্য ফ্ল্যাগ (সিটিএফ)' },
          { id: 'b', textEn: 'Case Competition', textBn: 'কেইস কম্পিটিশন' },
        ],
        correctOptionId: 'a',
        explanationEn: 'Capture The Flag (CTF) competitions test reverse engineering, web security, and cryptography skills.',
        explanationBn: 'সিটিএফ প্রতিযোগিতায় এথিক্যাল হ্যাকিং ও সিকিউরিটি চ্যালেঞ্জ সমাধান করতে হয়।',
      },
      stickerIcon: 'shield',
      sourceUrl: 'https://studentshub.daffodilvarsity.edu.bd/club',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'club_robotics',
      name: 'DIU Robotics Club (DIURC)',
      nameBn: 'ডিআইইউ রোবটিক্স ক্লাব',
      gate: 'technical',
      category: 'Hardware & Robotics',
      departmentCodes: ['EEE', 'CSE', 'SWE'],
      subWings: [
        { id: 'rc_line', name: 'Line Follower & Combat Robot Wing', focus: 'Microcontroller motor drivers and combat bots.' },
        { id: 'rc_rover', name: 'Space Rover Wing', focus: 'University Rover Challenge (URC) Mars rover design.' },
      ],
      introCards: [
        {
          headingEn: 'International Rover Achievers',
          headingBn: 'আন্তর্জাতিক রোভার অর্জন',
          bodyEn: 'DIU Robotics teams regularly represent Bangladesh at the University Rover Challenge (URC) in Utah, USA.',
          bodyBn: 'ডিআইইউ রোবটিক্স টিম ইউআরসি প্রতিযোগিতায় আমেরিকায় বাংলাদেশের প্রতিনিধিত্ব করেছে।',
        },
      ],
      miniQuest: {
        promptEn: 'Which international competition do DIU robotics teams build Mars rovers for?',
        promptBn: 'ডিআইইউ রোবটিক্স টিম কোন আন্তর্জাতিক মঙ্গল রোভার প্রতিযোগিতায় অংশ নেয়?',
        options: [
          { id: 'a', textEn: 'University Rover Challenge (URC)', textBn: 'ইউনিভার্সিটি রোভার চ্যালেঞ্জ (ইউআরসি)' },
          { id: 'b', textEn: 'FIFA World Cup', textBn: 'ফিফা বিশ্বকাপ' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The University Rover Challenge (URC) is the prestigious planetary rover competition in the USA.',
        explanationBn: 'ইউআরসি হচ্ছে আন্তর্জাতিক মহাকাশ রোভার প্রতিযোগিতা।',
      },
      stickerIcon: 'bot',
      sourceUrl: 'https://studentshub.daffodilvarsity.edu.bd/club',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'club_dmcs',
      name: 'Daffodil Moot Court Society (DMCS)',
      nameBn: 'ড্যাফোডিল মুট কোর্ট সোসাইটি',
      gate: 'technical',
      category: 'Law & Advocacy',
      departmentCodes: ['LAW'],
      subWings: [
        { id: 'dmcs_memorial', name: 'Memorial Research & Drafting Wing', focus: 'Statutory legal research & formal briefs.' },
        { id: 'dmcs_oral', name: 'Oral Advocacy Wing', focus: 'Moot court courtroom oral arguments and rebuttal.' },
      ],
      introCards: [
        {
          headingEn: 'The Premier Society for Future Advocates',
          headingBn: 'ভবিষ্যৎ আইনজীবীদের সেরা মঞ্চ',
          bodyEn: 'DMCS trains law students for prestigious national and international moot court competitions (Philip C. Jessup Moot, Henry Dunant Moot).',
          bodyBn: 'জেসাপ মুট ও হেনরি ডুনান্ট মুটে সফলতার জন্য ডিএমসিএস শিক্ষার্থীদের প্রস্তুত করে।',
        },
      ],
      miniQuest: {
        promptEn: 'What is a "memorial" in moot court competition terms?',
        promptBn: 'মুট কোর্ট প্রতিযোগিতায় "মেমোরিয়াল" বলতে কী বোঝায়?',
        options: [
          { id: 'a', textEn: 'The comprehensive written legal argument/pleading submitted to the court', textBn: 'আদালতে পেশ করা পূর্ণাঙ্গ লিখিত আইনি নথি' },
          { id: 'b', textEn: 'A commemorative souvenir medal', textBn: 'স্মারক পদক' },
        ],
        correctOptionId: 'a',
        explanationEn: 'A memorial is the formal written submission containing factual claims, legal reasoning, and prayers for relief.',
        explanationBn: 'মেমোরিয়াল হলো মুট কোর্টের পূর্ণাঙ্গ লিখিত আইনি যুক্তিনথি।',
      },
      stickerIcon: 'scale',
      sourceUrl: 'https://studentshub.daffodilvarsity.edu.bd/club',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'club_nfe',
      name: 'DIU NFE Club',
      nameBn: 'ডিআইইউ এনএফই ক্লাব',
      gate: 'technical',
      category: 'Food & Nutrition',
      departmentCodes: ['NFE'],
      subWings: [
        { id: 'nfe_innov', name: 'Product Innovation Wing', focus: 'Formulating healthy new food items.' },
        { id: 'nfe_camp', name: 'Community Nutrition Wing', focus: 'Free dietary counseling and public health camps.' },
      ],
      introCards: [
        {
          headingEn: 'Safe Food & Healthy Living',
          headingBn: 'নিরাপদ খাদ্য ও সুস্থ জীবন',
          bodyEn: 'Organizes campus World Food Day campaigns, food safety workshops, and nutrition assessment clinics.',
          bodyBn: 'বিশ্ব খাদ্য দিবস উদযাপন, ফুড সেফটি ক্যাম্পেইন ও পুষ্টি ক্লিনিক পরিচালনা করে।',
        },
      ],
      miniQuest: {
        promptEn: 'Which global initiative does DIU NFE Club highlight annually on October 16th?',
        promptBn: 'প্রতি বছর ১৬ অক্টোবর কোন বিশ্ব দিবস উদযাপন করে এনএফই ক্লাব?',
        options: [
          { id: 'a', textEn: 'World Food Day', textBn: 'বিশ্ব খাদ্য দিবস' },
          { id: 'b', textEn: 'World Software Day', textBn: 'বিশ্ব সফটওয়্যার দিবস' },
        ],
        correctOptionId: 'a',
        explanationEn: 'World Food Day is celebrated globally on October 16th by the UN Food and Agriculture Organization (FAO).',
        explanationBn: '১৬ অক্টোবর বিশ্ব খাদ্য দিবস হিসেবে পালিত হয়।',
      },
      stickerIcon: 'apple',
      sourceUrl: 'https://studentshub.daffodilvarsity.edu.bd/club',
      verificationStatus: 'verified_official',
    },

    // Gate B Non-Technical Clubs
    {
      _id: 'club_diubec',
      name: 'DIU Business & Education Club (DIUBEC)',
      nameBn: 'ডিআইইউ বিজনেস অ্যান্ড এডুকেশন ক্লাব',
      gate: 'non_technical',
      category: 'Business & Leadership',
      departmentCodes: ['BBA', 'SWE', 'CSE'],
      subWings: [
        { id: 'diubec_case', name: 'Business Case Solving Wing', focus: 'Hult Prize and national business case analysis.' },
        { id: 'diubec_lead', name: 'Corporate Networking Wing', focus: 'CEO talks, career guidance, and business summits.' },
      ],
      introCards: [
        {
          headingEn: 'Empowering Corporate Leaders',
          headingBn: 'ভবিষ্যতের কর্পোরেট নেতৃত্ব তৈরি',
          bodyEn: 'Hosts national business summits, case competitions, and youth empowerment seminars.',
          bodyBn: 'জাতীয় বিজনেস সামিট ও কেইস কম্পিটিশন আয়োজন করে।',
        },
      ],
      miniQuest: {
        promptEn: 'What is a core benefit of participating in business case competitions?',
        promptBn: 'বিজনেস কেইস কম্পিটিশনে অংশ নেওয়ার মূল সুবিধা কী?',
        options: [
          { id: 'a', textEn: 'Developing real-world strategic decision making and presentation skills', textBn: 'বাস্তব ব্যবসায়িক সিদ্ধান্ত ও প্রেজেন্টেশন দক্ষতা বৃদ্ধি' },
          { id: 'b', textEn: 'Getting free merchandise only', textBn: 'শুধুমাত্র টি-শার্ট পাওয়া' },
        ],
        correctOptionId: 'a',
        explanationEn: 'Case competitions challenge students to solve real-world industry dilemmas with financial and marketing models.',
        explanationBn: 'কেইস সলভিং বাস্তব ব্যবসায়িক সমস্যার কার্যকর সমাধান শেখায়।',
      },
      stickerIcon: 'briefcase',
      sourceUrl: 'https://studentshub.daffodilvarsity.edu.bd/club',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'club_debating',
      name: 'DIU Debating Club',
      nameBn: 'ডিআইইউ ডিবেটিং ক্লাব',
      gate: 'non_technical',
      category: 'Debate & Oratory',
      departmentCodes: ['LAW', 'BBA', 'CSE', 'SWE', 'EEE', 'NFE', 'PHARM'],
      subWings: [
        { id: 'deb_parl', name: 'Parliamentary Debate Wing', focus: 'Bangla & English Asian/British Parliamentary debate formats.' },
        { id: 'deb_adj', name: 'Adjudication Wing', focus: 'Debate tournament judging and logic critique.' },
      ],
      introCards: [
        {
          headingEn: 'The Power of Reason and Logic',
          headingBn: 'যুক্তি ও তথ্যের শক্তিতে বলীয়ান',
          bodyEn: 'Regular champion at national television debates, university circuits, and inter-department debate fests.',
          bodyBn: 'জাতীয় টেলিভিশন বিতর্ক ও বিশ্ববিদ্যালয় সার্কিটে নিয়মিত চ্যাম্পিয়ন হওয়ার গৌরব অর্জনকারী ক্লাব।',
        },
      ],
      miniQuest: {
        promptEn: 'Which debate format features Government and Opposition benches with 7-minute speeches?',
        promptBn: 'কোন বিতর্ক ফরম্যাটে সরকারি ও বিরোধী দল অংশ নেয় এবং ৭ মিনিট বক্তব্য দেয়?',
        options: [
          { id: 'a', textEn: 'Parliamentary Debate', textBn: 'সংসদীয় বিতর্ক' },
          { id: 'b', textEn: 'Spelling Bee', textBn: 'স্পেলিং বি' },
        ],
        correctOptionId: 'a',
        explanationEn: 'Parliamentary debate simulates legislative deliberation with Prime Minister, Leader of Opposition, and whips.',
        explanationBn: 'সংসদীয় বিতর্কে সরকার ও বিরোধী দলের ভূমিকায় নীতিগত বিতর্ক হয়।',
      },
      stickerIcon: 'mic',
      sourceUrl: 'https://studentshub.daffodilvarsity.edu.bd/club',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'club_cultural',
      name: 'DIU Cultural Club (DIUCC)',
      nameBn: 'ডিআইইউ কালচারাল ক্লাব',
      gate: 'non_technical',
      category: 'Art, Music & Culture',
      departmentCodes: ['SWE', 'CSE', 'BBA', 'EEE', 'NFE', 'LAW', 'PHARM'],
      subWings: [
        { id: 'diucc_music', name: 'Music & Instrumental Wing', focus: 'Campus concerts and classical/contemporary performances.' },
        { id: 'diucc_drama', name: 'Drama & Stage Craft Wing', focus: 'Theatrical productions, street plays, and recitation.' },
      ],
      introCards: [
        {
          headingEn: 'The Soul of Campus Festivals',
          headingBn: 'ক্যাম্পাস উৎসবের প্রাণবিন্দু',
          bodyEn: 'Brings Daffodil Smart City alive on Pahela Baishakh, Fresher Welcomes, Convocation, and national celebrations.',
          bodyBn: 'পহেলা বৈশাখ, নবীনবরণ ও কনভোকেশন উৎসবে মনোমুগ্ধকর সাংস্কৃতিক পরিবেশনা উপস্থাপন করে।',
        },
      ],
      miniQuest: {
        promptEn: 'Which festive Bengali celebration does DIU Cultural Club host with grand colorful processions?',
        promptBn: 'কোন উৎসবে ডিআইইউ কালচারাল ক্লাব বর্ণাঢ্য আনন্দ শোভাযাত্রা আয়োজন করে?',
        options: [
          { id: 'a', textEn: 'Pahela Baishakh (Bangla New Year)', textBn: 'পহেলা বৈশাখ' },
          { id: 'b', textEn: 'Midterm Examination Week', textBn: 'মিডটার্ম পরীক্ষার সপ্তাহ' },
        ],
        correctOptionId: 'a',
        explanationEn: 'Pahela Baishakh is celebrated with a colorful rally, traditional music, and folk festivities across campus.',
        explanationBn: 'পহেলা বৈশাখে ক্যাম্পাসে মঙ্গল শোভাযাত্রা ও সাংস্কৃতিক অনুষ্ঠান হয়।',
      },
      stickerIcon: 'sparkles',
      sourceUrl: 'https://studentshub.daffodilvarsity.edu.bd/club',
      verificationStatus: 'verified_official',
    },
  ];

  for (const c of clubs) {
    await Club.findByIdAndUpdate(c._id, c, { upsert: true });
  }

  // -------------------------------------------------------------
  // 4. Seed WorldLevels (Levels 0–7 & Deep Sub-Levels)
  // -------------------------------------------------------------
  console.log('[Seed] Seeding Complete Levels 0–7 & Deep Sub-Levels...');
  const worldLevels = [
    // Level 0: Start Gate
    {
      _id: 'lvl_00_start_gate',
      slug: 'start-gate',
      order: 0,
      titleEn: 'Level 0: Start Gate (Dual-Entry Onboarding)',
      titleBn: 'লেভেল ০: প্রবেশদ্বার (দ্বিমুখী অনবোর্ডিং)',
      nodeType: 'branching_hub',
      applicableModes: ['applicant', 'running_student'],
      prerequisiteIds: [],
      overviewCards: [
        {
          cardId: 'card_start_01',
          headingEn: 'Welcome to DIU QUEST 3.0',
          headingBn: 'ডিআইইউ কোয়েস্ট ৩.০-এ স্বাগতম',
          bodyEn: 'Step into the 3D Interactive Campus Crossroads of Daffodil International University (Daffodil Smart City, Birulia).',
          bodyBn: 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটির ৩ডি ইন্টারঅ্যাক্টিভ ক্যাম্পাস ক্রসরোডসে স্বাগতম।',
          seniorTipEn: 'Pick Mode A if prospective applicant; Mode B if already a running student with student ID.',
          seniorTipBn: 'নতুন হলে মোড এ বেছে নিন; রানিং স্টুডেন্ট হলে মোড বি বেছে নিয়ে সরাসরি বিভাগীয় হাবে যান।',
          bookmarkable: true,
        },
        {
          cardId: 'card_start_02',
          headingEn: 'Dual-Entry System Overview',
          headingBn: 'দ্বিমুখী প্রবেশ পদ্ধতি',
          bodyEn: 'Mode A journeys through Admission & Registration; Mode B drops directly into Level 3 Department Hub with Levels 1–2 bypassed.',
          bodyBn: 'মোড এ-তে ভর্তি ও পেমেন্ট ধাপ সম্পন্ন করতে হয়, আর মোড বি-তে সরাসরি ৩য় লেভেলে প্রবেশ করা যায়।',
          bookmarkable: true,
        },
      ],
      challengeType: 'matchmaker',
      timerSeconds: null,
      questions: [
        {
          id: 'q_start_01',
          promptEn: 'Which mode best matches your current status at Daffodil International University?',
          promptBn: 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটিতে আপনার বর্তমান অবস্থা কোনটি?',
          options: [
            { id: 'a', textEn: 'Mode A: New Prospective Applicant (Start from Admission)', textBn: 'মোড এ: নতুন আবেদনকারী (ভর্তি প্রক্রিয়া থেকে শুরু)' },
            { id: 'b', textEn: 'Mode B: Running DIU Student (Skip Admission to Department Hub)', textBn: 'মোড বি: রানিং শিক্ষার্থী (সরাসরি ডিপার্টমেন্ট হাবে)' },
          ],
          correctOptionId: 'a',
          explanationEn: 'Both modes are fully supported. Running students bypass Levels 1–2 and retain access in the Backpack.',
          explanationBn: 'দুটো অপশনই অনুমোদিত। রানিং শিক্ষার্থীরা ব্যাকপ্যাকে যেকোনো সময় তথ্য পাবেন।',
        },
      ],
      rewardXp: 100,
      stickerId: 'stk_start_compass',
      idUpgradeStage: 'applicant_pass',
      position3D: [-10.5, 0.25, 4.5],
      sourceUrl: 'https://daffodilvarsity.edu.bd',
      verificationStatus: 'verified_official',
    },

    // Level 1: Admission Gate
    {
      _id: 'lvl_01_admission',
      slug: 'admission-gate',
      order: 1,
      titleEn: 'Level 1: Admission Gate',
      titleBn: 'লেভেল ১: ভর্তি প্রবেশদ্বার',
      nodeType: 'sequential',
      applicableModes: ['applicant'],
      prerequisiteIds: ['lvl_00_start_gate'],
      overviewCards: [
        {
          cardId: 'card_adm_01',
          headingEn: 'Eligibility & Requirements',
          headingBn: 'যোগ্যতা ও প্রয়োজনীয় তথ্যাবলি',
          bodyEn: 'Undergraduate admissions require minimum GPA in SSC and HSC examinations as recognized by UGC Bangladesh.',
          bodyBn: 'ইউজিসি নীতিমালা অনুযায়ী এসএসসি ও এইচএসসি পরীক্ষার নূন্যতম জিপিএ প্রয়োজন।',
          seniorTipEn: 'Keep scanned copies of SSC & HSC marksheets and 4 passport size photos ready.',
          seniorTipBn: 'এসএসসি ও এইচএসসির মূল মার্কশিটের কপি ও ছবি প্রস্তুত রাখুন।',
          bookmarkable: true,
        },
        {
          cardId: 'card_adm_02',
          headingEn: 'Admission Office Location',
          headingBn: 'ভর্তি অফিসের অবস্থান',
          bodyEn: 'Located at Ground Floor, Administrative Building, Daffodil Smart City with full guidance counters.',
          bodyBn: 'ড্যাফোডিল স্মার্ট সিটির প্রশাসনিক ভবনের নিচতলায় ভর্তি অফিস অবস্থিত।',
          bookmarkable: true,
        },
      ],
      challengeType: 'doc_pack',
      timerSeconds: null,
      questions: [
        {
          id: 'q_adm_01',
          promptEn: 'Which documents are mandatory for undergraduate admission verification at DIU?',
          promptBn: 'ডিআইইউতে স্নাতক ভর্তির জন্য কোন কাগজপত্র প্রদর্শন আবশ্যক?',
          options: [
            { id: 'a', textEn: 'SSC & HSC marksheets, certificates, and passport photos', textBn: 'এসএসসি ও এইচএসসি মার্কশিট, সনদপত্র ও ছবি' },
            { id: 'b', textEn: 'Primary school report card only', textBn: 'শুধু প্রাথমিক বিদ্যালয়ের রিপোর্ট কার্ড' },
          ],
          correctOptionId: 'a',
          explanationEn: 'Official academic marksheets, passing certificates, and photographs are required by the Registrar.',
          explanationBn: 'রেজিস্ট্রার অফিসের নিয়মানুযায়ী বোর্ড মার্কশিট ও সনদ যাচাই বাধ্যতামূলক।',
        },
      ],
      rewardXp: 120,
      stickerId: 'stk_admitted_seal',
      idUpgradeStage: 'admitted',
      position3D: [-7.5, 0.45, 1.8],
      sourceUrl: 'https://admission.daffodilvarsity.edu.bd',
      verificationStatus: 'verified_official',
    },

    // Level 2: Payment & Registration Plaza
    {
      _id: 'lvl_02_payment_reg',
      slug: 'payment-registration-plaza',
      order: 2,
      titleEn: 'Level 2: Payment & Registration Plaza',
      titleBn: 'লেভেল ২: পেমেন্ট ও রেজিস্ট্রেশন প্লাজা',
      nodeType: 'sequential',
      applicableModes: ['applicant'],
      prerequisiteIds: ['lvl_01_admission'],
      overviewCards: [
        {
          cardId: 'card_pay_01',
          headingEn: 'Tuition Payment Channels',
          headingBn: 'টিউশন ফি পরিশোধের মাধ্যম',
          bodyEn: 'Pay semester fees securely via bKash, Nagad, Rocket, card payment, or designated university partner banks.',
          bodyBn: 'বিকাশ, নগদ, রকেট অথবা ব্যাংকের মাধ্যমে নিরাপদে সেমিস্টার ফি দেওয়া যায়।',
          seniorTipEn: 'Always save transaction SMS and check your Student Portal balance ledger within 2 hours.',
          seniorTipBn: 'পেমেন্টের পর ট্রানজ্যাকশন আইডি ও স্টুডেন্ট পোর্টালের লেজার চেক করুন।',
          bookmarkable: true,
        },
        {
          cardId: 'card_pay_02',
          headingEn: 'Course Advising & BLC Enrollment',
          headingBn: 'কোর্স অ্যাডভাইজিং ও বিএলসি এনরোলমেন্ট',
          bodyEn: 'After clearing admission payment, your department advisor approves your course routine on the Student Portal and BLC.',
          bodyBn: 'পেমেন্ট সম্পন্ন হলে বিভাগীয় অ্যাডভাইজর স্টুডেন্ট পোর্টাল ও বিএলসিতে রুটিন এনরোল করেন।',
          bookmarkable: true,
        },
      ],
      challengeType: 'sequence',
      timerSeconds: null,
      questions: [
        {
          id: 'q_pay_01',
          promptEn: 'What is the correct sequence for starting classes as a registered DIU fresher?',
          promptBn: 'নতুন শিক্ষার্থী হিসেবে ক্লাস শুরুর সঠিক ধারাবাহিকতা কোনটি?',
          options: [
            { id: 'a', textEn: 'Clear Admission Payment → Advisor Approves Portal Routine → Enroll in BLC Modules', textBn: 'ফি পরিশোধ → অ্যাডভাইজর কর্তৃক পোর্টাল রুটিন অনুমোদন → বিএলসি মডিউলে যুক্ত হওয়া' },
            { id: 'b', textEn: 'Attend exams before course registration', textBn: 'রেজিস্ট্রেশনের আগেই ফাইনাল পরীক্ষা দেওয়া' },
          ],
          correctOptionId: 'a',
          explanationEn: 'Clearing fees unlocks course advising on studentportal.diu.edu.bd, which populates your BLC classrooms.',
          explanationBn: 'ফি ক্লিয়ারেন্স পেলে পোর্টালে কোর্স রুটিন পাওয়া যায় যা বিএলসিতে সিঙ্ক হয়।',
        },
      ],
      rewardXp: 140,
      stickerId: 'stk_active_student_seal',
      idUpgradeStage: 'active_student',
      position3D: [-4.2, 0.65, -1.0],
      sourceUrl: 'https://studentportal.diu.edu.bd',
      verificationStatus: 'verified_official',
    },

    // Level 3: Department Hub
    {
      _id: 'lvl_03_department_hub',
      slug: 'department-hub',
      order: 3,
      titleEn: 'Level 3: Department Hub (7 Starter Departments)',
      titleBn: 'লেভেল ৩: ডিপার্টমেন্ট হাব (৭টি মূল বিভাগ)',
      nodeType: 'branching_hub',
      applicableModes: ['applicant', 'running_student'],
      prerequisiteIds: ['lvl_02_payment_reg'],
      overviewCards: [
        {
          cardId: 'card_dept_01',
          headingEn: 'Explore 7 DIU Departments',
          headingBn: 'ডিআইইউর ৭টি বিভাগ পরিচিতি',
          bodyEn: 'Choose your specialization: Software Engineering, CSE, BBA, EEE, Nutrition & Food Engineering, Law, or Pharmacy.',
          bodyBn: 'আপনার বিভাগ নির্বাচন করুন: সফটওয়্যার, সিএসই, বিবিএ, ট্রিপল-ই, এনএফই, আইন অথবা ফার্মেসি।',
          seniorTipEn: 'Each department unlocks a custom 3D character hoodie trim, verified labs, and domain mini-challenges.',
          seniorTipBn: 'বিভাগ নির্বাচন করলে ৩ডি ক্যারেক্টারের হুডি ও আইডি কার্ডের থিম আপডেট হবে।',
          bookmarkable: true,
        },
      ],
      challengeType: 'quiz',
      timerSeconds: null,
      questions: [
        {
          id: 'q_dept_01',
          promptEn: 'Which building at Daffodil Smart City hosts the specialized Software Engineering Labs (Data Science, SQA, Cyber Security)?',
          promptBn: 'ড্যাফোডিল স্মার্ট সিটির কোন ভবনে সফটওয়্যার ইঞ্জিনিয়ারিং বিভাগের ল্যাবগুলো অবস্থিত?',
          options: [
            { id: 'a', textEn: 'Academic Building 4 (AB4)', textBn: 'একাডেমিক ভবন ৪ (এবি-৪)' },
            { id: 'b', textEn: 'Central Bus Stand', textBn: 'বাস টার্মিনাল' },
          ],
          correctOptionId: 'a',
          explanationEn: 'Academic Building 4 (AB4) houses the SWE Data Science, SQA, Robotics, and Programming Labs.',
          explanationBn: 'একাডেমিক ভবন ৪ (এবি-৪)-এ সফটওয়্যার ইঞ্জিনিয়ারিংয়ের ল্যাবসমূহ অবস্থিত।',
        },
      ],
      rewardXp: 160,
      stickerId: 'stk_dept_specialist',
      idUpgradeStage: 'department_specialist',
      position3D: [-0.5, 0.85, 0.5],
      sourceUrl: 'https://daffodilvarsity.edu.bd/department/swe',
      verificationStatus: 'verified_official',
    },

    // Level 4: Open Campus Hub
    {
      _id: 'lvl_04_open_campus',
      slug: 'open-campus-hub',
      order: 4,
      titleEn: 'Level 4: Open Campus Hub (7 Free-Choice Zones)',
      titleBn: 'লেভেল ৪: উন্মুক্ত ক্যাম্পাস হাব (৭টি মুক্ত জোন)',
      nodeType: 'branching_hub',
      applicableModes: ['applicant', 'running_student'],
      prerequisiteIds: ['lvl_03_department_hub'],
      overviewCards: [
        {
          cardId: 'card_campus_01',
          headingEn: 'Live Campus Experience',
          headingBn: 'ক্যাম্পাস জীবনের অভিজ্ঞতা',
          bodyEn: 'Free exploration of Official Labs, Expanded Clubs Hub, Residential Halls (YKSG/RASG), Zoo, Food Court, Central Mosque, and Sports.',
          bodyBn: 'ল্যাব, ক্লাব, আবাসিক হল (ইউনুস খান ও রওশন আরা), চিড়িয়াখানা, ফুড কোর্ট ও কেন্দ্রীয় মসজিদ ঘুরে দেখুন।',
          seniorTipEn: 'Visit all 7 sub-zones in any order to collect unique ID stickers and XP boosts.',
          seniorTipBn: 'যেকোনো ক্রমানুসারে ৭টি জোন ঘুরে স্টিকার ও এক্সপি সংগ্রহ করুন।',
          bookmarkable: true,
        },
      ],
      challengeType: 'quiz',
      timerSeconds: null,
      questions: [
        {
          id: 'q_campus_01',
          promptEn: 'What is the name of the premier male student residential complex at Daffodil Smart City?',
          promptBn: 'ড্যাফোডিল স্মার্ট সিটিতে ছাত্রদের মূল আবাসিক হলের নাম কী?',
          options: [
            { id: 'a', textEn: 'Younus Khan Scholars\' Garden (YKSG-1, 2, 3)', textBn: 'ইউনুস খান স্কলার্স গার্ডেন (ওয়াইকেএসজি)' },
            { id: 'b', textEn: 'City Hotel Dhaka', textBn: 'সিটি হোটেল ঢাকা' },
          ],
          correctOptionId: 'a',
          explanationEn: 'Younus Khan Scholars\' Garden (YKSG 1, 2, 3) provides verified modern hostel facilities for male students.',
          explanationBn: 'ইউনুস খান স্কলার্স গার্ডেনে আধুনিক হোস্টেল সুবিধা রয়েছে।',
        },
      ],
      rewardXp: 180,
      stickerId: 'stk_campus_navigator',
      position3D: [3.5, 1.05, 1.5],
      sourceUrl: 'https://daffodilvarsity.edu.bd',
      verificationStatus: 'verified_official',
    },

    // Level 4 Sub-Levels (All 7 Campus Life Satellites)
    {
      _id: 'sub_4_1_labs',
      parentLevelId: 'lvl_04_open_campus',
      slug: 'sub-labs-cluster',
      order: 4,
      titleEn: 'Official Labs Cluster',
      titleBn: 'অফিসিয়াল ল্যাব ক্লাস্টার',
      nodeType: 'sub_level',
      applicableModes: ['applicant', 'running_student'],
      prerequisiteIds: ['lvl_04_open_campus'],
      overviewCards: [
        {
          cardId: 'card_sub_labs_01',
          headingEn: 'Verified Departmental Laboratories',
          headingBn: 'অনুমোদিত ডিপার্টমেন্ট ল্যাবরেটরি',
          bodyEn: 'DIU features state-of-the-art facilities across all 7 departments: SWE Data Science & SQA Labs, CSE AI & IoT Labs, EEE Circuit & Power Labs, Law Moot Court, and Pharmacy Animal House & Formulation Labs.',
          bodyBn: 'ডিআইইউতে সফটওয়্যার, সিএসই, ট্রিপল-ই, আইন ও ফার্মেসি বিভাগের জন্য অত্যাধুনিক ল্যাবরেটরি সুবিধা রয়েছে।',
          seniorTipEn: 'Always wear lab coats and adhere strictly to lab equipment safety guidelines.',
          seniorTipBn: 'ল্যাবে সব সময় নিয়ম মেনে নিরাপত্তা সামগ্রী ব্যবহার করুন।',
          bookmarkable: true,
        },
      ],
      challengeType: 'quiz',
      timerSeconds: null,
      questions: [
        {
          id: 'q_sub_labs_01',
          promptEn: 'Which facility is specifically designed for simulated courtroom advocacy in the Department of Law?',
          promptBn: 'আইন বিভাগের কোর্টরুম সিমুলেশন ও শুনানির জন্য কোন বিশেষ ল্যাব রয়েছে?',
          options: [
            { id: 'a', textEn: 'DIU Moot Court Room', textBn: 'ডিআইইউ মুট কোর্ট রুম' },
            { id: 'b', textEn: 'Cafeteria Stage', textBn: 'ক্যাফেটেরিয়া স্টেজ' },
          ],
          correctOptionId: 'a',
          explanationEn: 'The DIU Moot Court Room provides realistic courtroom trial simulation, memorial drafting, and oral advocacy practice.',
          explanationBn: 'ডিআইইউ মুট কোর্ট রুমে ব্যবহারিক ট্রায়াল সিমুলেশন ও আর্গুমেন্ট অনুশীলন করানো হয়।',
        },
      ],
      rewardXp: 100,
      stickerId: 'stk_lab_explorer',
      position3D: [-1.8, 0.8, -5.2],
      sourceUrl: 'https://daffodilvarsity.edu.bd/lab-facilities',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'sub_4_2_clubs',
      parentLevelId: 'lvl_04_open_campus',
      slug: 'sub-clubs-hub',
      order: 4,
      titleEn: 'Clubs & CPC 4-Wings',
      titleBn: 'ক্লাব ও ডিআইইউ সিপিসি ৪ উইং',
      nodeType: 'sub_level',
      applicableModes: ['applicant', 'running_student'],
      prerequisiteIds: ['lvl_04_open_campus'],
      overviewCards: [
        {
          cardId: 'card_sub_clubs_01',
          headingEn: 'DIU Computer & Programming Club (CPC)',
          headingBn: 'ডিআইইউ কম্পিউটার অ্যান্ড প্রোগ্রামিং ক্লাব',
          bodyEn: 'DIU CPC operates with 4 official wings: ACM Task Force (Competitive Programming), Development Wing (Software & Web), Research & Journal Wing, and Job & Career Collaboration Wing.',
          bodyBn: 'ডিআইইউ সিপিসি ৪টি মূল উইং নিয়ে কাজ করে: এসিএম টাস্ক ফোর্স, ডেভেলপমেন্ট উইং, রিসার্চ অ্যান্ড জার্নাল এবং ক্যারিয়ার উইং।',
          seniorTipEn: 'Join the ACM Task Force or Development Wing in your 1st semester to build project-ready skills.',
          seniorTipBn: 'প্রথম সেমিস্টারেই উপযুক্ত উইংয়ে যুক্ত হয়ে দক্ষতা বৃদ্ধি করুন।',
          bookmarkable: true,
        },
      ],
      challengeType: 'quiz',
      timerSeconds: null,
      questions: [
        {
          id: 'q_sub_clubs_01',
          promptEn: 'Which DIU CPC wing is dedicated to competitive programming and national/international ICPC contests?',
          promptBn: 'ডিআইইউ সিপিসির কোন উইংটি কম্পিটিটিভ প্রোগ্রামিং ও আইসিপিসির জন্য নির্ধারিত?',
          options: [
            { id: 'a', textEn: 'ACM Task Force', textBn: 'এসিএম টাস্ক ফোর্স' },
            { id: 'b', textEn: 'Campus Photography Club', textBn: 'ফটোগ্রাফি ক্লাব' },
          ],
          correctOptionId: 'a',
          explanationEn: 'The ACM Task Force trains students in data structures, algorithms, and national ICPC programming contests.',
          explanationBn: 'এসিএম টাস্ক ফোর্স প্রোগ্রামিং প্রতিযোগিতা ও অ্যালগরিদমের নিবিড় প্রশিক্ষণ প্রদান করে।',
        },
      ],
      rewardXp: 100,
      stickerId: 'stk_club_pioneer',
      position3D: [5.5, 1.0, -4.8],
      sourceUrl: 'https://studentshub.daffodilvarsity.edu.bd/club',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'sub_4_3_halls',
      parentLevelId: 'lvl_04_open_campus',
      slug: 'sub-halls-hub',
      order: 4,
      titleEn: 'YKSG / RASG Halls',
      titleBn: 'ইউনুস খান ও রওশন আরা আবাসিক হল',
      nodeType: 'sub_level',
      applicableModes: ['applicant', 'running_student'],
      prerequisiteIds: ['lvl_04_open_campus'],
      overviewCards: [
        {
          cardId: 'card_sub_halls_01',
          headingEn: 'Residential Scholars\' Gardens',
          headingBn: 'আবাসিক স্কলার্স গার্ডেন',
          bodyEn: 'Male students reside in Younus Khan Scholars\' Garden (YKSG-1, 2, 3) and female students in Rowshan Ara Scholars\' Garden (RASG-1, 2). All seat allocations are applied through hall.daffodilvarsity.edu.bd.',
          bodyBn: 'ছাত্রদের জন্য ওয়াইকেএসজি এবং ছাত্রীদের জন্য আরএএসজি হল রয়েছে। আসন বরাদ্দ hall.daffodilvarsity.edu.bd মাধ্যমে হয়।',
          seniorTipEn: 'DIU maintains a strict zero-tolerance anti-ragging policy and secure biometric entry gates.',
          seniorTipBn: 'ডিআইইউতে র‍্যাগিংয়ের বিরুদ্ধে কঠোর জিরো টলারেন্স নীতি বলবৎ রয়েছে।',
          bookmarkable: true,
        },
      ],
      challengeType: 'quiz',
      timerSeconds: null,
      questions: [
        {
          id: 'q_sub_halls_01',
          promptEn: 'Through which official portal do students apply for DIU hall accommodation and seat renewal?',
          promptBn: 'ডিআইইউ আবাসিক হলের সিট বরাদ্দ ও নবায়নের অফিসিয়াল পোর্টাল কোনটি?',
          options: [
            { id: 'a', textEn: 'hall.daffodilvarsity.edu.bd', textBn: 'hall.daffodilvarsity.edu.bd' },
            { id: 'b', textEn: 'socialmedia.com', textBn: 'সোশ্যাল মিডিয়া' },
          ],
          correctOptionId: 'a',
          explanationEn: 'Seat applications, dining plans, and clearances are managed officially via hall.daffodilvarsity.edu.bd.',
          explanationBn: 'হলের সকল সিট বরাদ্দ ও ডায়নিং সেবা hall.daffodilvarsity.edu.bd মাধ্যমে পরিচালিত হয়।',
        },
      ],
      rewardXp: 100,
      stickerId: 'stk_hall_resident',
      position3D: [8.5, 1.1, 5.0],
      sourceUrl: 'https://hall.daffodilvarsity.edu.bd',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'sub_4_4_green_zone',
      parentLevelId: 'lvl_04_open_campus',
      slug: 'sub-zoo-green',
      order: 4,
      titleEn: 'Zoo & Bonomaya Green Zone',
      titleBn: 'চিড়িয়াখানা ও বনমায়া গ্রিন জোন',
      nodeType: 'sub_level',
      applicableModes: ['applicant', 'running_student'],
      prerequisiteIds: ['lvl_04_open_campus'],
      overviewCards: [
        {
          cardId: 'card_sub_zoo_01',
          headingEn: 'Green Campus & Nature Sanctuary',
          headingBn: 'সবুজ ক্যাম্পাস ও প্রাকৃতিক পরিবেশ',
          bodyEn: 'Daffodil Smart City boasts an eco-friendly campus with Bonomaya hangout lounges, mini zoo biodiversity, rainwater harvesting, and waste segregation bins.',
          bodyBn: 'ড্যাফোডিল স্মার্ট সিটিতে বনমায়া সোশ্যাল জোন, মিনি চিড়িয়াখানা এবং পরিবেশবান্ধব গ্রিন ক্যাম্পাস সুবিধা রয়েছে।',
          seniorTipEn: 'Keep the green campus clean by using color-coded recycling and waste bins.',
          seniorTipBn: 'ক্যাম্পাসের পরিচ্ছন্নতা রক্ষায় নির্ধারিত বিনে বর্জ্য ফেলুন।',
          bookmarkable: true,
        },
      ],
      challengeType: 'quiz',
      timerSeconds: null,
      questions: [
        {
          id: 'q_sub_zoo_01',
          promptEn: 'What is the iconic green outdoor social and study hangout zone at Daffodil Smart City called?',
          promptBn: 'ড্যাফোডিল স্মার্ট সিটির জনপ্রিয় উন্মুক্ত প্রাকৃতিক আড্ডাস্থলটির নাম কী?',
          options: [
            { id: 'a', textEn: 'Bonomaya & Bonomaya-2', textBn: 'বনমায়া ও বনমায়া-২' },
            { id: 'b', textEn: 'Concrete Parking Lot', textBn: 'কংক্রিট পার্কিং লট' },
          ],
          correctOptionId: 'a',
          explanationEn: 'Bonomaya is the iconic shaded green nature zone where students collaborate and relax between classes.',
          explanationBn: 'বনমায়া শিক্ষার্থীদের আড্ডা ও আলোচনার জনপ্রিয় প্রাকৃতিক স্থান।',
        },
      ],
      rewardXp: 100,
      stickerId: 'stk_green_guardian',
      position3D: [-5.8, 0.7, 6.2],
      sourceUrl: 'https://daffodilvarsity.edu.bd/green-campus',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'sub_4_5_food_court',
      parentLevelId: 'lvl_04_open_campus',
      slug: 'sub-food-court',
      order: 4,
      titleEn: 'Food Court & Green Garden',
      titleBn: 'ফুড কোর্ট ও গ্রিন গার্ডেন',
      nodeType: 'sub_level',
      applicableModes: ['applicant', 'running_student'],
      prerequisiteIds: ['lvl_04_open_campus'],
      overviewCards: [
        {
          cardId: 'card_sub_food_01',
          headingEn: 'Dining, Startups & Cashless Campus',
          headingBn: 'খাবার, স্টার্টআপ ও ক্যাশলেস ক্যাম্পাস',
          bodyEn: 'The DIU Food Court hosts hygienic meal options and student entrepreneurial food startups. Green Garden Restaurant offers organic dining, and transactions support OneCard digital flow.',
          bodyBn: 'ফুড কোর্টে স্বাস্থ্যকর খাবার, শিক্ষার্থী উদ্যোক্তাদের স্টল এবং ওয়ান কার্ড ক্যাশলেস পেমেন্ট সুবিধা রয়েছে।',
          seniorTipEn: 'Peak lunchtime is 1:00 PM to 2:00 PM; plan early or use student discount stalls.',
          seniorTipBn: 'দুপুর ১টা থেকে ২টা পর্যন্ত ভিড় বেশি থাকে, আগেই খাবার সংগ্রহ করা ভালো।',
          bookmarkable: true,
        },
      ],
      challengeType: 'quiz',
      timerSeconds: null,
      questions: [
        {
          id: 'q_sub_food_01',
          promptEn: 'Which student-initiative restaurant at Daffodil Smart City provides organic dining and serves as a living laboratory for hospitality students?',
          promptBn: 'ড্যাফোডিল স্মার্ট সিটিতে অর্গানিক খাবার ও হসপিটালিটি শিক্ষার্থীদের ল্যাব হিসেবে ব্যবহৃত রেস্টুরেন্ট কোনটি?',
          options: [
            { id: 'a', textEn: 'Green Garden Restaurant', textBn: 'গ্রিন গার্ডেন রেস্টুরেন্ট' },
            { id: 'b', textEn: 'Street Food Cart', textBn: 'রাস্তার ভ্রাম্যমাণ দোকান' },
          ],
          correctOptionId: 'a',
          explanationEn: 'Green Garden Restaurant provides hygienic, organic dining and real-world hospitality training.',
          explanationBn: 'গ্রিন গার্ডেন রেস্টুরেন্টে স্বাস্থ্যকর খাবারের পাশাপাশি শিক্ষার্থীদের প্রশিক্ষণ হয়।',
        },
      ],
      rewardXp: 100,
      stickerId: 'stk_campus_foodie',
      position3D: [2.2, 0.85, -6.8],
      sourceUrl: 'https://studentshub.daffodilvarsity.edu.bd',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'sub_4_6_mosque',
      parentLevelId: 'lvl_04_open_campus',
      slug: 'sub-central-mosque',
      order: 4,
      titleEn: 'DIU Central Mosque',
      titleBn: 'ডিআইইউ কেন্দ্রীয় মসজিদ',
      nodeType: 'sub_level',
      applicableModes: ['applicant', 'running_student'],
      prerequisiteIds: ['lvl_04_open_campus'],
      overviewCards: [
        {
          cardId: 'card_sub_mosque_01',
          headingEn: 'Permanent Campus Spiritual Landmark',
          headingBn: 'ক্যাম্পাসের আধ্যাত্মিক কেন্দ্রবিন্দু',
          bodyEn: 'Inaugurated in May 2019, the DIU Central Mosque is a landmark architectural prayer space accommodating thousands of worshippers for daily prayers and Friday Jummah gatherings.',
          bodyBn: '২০১৯ সালের মে মাসে উদ্বোধন হওয়া কেন্দ্রীয় মসজিদ ড্যাফোডিল স্মার্ট সিটির অন্যতম প্রধান স্থাপত্য নিদর্শন।',
          seniorTipEn: 'Maintain quiet conduct, preserve cleanliness in the wudu zone, and place footwear on designated shelves.',
          seniorTipBn: 'মসজিদ ও ওজুখানার পরিচ্ছন্নতা বজায় রাখুন এবং জুতা নির্দিষ্ট তাকে রাখুন।',
          bookmarkable: true,
        },
      ],
      challengeType: 'quiz',
      timerSeconds: null,
      questions: [
        {
          id: 'q_sub_mosque_01',
          promptEn: 'When was the iconic DIU Central Mosque at Daffodil Smart City inaugurated?',
          promptBn: 'ড্যাফোডিল স্মার্ট সিটির কেন্দ্রীয় মসজিদটি কবে উদ্বোধন করা হয়?',
          options: [
            { id: 'a', textEn: 'May 2019', textBn: 'মে ২০১৯' },
            { id: 'b', textEn: 'January 2002', textBn: 'জানুয়ারি ২০০২' },
          ],
          correctOptionId: 'a',
          explanationEn: 'The DIU Central Mosque was officially inaugurated in May 2019 as a permanent architectural landmark of the university.',
          explanationBn: 'ডিআইইউ কেন্দ্রীয় মসজিদটি ২০১৯ সালের মে মাসে উদ্বোধন করা হয়।',
        },
      ],
      rewardXp: 100,
      stickerId: 'stk_mosque_peace',
      position3D: [-8.2, 0.85, -4.5],
      sourceUrl: 'https://daffodilvarsity.edu.bd',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'sub_4_7_sports',
      parentLevelId: 'lvl_04_open_campus',
      slug: 'sub-sports-fitness',
      order: 4,
      titleEn: 'Sports & Fitness Arena',
      titleBn: 'স্পোর্টস ও ফিটনেস অ্যারেনা',
      nodeType: 'sub_level',
      applicableModes: ['applicant', 'running_student'],
      prerequisiteIds: ['lvl_04_open_campus'],
      overviewCards: [
        {
          cardId: 'card_sub_sports_01',
          headingEn: 'Athletics & Gymnasium Facilities',
          headingBn: 'খেলাধুলা ও শরীরচর্চা কেন্দ্র',
          bodyEn: 'DIU provides a sprawling Central Field for football/cricket, dedicated futsal courts, and a modern Health & Fitness Gymnasium equipped with training gear and indoor table tennis.',
          bodyBn: 'ডিআইইউতে কেন্দ্রীয় মাঠ, ফুটসাল গ্রাউন্ড এবং আধুনিক জিমনেশিয়াম ও ইনডোর স্পোর্টস সুবিধা রয়েছে।',
          seniorTipEn: 'Gym registration is open every semester with dedicated morning and evening time slots.',
          seniorTipBn: 'প্রতি সেমিস্টারে জিমনেশিয়ামের নির্দিষ্ট শিফটের জন্য রেজিস্ট্রেশন করা যায়।',
          bookmarkable: true,
        },
      ],
      challengeType: 'quiz',
      timerSeconds: null,
      questions: [
        {
          id: 'q_sub_sports_01',
          promptEn: 'Which facilities are available for student physical fitness and inter-department sports at DIU?',
          promptBn: 'ডিআইইউতে শিক্ষার্থীদের শরীরচর্চা ও টুর্নামেন্টের জন্য কোন সুবিধাগুলো রয়েছে?',
          options: [
            { id: 'a', textEn: 'Central Field, Futsal Grounds, and Indoor Health & Fitness Gymnasium', textBn: 'কেন্দ্রীয় খেলার মাঠ, ফুটসাল গ্রাউন্ড ও ইনডোর জিমনেশিয়াম' },
            { id: 'b', textEn: 'No sports facilities are present', textBn: 'কোনো খেলার মাঠ নেই' },
          ],
          correctOptionId: 'a',
          explanationEn: 'DIU hosts regular inter-department tournaments on the Central Field and provides certified fitness gymnasium trainers.',
          explanationBn: 'ডিআইইউ কেন্দ্রীয় মাঠ ও জিমনেশিয়ামে নিয়মিত টুর্নামেন্ট ও শরীরচর্চা পরিচালিত হয়।',
        },
      ],
      rewardXp: 100,
      stickerId: 'stk_campus_athlete',
      position3D: [11.5, 1.2, 4.0],
      sourceUrl: 'https://studentshub.daffodilvarsity.edu.bd',
      verificationStatus: 'verified_official',
    },

    // Level 5: Year 1–4 Skill Tree
    {
      _id: 'lvl_05_skill_tree',
      slug: 'skill-tree',
      order: 5,
      titleEn: 'Level 5: Year 1–4 RPG Skill Tree',
      titleBn: 'লেভেল ৫: ১ম–৪র্থ বর্ষ স্কিল ট্রি',
      nodeType: 'sequential',
      applicableModes: ['applicant', 'running_student'],
      prerequisiteIds: ['lvl_04_open_campus'],
      overviewCards: [
        {
          cardId: 'card_skill_01',
          headingEn: 'Mastering Technical & Soft Skills',
          headingBn: 'টেকনিক্যাল ও সফট স্কিল উন্নয়ন',
          bodyEn: 'Navigate 4 years of progression with structured Technical milestones, Non-Technical presentation skills, and Senior Trap Warnings.',
          bodyBn: '৪ বছরের টেকনিক্যাল ও নন-টেকনিক্যাল স্কিল আয়ত্ত করে তৈরি করুন আপনার পোর্টফোলিও।',
          seniorTipEn: 'Review the Senior Warnings before every semester to avoid common CGPA pitfalls.',
          seniorTipBn: 'প্রতি সেমিস্টারের আগে সিনিয়রদের পরামর্শ দেখে নিন যাতে সিজিপিএ ভালো থাকে।',
          bookmarkable: true,
        },
      ],
      challengeType: 'quiz',
      timerSeconds: null,
      questions: [
        {
          id: 'q_skill_01',
          promptEn: 'Why is balancing Technical Skills with Non-Technical Skills essential for university graduates?',
          promptBn: 'গ্র্যাজুয়েটদের জন্য টেকনিক্যাল স্কিলের পাশাপাশি সফট স্কিল কেন প্রয়োজন?',
          options: [
            { id: 'a', textEn: 'Technical prowess builds the product, while communication and leadership land leadership roles', textBn: 'টেকনিক্যাল স্কিলে কাজ করা যায়, আর কমিউনিকেশনে ক্যারিয়ারে নেতৃত্ব মেলে' },
            { id: 'b', textEn: 'Only exams matter; skills are irrelevant', textBn: 'স্কিলের কোনো প্রয়োজন নেই' },
          ],
          correctOptionId: 'a',
          explanationEn: 'Top employers evaluate both programming/domain mastery and teamwork, negotiation, and client presentation abilities.',
          explanationBn: 'চাকরিক্ষেত্রে কোডিং দক্ষতার সাথে কার্যকর যোগাযোগ ও দলগত কাজের মূল্যায়ন সর্বোচ্চ।',
        },
      ],
      rewardXp: 200,
      stickerId: 'stk_skill_aura',
      position3D: [7.2, 1.35, -1.2],
      sourceUrl: 'https://daffodilvarsity.edu.bd',
      verificationStatus: 'verified_official',
    },

    // Level 6: Career Roadmap Crossroads
    {
      _id: 'lvl_06_career_roadmap',
      slug: 'career-roadmap',
      order: 6,
      titleEn: 'Level 6: Career Crossroads & Boss Scenario',
      titleBn: 'লেভেল ৬: ক্যারিয়ার ক্রসরোডস ও বস চ্যালেঞ্জ',
      nodeType: 'branching_hub',
      applicableModes: ['applicant', 'running_student'],
      prerequisiteIds: ['lvl_05_skill_tree'],
      overviewCards: [
        {
          cardId: 'card_career_01',
          headingEn: 'Pick Your Dream Career Track',
          headingBn: 'স্বপ্নের ক্যারিয়ার ট্র্যাক নির্বাচন',
          bodyEn: 'Choose your desired specialization (e.g. Full-Stack Engineer, AI/ML Specialist, Judicial Magistrate, Clinical Pharmacist) and tackle realistic industry dilemmas.',
          bodyBn: 'আপনার পেশাগত লক্ষ্য অনুযায়ী ক্যারিয়ার ট্র্যাক বাছাই করে বস চ্যালেঞ্জের মুখোমুখি হোন।',
          seniorTipEn: 'Your selected career track directly personalizes your exportable 4-Year Action Plan.',
          seniorTipBn: 'এখানে বাছাই করা ক্যারিয়ার ট্র্যাক আপনার এক্সপোর্টেবল অ্যাকশন প্ল্যানে যুক্ত হবে।',
          bookmarkable: true,
        },
      ],
      challengeType: 'npc_branch',
      timerSeconds: null,
      questions: [
        {
          id: 'q_career_01',
          promptEn: 'In a professional software or engineering team, what should you do when a production bug is identified before launch?',
          promptBn: 'প্রোডাকশন লঞ্চের আগে একটি গুরুত্বপূর্ণ ত্রুটি ধরা পড়লে ইঞ্জিনিয়ারিং টিমের করণীয় কী?',
          options: [
            { id: 'a', textEn: 'Transparently inform the team, triage the root cause, write a regression test, and deploy a hotfix', textBn: 'টিমকে অবহিত করে মূল কারণ অনুসন্ধান, টেস্ট তৈরি ও ফিক্স দেওয়া' },
            { id: 'b', textEn: 'Hide the bug and blame colleagues', textBn: 'অন্যের ওপর দোষ চাপিয়ে লুকিয়ে রাখা' },
          ],
          correctOptionId: 'a',
          explanationEn: 'Professional engineering standards demand blameless post-mortems, root-cause fixes, and regression prevention.',
          explanationBn: 'পেশাদার পরিবেশে সততা ও কার্যকর সমাধানের মাধ্যমে সমস্যার স্থায়ী সমাধান করতে হয়।',
        },
      ],
      rewardXp: 220,
      stickerId: 'stk_career_compass',
      position3D: [10.2, 1.65, 0.8],
      sourceUrl: 'https://daffodilvarsity.edu.bd',
      verificationStatus: 'verified_official',
    },

    // Level 7: Campus Legend Finale
    {
      _id: 'lvl_07_campus_legend',
      slug: 'campus-legend',
      order: 7,
      titleEn: 'Level 7: Campus Legend Finale',
      titleBn: 'লেভেল ৭: ক্যাম্পাস লিজেন্ড ফিনালে',
      nodeType: 'sequential',
      applicableModes: ['applicant', 'running_student'],
      prerequisiteIds: ['lvl_06_career_roadmap'],
      overviewCards: [
        {
          cardId: 'card_legend_01',
          headingEn: 'The Pinnacle of DIU QUEST',
          headingBn: 'ডিআইইউ কোয়েস্টের শীর্ষ চূড়া',
          bodyEn: 'Congratulations on completing your comprehensive exploration of Daffodil International University!',
          bodyBn: 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটির পূর্ণাঙ্গ এক্সপ্লোরেশন সম্পন্ন করার জন্য অভিনন্দন!',
          seniorTipEn: 'Export your My 4-Year DIU Action Plan to guide your real-world university journey.',
          seniorTipBn: 'আপনার ৪ বছরের ব্যক্তিগত অ্যাকশন প্ল্যানটি ডাউনলোড করে সাথে রাখুন।',
          bookmarkable: true,
        },
      ],
      challengeType: 'quiz',
      timerSeconds: null,
      questions: [
        {
          id: 'q_legend_01',
          promptEn: 'What is the greatest asset a Daffodil International University graduate carries into the future?',
          promptBn: 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটির একজন গ্র্যাজুয়েটের সবচেয়ে বড় শক্তি কোনটি?',
          options: [
            { id: 'a', textEn: 'Practical hands-on domain mastery, continuous adaptability, and an ethical community mindset', textBn: 'বাস্তবমুখী দক্ষতা, পরিবর্তনের সাথে খাপ খাইয়ে চলা এবং নীতিবোধ' },
            { id: 'b', textEn: 'Memorized lecture slides only', textBn: 'শুধুমাত্র মুখস্থ করা শিট' },
          ],
          correctOptionId: 'a',
          explanationEn: 'DIU educates holistic leaders equipped with digital skills, global research exposure, and societal empathy.',
          explanationBn: 'ডিআইইউ শিক্ষার্থীদের প্রযুক্তিগত দক্ষতা ও দায়িত্বশীল নাগরিক হিসেবে গড়ে তোলে।',
        },
      ],
      rewardXp: 300,
      stickerId: 'stk_legend_crown',
      idUpgradeStage: 'department_specialist',
      position3D: [12.5, 2.05, -1.5],
      sourceUrl: 'https://daffodilvarsity.edu.bd',
      verificationStatus: 'verified_official',
    },
  ];

  for (const lvl of worldLevels) {
    await WorldLevel.findByIdAndUpdate(lvl._id, lvl, { upsert: true });
  }

  // -------------------------------------------------------------
  // 5. Seed Year 1–4 SkillNodes for All 7 Departments (Section 3)
  // -------------------------------------------------------------
  console.log(`[Seed] Seeding ${ALL_DEPARTMENT_SKILLS.length} SkillNodes across all 7 departments (Years 1–4, Branch A & B)...`);
  for (const sk of ALL_DEPARTMENT_SKILLS) {
    await SkillNode.findByIdAndUpdate(sk._id, sk, { upsert: true });
  }

  // -------------------------------------------------------------
  // 6. Seed CareerTracks for All 7 Departments (Section 3)
  // -------------------------------------------------------------
  console.log(`[Seed] Seeding ${ALL_CAREER_TRACKS.length} Career Tracks across all 7 departments...`);
  for (const ct of ALL_CAREER_TRACKS) {
    await CareerTrack.findByIdAndUpdate(ct._id, ct, { upsert: true });
  }

  // -------------------------------------------------------------
  // 7. Seed BackpackGuides (BLC, Portal, Payment, Bus, Library, CGPA)
  // -------------------------------------------------------------
  console.log('[Seed] Seeding Campus Survival Backpack Guides...');
  const backpackGuides = [
    {
      _id: 'guide_blc',
      slug: 'blc',
      titleEn: 'Bangladesh Learning Cloud (BLC) Guide',
      titleBn: 'বাংলাদেশ লার্নিং ক্লাউড (বিএলসি) গাইড',
      cards: [
        {
          cardId: 'blc_01',
          headingEn: 'Logging In & Course Enrollment',
          headingBn: 'লগইন ও কোর্স এনরোলমেন্ট',
          bodyEn: 'Log in at elearn.daffodilvarsity.edu.bd using your DIU student email credentials. Your registered courses appear on your dashboard within 24 hours of advisor approval.',
          bodyBn: 'elearn.daffodilvarsity.edu.bd ঠিকানায় স্টুডেন্ট ইমেইল দিয়ে লগইন করুন। অ্যাডভাইজর অনুমোদনের ২৪ ঘণ্টার মধ্যে কোর্স প্রদর্শিত হবে।',
          officialActionUrl: 'https://elearn.daffodilvarsity.edu.bd',
          tipsEn: ['Download the Moodle mobile app for instant assignment deadline notifications.'],
          tipsBn: ['মোবাইল অ্যাপ নামিয়ে রাখলে অ্যাসাইনমেন্টের নোটিফিকেশন পাওয়া যায়।'],
        },
      ],
      sourceUrl: 'https://elearn.daffodilvarsity.edu.bd',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'guide_portal',
      slug: 'portal',
      titleEn: 'DIU Student Portal Manual',
      titleBn: 'স্টুডেন্ট পোর্টাল নির্দেশিকা',
      cards: [
        {
          cardId: 'portal_01',
          headingEn: 'Course Advising & Financial Ledger',
          headingBn: 'কোর্স অ্যাডভাইজিং ও আর্থিক হিসাব',
          bodyEn: 'Access studentportal.diu.edu.bd to review course schedules, semester results, attendance percentages, and tuition fee clearance status.',
          bodyBn: 'studentportal.diu.edu.bd থেকে ক্লাসের রুটিন, রেজাল্ট, উপস্থিতির হার ও ফি এর হিসাব দেখা যায়।',
          officialActionUrl: 'https://studentportal.diu.edu.bd',
          tipsEn: ['Always verify that your registered credit count matches your advisor counseling sheet.'],
          tipsBn: ['কোর্স ক্রেডিটের সংখ্যা ঠিক আছে কিনা সবসময় মিলিয়ে নিন।'],
        },
      ],
      sourceUrl: 'https://studentportal.diu.edu.bd',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'guide_payment',
      slug: 'payment',
      titleEn: 'Tuition Payment & Waiver Guide',
      titleBn: 'টিউশন ফি ও ওয়েভার সংক্রান্ত তথ্য',
      cards: [
        {
          cardId: 'pay_01',
          headingEn: 'Payment Gateways & Timelines',
          headingBn: 'পেমেন্ট মাধ্যম ও সময়সীমা',
          bodyEn: 'Fees can be cleared via bKash Merchant, Nagad, Rocket, or designated bank branches. Semester installments follow the academic calendar published by the Registrar.',
          bodyBn: 'বিকাশ, নগদ, রকেটের মাধ্যমে সেমিস্টার ফি কিস্তিতে পরিশোধ করা যায়।',
          officialActionUrl: 'https://studentportal.diu.edu.bd',
          tipsEn: ['Save the payment receipt transaction ID for any accounting reconciliations.'],
          tipsBn: ['পেমেন্ট রিসিপ্ট ও এসএমএস সংরক্ষণ করুন।'],
        },
      ],
      sourceUrl: 'https://daffodilvarsity.edu.bd',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'guide_bus',
      slug: 'bus',
      titleEn: 'DIU Transport & Route Map',
      titleBn: 'ডিআইইউ পরিবহন ও বাস রুট',
      cards: [
        {
          cardId: 'bus_01',
          headingEn: 'University Express Bus Fleet',
          headingBn: 'বিশ্ববিদ্যালয় এক্সপ্রেস বাস সেবা',
          bodyEn: 'Over 60 dedicated university buses operate across Mirpur, Uttara, Dhanmondi, Gazipur, and Narayanganj routes to Daffodil Smart City.',
          bodyBn: 'মিরপুর, উত্তরা, ধানমন্ডি, গাজীপুরসহ বিভিন্ন রুট থেকে ড্যাফোডিল স্মার্ট সিটিতে বাস চলাচল করে।',
          officialActionUrl: 'https://daffodilvarsity.edu.bd/transport',
          tipsEn: ['Buses depart on sharp scheduled shifts from the South Gate Terminal.'],
          tipsBn: ['সাউথ গেট বাস টার্মিনাল থেকে নির্ধারিত সময়ে বাস ছাড়ে।'],
        },
      ],
      sourceUrl: 'https://daffodilvarsity.edu.bd',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'guide_library',
      slug: 'library',
      titleEn: 'DIU Central Library Access',
      titleBn: 'সেন্ট্রাল লাইব্রেরি সুবিধা',
      cards: [
        {
          cardId: 'lib_01',
          headingEn: 'Borrowing Rules & Digital Archives',
          headingBn: 'বই নেওয়ার নিয়ম ও ই-রিসোর্স',
          bodyEn: 'Students can borrow up to 3 circulating books for 14 days using their student ID. The library atrium features high-speed Wi-Fi and silent research zones.',
          bodyBn: 'আইডি কার্ড দিয়ে ১৪ দিনের জন্য ৩টি বই নেওয়া যায়। লাইব্রেরিতে ওয়াইফাই ও নিবিড় পড়ার পরিবেশ রয়েছে।',
          officialActionUrl: 'https://library.daffodilvarsity.edu.bd',
          tipsEn: ['Access IEEE Xplore, ScienceDirect, and JSTOR databases through the campus network.'],
          tipsBn: ['ক্যাম্পাস ওয়াইফাই দিয়ে আন্তর্জাতিক গবেষণা জার্নাল ফ্রিতে পড়া যায়।'],
        },
      ],
      sourceUrl: 'https://library.daffodilvarsity.edu.bd',
      verificationStatus: 'verified_official',
    },
    {
      _id: 'guide_cgpa_waiver',
      slug: 'cgpa_waiver',
      titleEn: 'CGPA & Scholarship Waiver Calculator',
      titleBn: 'সিজিপিএ ও ওয়েভার নির্দেশিকা',
      cards: [
        {
          cardId: 'cgpa_01',
          headingEn: 'Semester Grading & Waiver Policies',
          headingBn: 'গ্রেডিং পদ্ধতি ও মেধা ওয়েভার',
          bodyEn: 'DIU follows the UGC standard 4.00 grading scale (80%+ is A+ / 4.00). Merit-based tuition waivers are available for high semester GPAs subject to credit completion rules.',
          bodyBn: 'ইউজিসির ৪.০০ স্কেল অনুযায়ী গ্রেডিং হয় (৮০%+ হলে এ+ ৪.০০)। ভালো ফলাফলে মেধা ওয়েভার পাওয়া যায়।',
          officialActionUrl: 'https://daffodilvarsity.edu.bd/scholarship',
          tipsEn: ['Maintain full credit registration to stay eligible for semester performance waivers.'],
          tipsBn: ['ওয়েভার পাওয়ার জন্য ন্যূনতম নির্ধারিত ক্রেডিট নেওয়া আবশ্যক।'],
        },
      ],
      sourceUrl: 'https://daffodilvarsity.edu.bd/scholarship',
      verificationStatus: 'verified_official',
    },
  ];

  for (const bg of backpackGuides) {
    await BackpackGuide.findByIdAndUpdate(bg._id, bg, { upsert: true });
  }

  // -------------------------------------------------------------
  // 8. Seed Demo Accounts (Student, Admin, Super Admin)
  // -------------------------------------------------------------
  console.log('[Seed] Seeding Demo User Accounts...');
  const demoUsers = [
    {
      authUid: 'firebase_uid_fresher_tanvir',
      email: 'fresher.cse@diu.edu.bd',
      isDiuVerified: true,
      username: 'Tanvir Ahmed',
      avatarId: 'TA',
      department: 'Computer Science & Engineering',
      batch: '62nd Batch',
      role: 'student',
      entryMode: 'applicant',
      currentYear: 1,
      selectedDepartmentId: 'dept_swe',
      virtualIdStage: 'applicant_pass',
      stickers: ['stk_start_compass'],
      bookmarkedCardIds: ['blc_01', 'portal_01'],
      preferredLang: 'en',
      privacySettings: { showOnLeaderboard: true, useAliasOnLeaderboard: false },
      reducedMotion: false,
      isDemoUser: true,
    },
    {
      authUid: 'firebase_uid_admin_01',
      email: 'admin.quest@diu.edu.bd',
      isDiuVerified: true,
      username: 'Campus Admin',
      avatarId: 'AD',
      department: 'Faculty of Science & IT',
      batch: 'Faculty Staff',
      role: 'admin',
      entryMode: 'running_student',
      currentYear: 4,
      selectedDepartmentId: 'dept_swe',
      virtualIdStage: 'active_student',
      stickers: ['stk_start_compass', 'stk_dept_specialist'],
      bookmarkedCardIds: [],
      preferredLang: 'en',
      privacySettings: { showOnLeaderboard: true, useAliasOnLeaderboard: false },
      reducedMotion: false,
      isDemoUser: true,
    },
    {
      authUid: 'firebase_uid_superadmin_01',
      email: 'superadmin.quest@diu.edu.bd',
      isDiuVerified: true,
      username: 'Super Administrator',
      avatarId: 'SA',
      department: 'DIU Central Administration',
      batch: 'Executive Staff',
      role: 'super_admin',
      entryMode: 'running_student',
      currentYear: 4,
      selectedDepartmentId: 'dept_swe',
      virtualIdStage: 'department_specialist',
      stickers: ['stk_start_compass', 'stk_legend_crown'],
      bookmarkedCardIds: [],
      preferredLang: 'en',
      privacySettings: { showOnLeaderboard: true, useAliasOnLeaderboard: false },
      reducedMotion: false,
      isDemoUser: true,
    },
  ];

  for (const du of demoUsers) {
    const existing = await User.findOne({ email: du.email });
    let userId = existing?._id.toString();
    if (!existing) {
      const created = await User.create(du);
      userId = created._id.toString();
    } else {
      await User.findByIdAndUpdate(existing._id, du);
    }

    if (userId) {
      await PlayerStats.findOneAndUpdate(
        { userId },
        {
          userId,
          totalXp: du.role === 'super_admin' ? 3200 : du.role === 'admin' ? 1200 : 240,
          weeklyXp: du.role === 'super_admin' ? 600 : du.role === 'admin' ? 300 : 240,
          level: du.role === 'super_admin' ? 10 : du.role === 'admin' ? 5 : 2,
          rankTitle: du.role === 'super_admin' ? 'Campus Legend' : du.role === 'admin' ? 'Campus Explorer' : 'Pathfinder',
          completedNodeCount: du.role === 'super_admin' ? 8 : du.role === 'admin' ? 4 : 1,
          current3DNodeId: du.role === 'super_admin' ? 'lvl_07_campus_legend' : 'lvl_01_admission',
        },
        { upsert: true }
      );
    }
  }

  console.log('====================================================');
  console.log('  DIU QUEST v3.0 MASTER SEED COMPLETE! (100% IDEMPOTENT)');
  console.log('====================================================');
}

// Execute directly if run as script
if (process.argv[1]?.includes('seed')) {
  seedV3Database()
    .then(async () => {
      await disconnectDB();
      process.exit(0);
    })
    .catch((err) => {
      console.error('[Seed Error]', err);
      process.exit(1);
    });
}
