import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { RoadmapNodeItem, UserProfile } from '@/types';
import { soundFx } from '@/lib/soundFx';

interface Level3DepartmentHubProps {
  node: RoadmapNodeItem;
  user?: UserProfile | null;
  onComplete: () => void;
  onClose: () => void;
  lang: 'en' | 'bn';
}

interface DeptData {
  id: string;
  code: string;
  name: string;
  nameBn: string;
  color: string;
  icon: string;
  head: string;
  headTitle: string;
  degree: string;
  credits: number;
  location: string;
  url: string;
  cards: {
    title: string;
    subtitle: string;
    content: string[];
    highlight?: string;
  }[];
  questions: {
    id: string;
    promptEn: string;
    promptBn: string;
    options: { id: string; textEn: string; textBn: string }[];
    correctOptionId: string;
    explanationEn: string;
    explanationBn: string;
  }[];
}

const DEPARTMENTS_DATA: Record<string, DeptData> = {
  dept_swe: {
    id: 'dept_swe',
    code: 'SWE',
    name: 'Department of Software Engineering',
    nameBn: 'সফটওয়্যার ইঞ্জিনিয়ারিং বিভাগ',
    color: '#10B981',
    icon: '💻',
    head: 'Prof. Dr. Imran Mahmud',
    headTitle: 'Professor & Head of Department',
    degree: 'B.Sc. in Software Engineering (ABET & IEB Accredited)',
    credits: 148,
    location: 'Academic Building 4 (AB4), Daffodil Smart City',
    url: 'https://daffodilvarsity.edu.bd/department/swe',
    cards: [
      {
        title: '1. Department Introduction & Overview',
        subtitle: 'Pioneering Software Engineering Education in Bangladesh',
        content: [
          'The Department of Software Engineering (SWE) at Daffodil International University is one of the earliest dedicated SWE departments in the nation, established to bridge the gap between academic theory and the modern software industry.',
          'The department offers a cutting-edge Outcome-Based Education (OBE) curriculum designed in alignment with international ACM/IEEE guidelines. Students master the entire Software Development Life Cycle (SDLC), from requirements engineering and microservice architecture to DevOps and cloud computing.',
        ],
        highlight: 'Ranked among the premier private software engineering departments with a 95%+ graduate placement rate.',
      },
      {
        title: '2. Department Head & Faculty Information',
        subtitle: 'Distinguished Leadership & Industry-Oriented Faculty',
        content: [
          'Head of Department: Prof. Dr. Imran Mahmud, a renowned researcher in Information Systems, Software Modeling, and Digital Health, guiding over 40+ full-time faculty members.',
          'The faculty comprises PhD holders from top global universities (UK, USA, Japan, Australia, Malaysia) as well as seasoned industry practitioners serving as adjunct mentors.',
          'Each student is assigned a dedicated Faculty Advisor for academic mentorship, career counseling, and capstone research guidance throughout all 4 years.',
        ],
      },
      {
        title: '3. Academic Programs & Curriculum',
        subtitle: 'Comprehensive 4-Year B.Sc. Curriculum (148 Credits)',
        content: [
          'Undergraduate Program: B.Sc. in Software Engineering (148 Total Credits across 12 trimesters / 8 semesters).',
          'Core Technical Curriculum: Object-Oriented Software Design (OOP), Data Structures & Algorithms, Software Architecture & Design Patterns, Software Quality Assurance (SQA) & Automated Testing, Database Management Systems, DevOps & Cloud Computing.',
          'Specialization Electives: AI & Deep Learning, Full-Stack Web Engineering, Mobile Application Development (iOS/Flutter), Cybersecurity & Secure Coding, and Blockchain Engineering.',
        ],
      },
      {
        title: '4. Department Achievements & Success Stories',
        subtitle: 'Hackathon Championships & Global Placement',
        content: [
          'DIU SWE teams have secured top honors in National Hackathons, BASIS National ICT Awards, and the NASA Space Apps Challenge Bangladesh rounds.',
          'Alumni Network: SWE alumni hold high-impact engineering roles at Google, Microsoft, Amazon, Meta, Grab, bKash, Pathao, Brain Station 23, and leading Scandinavian tech firms.',
          'Active Research Output: Over 150+ peer-reviewed research papers published annually in Scopus/IEEE indexed journals and conferences.',
        ],
      },
      {
        title: '5. Specialized Labs & Student Opportunities',
        subtitle: '5 High-Tech Labs & DIU SWE Club Ecosystem',
        content: [
          'State-of-the-Art Facilities: Software Quality Assurance (SQA) Lab (AB4-610), Data Science & AI Lab (AB4-601), Cyber Security Center (AB4-614), Robotics & Embedded Systems Lab (AB4-613), and Core Development Lab.',
          'DIU Software Engineering Club (DIU SEC): Organizes the flagship "SWE Project Show", code bootcamps, and industrial mentorship workshops.',
          'Guaranteed Industry Internship: Formal partnership with 50+ tech companies for final-year 6-month paid internships.',
        ],
      },
    ],
    questions: [
      {
        id: 'swe_q1',
        promptEn: 'How many total credit hours are required for the B.Sc. in Software Engineering degree at DIU?',
        promptBn: 'ডিআইইউতে সফটওয়্যার ইঞ্জিনিয়ারিং বিভাগে স্নাতক ডিগ্রির জন্য মোট কত ক্রেডিট সম্পন্ন করতে হয়?',
        options: [
          { id: 'a', textEn: '148 Credits', textBn: '১৪৮ ক্রেডিট' },
          { id: 'b', textEn: '90 Credits', textBn: '৯০ ক্রেডিট' },
          { id: 'c', textEn: '210 Credits', textBn: '২১০ ক্রেডিট' },
          { id: 'd', textEn: '60 Credits', textBn: '৬০ ক্রেডিট' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The B.Sc. in Software Engineering curriculum comprises 148 credits covering foundational theory, lab courses, capstone projects, and industrial internships.',
        explanationBn: 'ডিআইইউ সফটওয়্যার ইঞ্জিনিয়ারিং বি.এসসি কারিকুলামে মোট ১৪৮ ক্রেডিট রয়েছে।',
      },
      {
        id: 'swe_q2',
        promptEn: 'Who currently serves as the Head of the Department of Software Engineering?',
        promptBn: 'বর্তমানে সফটওয়্যার ইঞ্জিনিয়ারিং বিভাগের প্রধান হিসেবে কে দায়িত্ব পালন করছেন?',
        options: [
          { id: 'a', textEn: 'Prof. Dr. Imran Mahmud', textBn: 'অধ্যাপক ড. ইমরান মাহমুদ' },
          { id: 'b', textEn: 'Prof. John Doe', textBn: 'অধ্যাপক জন ডো' },
          { id: 'c', textEn: 'Mr. Alex Smith', textBn: 'মি. অ্যালেক্স স্মিথ' },
          { id: 'd', textEn: 'Dr. Bruce Wayne', textBn: 'ড. ব্রুস ওয়েন' },
        ],
        correctOptionId: 'a',
        explanationEn: 'Prof. Dr. Imran Mahmud is the distinguished Professor & Head of the Department of Software Engineering.',
        explanationBn: 'অধ্যাপক ড. ইমরান মাহমুদ সফটওয়্যার ইঞ্জিনিয়ারিং বিভাগের সম্মানিত বিভাগীয় প্রধান।',
      },
      {
        id: 'swe_q3',
        promptEn: 'In which campus building are the main Software Engineering department labs located?',
        promptBn: 'সফটওয়্যার ইঞ্জিনিয়ারিং বিভাগের প্রধান ল্যাবগুলো কোন ভবনে অবস্থিত?',
        options: [
          { id: 'a', textEn: 'Academic Building 4 (AB4)', textBn: 'একাডেমিক ভবন ৪ (AB4)' },
          { id: 'b', textEn: 'Birulia Lake Boat Terminal', textBn: 'বিরুলিয়া লেকের বোট টার্মিনালে' },
          { id: 'c', textEn: 'Food Court Kitchen', textBn: 'ফুড কোর্টের রান্নাঘরে' },
          { id: 'd', textEn: 'Gymnasium Locker Room', textBn: 'জিমনেশিয়াম লকার রুমে' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The dedicated SWE high-tech labs (SQA, AI, Cyber, Robotics) are housed on the 6th floor of Academic Building 4 (AB4).',
        explanationBn: 'সফটওয়্যার ইঞ্জিনিয়ারিং বিভাগের এসকিউএ, এআই ও রোবটিক্স ল্যাবগুলো একাডেমিক ভবন ৪ (AB4)-এ অবস্থিত।',
      },
      {
        id: 'swe_q4',
        promptEn: 'Which student-led club organizes the annual flagship "SWE Project Show" at DIU?',
        promptBn: 'ডিআইইউতে বার্ষিক ফ্ল্যাগশিপ "SWE Project Show" কোন ক্লাবটি পরিচালনা করে?',
        options: [
          { id: 'a', textEn: 'DIU Software Engineering Club (DIU SEC)', textBn: 'ডিআইইউ সফটওয়্যার ইঞ্জিনিয়ারিং ক্লাব (DIU SEC)' },
          { id: 'b', textEn: 'Campus Photography Society', textBn: 'ক্যাম্পাস ফটোগ্রাফি সোসাইটি' },
          { id: 'c', textEn: 'Culinary Cooking Club', textBn: 'রান্নাবান্না ক্লাব' },
          { id: 'd', textEn: 'Cricket Fan Association', textBn: 'ক্রিকেট ফ্যান অ্যাসোসিয়েশন' },
        ],
        correctOptionId: 'a',
        explanationEn: 'DIU SEC drives competitive programming, project exhibitions, and industry mentorship sessions for all SWE students.',
        explanationBn: 'ডিআইইউ সফটওয়্যার ইঞ্জিনিয়ারিং ক্লাব (DIU SEC) নিয়মিত প্রজেক্ট শো ও ওয়ার্কশপ আয়োজন করে।',
      },
      {
        id: 'swe_q5',
        promptEn: 'What major global tech companies employ DIU Software Engineering alumni?',
        promptBn: 'কোন শীর্ষ আন্তর্জাতিক প্রযুক্তি প্রতিষ্ঠানসমূহে ডিআইইউ সফটওয়্যার ইঞ্জিনিয়ারিংয়ের সাবেক শিক্ষার্থীরা কর্মরত?',
        options: [
          { id: 'a', textEn: 'Google, Microsoft, Amazon, Meta, Grab, bKash', textBn: 'গুগল, মাইক্রোসফট, অ্যামাজন, মেটা, গ্র্যাব, বিকাশ' },
          { id: 'b', textEn: 'None, graduates only work in retail stores', textBn: 'কোথাও কর্মরত নেই' },
          { id: 'c', textEn: 'Only local grocery shops', textBn: 'শুধুমাত্র স্থানীয় মুদি দোকানে' },
          { id: 'd', textEn: 'Fictional cartoon studios only', textBn: 'শুধু কার্টুন স্টুডিওতে' },
        ],
        correctOptionId: 'a',
        explanationEn: 'DIU SWE alumni have established a stellar global footprint across Fortune 500 tech leaders and top national fintech unicorns.',
        explanationBn: 'ডিআইইউ এসডব্লিউই বিভাগের গ্র্যাজুয়েটরা গুগল, মাইক্রোসফট, অ্যামাজন এবং বিকাশের মতো শীর্ষ প্রতিষ্ঠানে সফটওয়্যার ইঞ্জিনিয়ার হিসেবে কর্মরত।',
      },
    ],
  },
  dept_cse: {
    id: 'dept_cse',
    code: 'CSE',
    name: 'Department of Computer Science & Engineering',
    nameBn: 'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগ',
    color: '#3B82F6',
    icon: '⚡',
    head: 'Prof. Dr. S.M. Aminul Haque',
    headTitle: 'Professor & Head of Department',
    degree: 'B.Sc. in Computer Science & Engineering (IEB Accredited)',
    credits: 148,
    location: 'Knowledge Tower, Daffodil Smart City',
    url: 'https://daffodilvarsity.edu.bd/department/cse',
    cards: [
      {
        title: '1. Department Introduction & Overview',
        subtitle: 'Flagship Computing Department with National Excellence',
        content: [
          'The Department of Computer Science & Engineering (CSE) is the largest and flagship technical department of DIU, widely celebrated for competitive programming, artificial intelligence, and embedded systems.',
          'The department offers IEB-accredited undergraduate and postgraduate degrees with state-of-the-art facilities located in the iconic Knowledge Tower.',
        ],
        highlight: 'Home to the prestigious DIU ACM Contest Programming Wing and multiple ICPC World Finalist coaches.',
      },
      {
        title: '2. Department Head & Faculty Information',
        subtitle: 'Academic Leadership & World-Class Researchers',
        content: [
          'Led by eminent academician Prof. Dr. S.M. Aminul Haque, supported by 70+ faculty members including renowned professors and competitive programming trainers.',
          'Faculty research clusters actively publish in IEEE Transactions, ACM conferences, and Elsevier journals on NLP, Computer Vision, and Cloud Security.',
        ],
      },
      {
        title: '3. Academic Programs & Curriculum',
        subtitle: '148-Credit Industry-Aligned Curriculum',
        content: [
          'Programs: B.Sc. in CSE (Day & Evening), M.Sc. in CSE.',
          'Core subjects include Algorithms Design, Theory of Computation, Operating Systems, Computer Architecture, Compiler Design, and Deep Learning.',
        ],
      },
      {
        title: '4. Department Achievements & Success Stories',
        subtitle: 'Top ICPC Standings & Global Hackathon Laurels',
        content: [
          'Regular top-5 rankings in the ICPC Dhaka Regional Contests and National Collegiate Programming Contests (NCPC).',
          'Alumni excel as senior software engineers, research scientists, and data architects across Silicon Valley, Europe, and Asia.',
        ],
      },
      {
        title: '5. Specialized Labs & Student Opportunities',
        subtitle: 'ACM Lab, FabLab DIU & DIU CPC',
        content: [
          'Specialized Facilities: ACM Contest Lab, DIU NLP & Machine Learning Research Center, AR/VR Game Dev Lab, and FabLab DIU (3D Rapid Prototyping).',
          'DIU Computer and Programming Club (CPC) operates 4 dedicated wings: Contest Wing, Dev Wing, Cyber Wing, and Research Wing.',
        ],
      },
    ],
    questions: [
      {
        id: 'cse_q1',
        promptEn: 'Which iconic building houses the Department of CSE at Daffodil Smart City?',
        promptBn: 'ড্যাফোডিল স্মার্ট সিটিতে সিএসই বিভাগ কোন ভবনে অবস্থিত?',
        options: [
          { id: 'a', textEn: 'Knowledge Tower', textBn: 'নলেজ টাওয়ার' },
          { id: 'b', textEn: 'Birulia Ferry Ghat', textBn: 'বিরুলিয়া ফেরি ঘাট' },
          { id: 'c', textEn: 'Cricket Stadium Pitch', textBn: 'ক্রিকেট স্টেডিয়ামের পিচে' },
          { id: 'd', textEn: 'Cafeteria Bakery', textBn: 'ক্যাফেটেরিয়ার বেকারিতে' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The Department of CSE is situated in the 12-story iconic Knowledge Tower at Daffodil Smart City.',
        explanationBn: 'সিএসই বিভাগ ড্যাফোডিল স্মার্ট সিটির সেন্ট্রাল নলেজ টাওয়ারে অবস্থিত।',
      },
      {
        id: 'cse_q2',
        promptEn: 'How many dedicated wings operate under the DIU Computer and Programming Club (CPC)?',
        promptBn: 'ডিআইইউ কম্পিউটার অ্যান্ড প্রোগ্রামিং ক্লাবের (CPC) অধীনে কয়টি উইং পরিচালিত হয়?',
        options: [
          { id: 'a', textEn: '4 Wings (Contest, Dev, Cyber, Research)', textBn: '৪টি উইং (কনটেস্ট, ডেভ, সাইবার, রিসার্চ)' },
          { id: 'b', textEn: 'Only 1 wing', textBn: 'মাত্র ১টি উইং' },
          { id: 'c', textEn: '10 wings', textBn: '১০টি উইং' },
          { id: 'd', textEn: 'Zero wings', textBn: 'কোনো উইং নেই' },
        ],
        correctOptionId: 'a',
        explanationEn: 'DIU CPC features 4 specialized wings: ACM Contest Wing, Software Development Wing, Cyber Security Wing, and Research Wing.',
        explanationBn: 'ডিআইইউ সিপিসিতে ৪টি বিশেষায়িত উইং রয়েছে: কনটেস্ট, সফটওয়্যার ডেভ, সাইবার সিকিউরিটি ও রিসার্চ উইং।',
      },
      {
        id: 'cse_q3',
        promptEn: 'What is FabLab DIU in the CSE ecosystem specialized in?',
        promptBn: 'সিএসই বিভাগের সাথে যুক্ত ফ্যাব ল্যাব (FabLab DIU) কোন কাজের জন্য বিশেষায়িত?',
        options: [
          { id: 'a', textEn: '3D printing, laser cutting, and rapid hardware prototyping', textBn: 'থ্রিডি প্রিন্টিং, লেজার কাটিং ও হার্ডওয়্যার প্রোটোটাইপিং' },
          { id: 'b', textEn: 'Baking bread and cakes', textBn: 'রুটি ও কেক বেকিং' },
          { id: 'c', textEn: 'Car washing', textBn: 'গাড়ি ধোয়ামোছা' },
          { id: 'd', textEn: 'Shoe polishing', textBn: 'জুতা পলিশ' },
        ],
        correctOptionId: 'a',
        explanationEn: 'FabLab DIU is a world-class digital fabrication facility equipped with 3D printers, CNC milling, and laser cutters.',
        explanationBn: 'ফ্যাব ল্যাব ডিআইইউ শিক্ষার্থীদের থ্রিডি প্রিন্টিং এবং দ্রুত হার্ডওয়্যার প্রোটোটাইপ তৈরির অত্যাধুনিক গবেষণাগার।',
      },
      {
        id: 'cse_q4',
        promptEn: 'In which prestigious programming competition do DIU CSE students regularly achieve top standings?',
        promptBn: 'কোন মর্যাদাপূর্ণ আন্তর্জাতিক প্রোগ্রামিং প্রতিযোগিতায় ডিআইইউ সিএসই শিক্ষার্থীরা নিয়মিত শীর্ষ স্থান অর্জন করে?',
        options: [
          { id: 'a', textEn: 'ICPC (International Collegiate Programming Contest)', textBn: 'আইসিপিসি (ICPC)' },
          { id: 'b', textEn: 'Chess Olympiad only', textBn: 'শুধু দাবা অলিম্পিয়াড' },
          { id: 'c', textEn: 'Cooking competition', textBn: 'রান্না প্রতিযোগিতা' },
          { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
        ],
        correctOptionId: 'a',
        explanationEn: 'DIU is widely recognized as a powerhouse in competitive programming, regularly qualifying for national and regional ICPC championships.',
        explanationBn: 'ডিআইইউ সিএসই নিয়মিত আইসিপিসি (ICPC) প্রোগ্রামিং প্রতিযোগিতায় দেশ সেরা ফলাফল অর্জন করে।',
      },
      {
        id: 'cse_q5',
        promptEn: 'What is the primary accreditation board that evaluates and recognizes DIU CSE degree in Bangladesh?',
        promptBn: 'বাংলাদেশে ডিআইইউ সিএসই ডিগ্রির গুণমান যাচাই ও অ্যাক্রিডিটেশন প্রদানকারী প্রধান বোর্ড কোনটি?',
        options: [
          { id: 'a', textEn: 'BAETE / Institution of Engineers, Bangladesh (IEB)', textBn: 'বিএইটিই / ইঞ্জিনিয়ার্স ইনস্টিটিউশন, বাংলাদেশ (IEB)' },
          { id: 'b', textEn: 'Bangladesh Cricket Board', textBn: 'বাংলাদেশ ক্রিকেট বোর্ড' },
          { id: 'c', textEn: 'Traffic Police Authority', textBn: 'ট্রাফিক পুলিশ কর্তৃপক্ষ' },
          { id: 'd', textEn: 'Railway Board', textBn: 'রেলওয়ে বোর্ড' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The CSE program is accredited by the Board of Accreditation for Engineering and Technical Education (BAETE) under IEB.',
        explanationBn: 'ডিআইইউ সিএসই ডিগ্রি ইঞ্জিনিয়ার্স ইনস্টিটিউশন, বাংলাদেশ (IEB)-এর বিএইটিই বোর্ড কর্তৃক স্বীকৃত।',
      },
    ],
  },
  dept_bba: {
    id: 'dept_bba',
    code: 'BBA',
    name: 'Department of Business Administration',
    nameBn: 'ব্যবসা প্রশাসন বিভাগ',
    color: '#F59E0B',
    icon: '📈',
    head: 'Prof. Dr. Mohammed Masum Iqbal',
    headTitle: 'Dean & Head of Department',
    degree: 'Bachelor of Business Administration (BBA)',
    credits: 130,
    location: 'Administrative Building, Daffodil Smart City',
    url: 'https://daffodilvarsity.edu.bd/department/bba',
    cards: [
      {
        title: '1. Department Introduction & Overview',
        subtitle: 'Fostering Entrepreneurship, Leadership & Global Business',
        content: [
          'The Department of Business Administration is renowned for incubating business leaders, startup founders, and financial analysts in South Asia.',
          'DIU BBA integrates practical enterprise labs, case-study methodologies, and digital fintech simulations into the curriculum.',
        ],
      },
      {
        title: '2. Department Head & Faculty Information',
        subtitle: 'Distinguished Scholars & Industry Consultants',
        content: [
          'Headed by Prof. Dr. Mohammed Masum Iqbal, a recognized authority in entrepreneurship, international business strategy, and marketing management.',
          'Supported by faculty consultants who actively advise national corporations, banks, and regulatory bodies.',
        ],
      },
      {
        title: '3. Academic Programs & Specializations',
        subtitle: '130 Credits with 6 Major Concentrations',
        content: [
          'Major Specializations: Finance & Banking, Marketing & Digital Commerce, Human Resource Management (HRM), Accounting, Supply Chain Management, and Business Analytics.',
        ],
      },
      {
        title: '4. Achievements & Startup Incubators',
        subtitle: 'National Business Plan Champions & Venture Capital',
        content: [
          'DIU BBA students have created over 100+ running commercial enterprises through the Daffodil Business Incubator (DBI).',
          'Champions in national case competitions including Hult Prize, Battle of Minds, and Brandwitz.',
        ],
      },
      {
        title: '5. Labs & Practical Business Opportunities',
        subtitle: 'BBA Innovation Lab & Consumer Behavior Center',
        content: [
          'Facilities: BBA Innovation Lab, Consumer Research Lab, and Business Intelligence Computer Lab with SPSS and Tableau.',
          'DIU Business & Education Club actively bridges corporate internships with top multinationals (Unilever, BAT, Grameenphone).',
        ],
      },
    ],
    questions: [
      {
        id: 'bba_q1',
        promptEn: 'How many total credits comprise the Bachelor of Business Administration (BBA) at DIU?',
        promptBn: 'ডিআইইউতে বিবিএ প্রোগ্রামে মোট কত ক্রেডিট রয়েছে?',
        options: [
          { id: 'a', textEn: '130 Credits', textBn: '১৩০ ক্রেডিট' },
          { id: 'b', textEn: '180 Credits', textBn: '১৮০ ক্রেডিট' },
          { id: 'c', textEn: '50 Credits', textBn: '৫০ ক্রেডিট' },
          { id: 'd', textEn: '250 Credits', textBn: '২৫০ ক্রেডিট' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The DIU BBA curriculum requires 130 credits spanning core foundation, major concentrations, and an internship thesis.',
        explanationBn: 'ডিআইইউ বিবিএ ডিগ্রির জন্য মোট ১৩০ ক্রেডিট সম্পন্ন করতে হয়।',
      },
      {
        id: 'bba_q2',
        promptEn: 'Which internal incubator helps DIU BBA students fund and launch commercial startups?',
        promptBn: 'ডিআইইউর কোন ইনকিউবেটর শিক্ষার্থীদের নিজস্ব স্টার্টআপ ব্যবসা শুরু ও ফান্ডিংয়ে সহায়তা করে?',
        options: [
          { id: 'a', textEn: 'Daffodil Business Incubator (DBI)', textBn: 'ড্যাফোডিল বিজনেস ইনকিউবেটর (DBI)' },
          { id: 'b', textEn: 'Old Library Warehouse', textBn: 'পুরাতন লাইব্রেরি গোডাউন' },
          { id: 'c', textEn: 'Campus Cafeteria Cash Counter', textBn: 'ক্যাফেটেরিয়ার ক্যাশ কাউন্টার' },
          { id: 'd', textEn: 'Security Guard Post', textBn: 'সিকিউরিটি গার্ড পোস্ট' },
        ],
        correctOptionId: 'a',
        explanationEn: 'Daffodil Business Incubator (DBI) provides seed capital, office space, and mentorship to student entrepreneurs.',
        explanationBn: 'ড্যাফোডিল বিজনেস ইনকিউবেটর (DBI) শিক্ষার্থীদের প্রাথমিক পুঁজি ও মেন্টরশিপ দিয়ে সফল উদ্যোক্তা হতে সাহায্য করে।',
      },
      {
        id: 'bba_q3',
        promptEn: 'Which analytical software tools are mastered in the BBA Business Analytics Lab?',
        promptBn: 'বিবিএ বিজনেস অ্যানালিটিক্স ল্যাবে কোন সফটওয়্যার টুলস শেখানো হয়?',
        options: [
          { id: 'a', textEn: 'SPSS, Tableau, ERP Systems, and Excel Analytics', textBn: 'এসপিএসএস, ট্যাবলো, ইআরপি ও এক্সেল অ্যানালিটিক্স' },
          { id: 'b', textEn: 'Video game cheats only', textBn: 'ভিডিও গেম চিট কোড' },
          { id: 'c', textEn: 'Media player skins', textBn: 'মিডিয়া প্লেয়ার স্কিন' },
          { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
        ],
        correctOptionId: 'a',
        explanationEn: 'Students utilize enterprise-grade business intelligence suites like SPSS, Tableau, and ERP packages for market analytics.',
        explanationBn: 'শিক্ষার্থীরা তথ্যভিত্তিক ব্যবসায়িক সিদ্ধান্তের জন্য এসপিএসএস, ট্যাবলো ও ইআরপি সিস্টেম ব্যবহার করে।',
      },
      {
        id: 'bba_q4',
        promptEn: 'Which major international social enterprise competition has DIU BBA students actively excelled in?',
        promptBn: 'কোন আন্তর্জাতিক সোশ্যাল এন্টারপ্রাইজ প্রতিযোগিতায় ডিআইইউ বিবিএ শিক্ষার্থীরা নিয়মিত চমক দেখায়?',
        options: [
          { id: 'a', textEn: 'The Hult Prize', textBn: 'দ্য হাল্ট প্রাইজ (Hult Prize)' },
          { id: 'b', textEn: 'World Cup Penalty Shootout', textBn: 'বিশ্বকাপ পেনাল্টি শুটআউট' },
          { id: 'c', textEn: 'Swimming relay contest', textBn: 'সাঁতার রিলে প্রতিযোগিতা' },
          { id: 'd', textEn: 'Street car racing', textBn: 'স্ট্রিট কার রেসিং' },
        ],
        correctOptionId: 'a',
        explanationEn: 'DIU hosts one of the largest on-campus Hult Prize programs, advancing student startup teams to global regional summits.',
        explanationBn: 'ডিআইইউ হাল্ট প্রাইজ (Hult Prize) প্রতিযোগিতায় অত্যন্ত সফলভাবে বৈশ্বিক সামিটে অংশগ্রহণ করে।',
      },
      {
        id: 'bba_q5',
        promptEn: 'Which concentration is NOT a recognized major in the DIU BBA program?',
        promptBn: 'নিচের কোনটি ডিআইইউ বিবিএ প্রোগ্রামের অনুমোদিত মেজর বিষয় নয়?',
        options: [
          { id: 'a', textEn: 'Astrology and Fortune Telling', textBn: 'জ্যোতিষশাস্ত্র ও হাত দেখা' },
          { id: 'b', textEn: 'Finance and Banking', textBn: 'ফিন্যান্স অ্যান্ড ব্যাংকিং' },
          { id: 'c', textEn: 'Marketing & Digital Commerce', textBn: 'মার্কেটিং অ্যান্ড ডিজিটাল কমার্স' },
          { id: 'd', textEn: 'Supply Chain Management', textBn: 'সাপ্লাই চেইন ম্যানেজমেন্ট' },
        ],
        correctOptionId: 'a',
        explanationEn: 'DIU BBA majors focus on rigorous business disciplines like Finance, Marketing, HRM, SCM, and Accounting.',
        explanationBn: 'বিবিএ বিভাগে ফিন্যান্স, মার্কেটিং, এইচআরএম ও সাপ্লাই চেইনের মতো আধুনিক ব্যবসায়িক মেজর বিষয় পড়ানো হয়।',
      },
    ],
  },
  dept_eee: {
    id: 'dept_eee',
    code: 'EEE',
    name: 'Department of Electrical & Electronic Engineering',
    nameBn: 'ইলেকট্রিক্যাল অ্যান্ড ইলেকট্রনিক ইঞ্জিনিয়ারিং বিভাগ',
    color: '#06B6D4',
    icon: '⚡',
    head: 'Prof. Dr. Md. Shahid Ullah',
    headTitle: 'Professor & Head of Department',
    degree: 'B.Sc. in Electrical & Electronic Engineering (IEB Accredited)',
    credits: 144,
    location: 'EEE Building, Daffodil Smart City',
    url: 'https://daffodilvarsity.edu.bd/department/eee',
    cards: [
      {
        title: '1. Department Introduction & Overview',
        subtitle: 'Powering Clean Energy, Electronics & Automation',
        content: [
          'The Department of EEE focuses on power generation, renewable solar energy, telecommunications, VLSI chip design, and industrial robotics.',
        ],
      },
      {
        title: '2. Faculty & Research Facilities',
        subtitle: 'Senior Electrical Engineers & Green Energy Pioneers',
        content: [
          'Led by Prof. Dr. Md. Shahid Ullah and experienced researchers specializing in Smart Micro-Grids and Nano-Electronics.',
        ],
      },
      {
        title: '3. Academic Programs & Specialization',
        subtitle: '144 Credits Focused on 4 Core Tracks',
        content: [
          'Specialization Tracks: Power Systems & Renewable Energy, Electronics & VLSI Design, Telecommunications, and Control & Robotics.',
        ],
      },
      {
        title: '4. Achievements & Solar Innovations',
        subtitle: 'Rooftop Solar Smart Campus Innovations',
        content: [
          'DIU EEE spearheaded the installation of the massive rooftop solar grid at Daffodil Smart City, producing clean renewable energy.',
        ],
      },
      {
        title: '5. Specialized Labs & IEEE Student Branch',
        subtitle: '5 High-Voltage & Microprocessor Labs',
        content: [
          'Facilities: Power Systems Lab, VLSI Design Lab, Microprocessor & PLC Industrial Automation Lab, Solar Energy Research Lab.',
          'IEEE DIU Student Branch is one of the most vibrant chapters in Bangladesh Section.',
        ],
      },
    ],
    questions: [
      {
        id: 'eee_q1',
        promptEn: 'How many credits are required for the B.Sc. in EEE degree at DIU?',
        promptBn: 'ডিআইইউতে ট্রিপল-ই বিভাগে বি.এসসি ডিগ্রির জন্য মোট কত ক্রেডিট সম্পন্ন করতে হয়?',
        options: [
          { id: 'a', textEn: '144 Credits', textBn: '১৪৪ ক্রেডিট' },
          { id: 'b', textEn: '110 Credits', textBn: '১১০ ক্রেডিট' },
          { id: 'c', textEn: '200 Credits', textBn: '২০০ ক্রেডিট' },
          { id: 'd', textEn: '75 Credits', textBn: '৭৫ ক্রেডিট' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The B.Sc. in Electrical & Electronic Engineering curriculum comprises 144 credit hours accredited by IEB.',
        explanationBn: 'ডিআইইউ ইইই কারিকুলামে মোট ১৪৪ ক্রেডিট রয়েছে যা আইইবি কর্তৃক স্বীকৃত।',
      },
      {
        id: 'eee_q2',
        promptEn: 'Which major clean energy project at Daffodil Smart City was spearheaded by the EEE department?',
        promptBn: 'ড্যাফোডিল স্মার্ট সিটির কোন পরিবেশবান্ধব গ্রিন এনার্জি প্রকল্পটি ইইই বিভাগের তত্ত্বাবধানে বাস্তবায়িত হয়েছে?',
        options: [
          { id: 'a', textEn: 'Rooftop Solar Smart Micro-Grid Project', textBn: 'রুফটপ সোলার স্মার্ট মাইক্রো-গ্রিড প্রকল্প' },
          { id: 'b', textEn: 'Coal-fired thermal furnace', textBn: 'কয়লা ভিত্তিক তাপচুল্লি' },
          { id: 'c', textEn: 'Diesel generator smoke stack', textBn: 'ডিজেল জেনারেটরের ধোঁয়া প্রকল্প' },
          { id: 'd', textEn: 'Kerosene lamp distribution', textBn: 'কেরোসিন বাতি বিতরণ' },
        ],
        correctOptionId: 'a',
        explanationEn: 'DIU EEE designed and monitors the expansive rooftop solar energy grid across the Smart City campus.',
        explanationBn: 'ইইই বিভাগ ক্যাম্পাসের সুবিশাল রুফটপ সোলার প্যানেল গ্রিড ডিজাইন ও মনিটর করে থাকে।',
      },
      {
        id: 'eee_q3',
        promptEn: 'Which international professional student branch is actively maintained by DIU EEE?',
        promptBn: 'কোন আন্তর্জাতিক ইঞ্জিনিয়ারিং সোসাইটির সক্রিয় স্টুডেন্ট শাখা ডিআইইউ ইইই বিভাগে রয়েছে?',
        options: [
          { id: 'a', textEn: 'IEEE DIU Student Branch', textBn: 'আইইইই (IEEE) ডিআইইউ স্টুডেন্ট ব্রাঞ্চ' },
          { id: 'b', textEn: 'Aviation Pilot Union', textBn: 'এভিয়েশন পাইলট ইউনিয়ন' },
          { id: 'c', textEn: 'Fisheries Society', textBn: 'মৎস্যচাষ সমিতি' },
          { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The IEEE DIU Student Branch regularly organizes international conferences, symposiums, and robotics workshops.',
        explanationBn: 'আইইইই ডিআইইউ স্টুডেন্ট ব্রাঞ্চ আন্তর্জাতিক সম্মেলন ও রোবোটিক্স কর্মশালার আয়োজন করে।',
      },
      {
        id: 'eee_q4',
        promptEn: 'Which lab at DIU EEE specializes in FPGA boards and integrated circuit design?',
        promptBn: 'ডিআইইউ ইইই বিভাগের কোন ল্যাবরেটরিতে এফপিজিএ ও ইন্টিগ্রেটেড সার্কিট (IC) চিপ ডিজাইন শেখানো হয়?',
        options: [
          { id: 'a', textEn: 'VLSI & Communication Engineering Lab', textBn: 'ভিএলএসআই (VLSI) ও কমিউনিকেশন ল্যাব' },
          { id: 'b', textEn: 'Carpentry Wood Workshop', textBn: 'কাঠমিস্ত্রি কর্মশালা' },
          { id: 'c', textEn: 'Greenhouse plant shed', textBn: 'গ্রিনহাউস নার্সারি' },
          { id: 'd', textEn: 'Swimming pool filter room', textBn: 'সুইমিং পুল ফিল্টার রুম' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The VLSI Lab provides advanced EDA software and FPGA hardware kits for microchip circuit design.',
        explanationBn: 'ভিএলএসআই ল্যাবে মাইক্রোচিপ ও আধুনিক সার্কিট ডিজাইনের জন্য বিশেষায়িত সফটওয়্যার ও হার্ডওয়্যার রয়েছে।',
      },
      {
        id: 'eee_q5',
        promptEn: 'What hardware controllers are learned in the Industrial Automation Lab of EEE?',
        promptBn: 'ইইই বিভাগের ইন্ডাস্ট্রিয়াল অটোমেশন ল্যাবে কোন হার্ডওয়্যার কন্ট্রোলার শেখানো হয়?',
        options: [
          { id: 'a', textEn: 'PLC (Programmable Logic Controllers) & Microcontrollers', textBn: 'পিএলসি (PLC) ও মাইক্রোকন্ট্রোলার' },
          { id: 'b', textEn: 'Manual hand calculators only', textBn: 'শুধুমাত্র সাধারণ হাত ক্যালকুলেটর' },
          { id: 'c', textEn: 'Mechanical abacus beads', textBn: 'কাঠের অ্যাবাকাস' },
          { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
        ],
        correctOptionId: 'a',
        explanationEn: 'PLC systems and microcontrollers prepare graduates for modern industrial robotics and manufacturing plant automation.',
        explanationBn: 'পিএলসি ও মাইক্রোকন্ট্রোলার শিক্ষার্থীদের ইন্ডাস্ট্রিয়াল অটোমেশন ও রোবোটিক্সে দক্ষ করে তোলে।',
      },
    ],
  },
  dept_nfe: {
    id: 'dept_nfe',
    code: 'NFE',
    name: 'Department of Nutrition & Food Engineering',
    nameBn: 'নিউট্রিশন অ্যান্ড ফুড ইঞ্জিনিয়ারিং বিভাগ',
    color: '#84CC16',
    icon: '🥗',
    head: 'Prof. Dr. Md. Bellal Hossain',
    headTitle: 'Professor & Head of Department',
    degree: 'B.Sc. in Nutrition & Food Engineering',
    credits: 144,
    location: 'Academic Building 1 (AB1), Daffodil Smart City',
    url: 'https://daffodilvarsity.edu.bd/department/nfe',
    cards: [
      {
        title: '1. Department Introduction & Overview',
        subtitle: 'Food Safety, Clinical Nutrition & Food Processing',
        content: [
          'The Department of NFE is a pioneering multidisciplinary department bridging nutritional biochemistry, food processing engineering, and public health.',
        ],
      },
      {
        title: '2. Faculty & Academic Leadership',
        subtitle: 'Distinguished Food Scientists & Dieticians',
        content: [
          'Led by Prof. Dr. Md. Bellal Hossain with food microbiologists, chemical engineers, and clinical nutritionists.',
        ],
      },
      {
        title: '3. Academic Programs & Curriculum',
        subtitle: '144 Credits in Food Technology & Clinical Nutrition',
        content: [
          'B.Sc. in NFE covers Food Chemistry, Quality Assurance (HACCP/ISO 22000), Pilot Plant Processing, and Clinical Dietetics.',
        ],
      },
      {
        title: '4. Achievements & Industry Placements',
        subtitle: 'Leading Multi-Billion Food Processing Sector',
        content: [
          'Graduates work as Quality Assurance Officers, Nutrition Specialists, and Food Plant Managers at PRAN-RFL, Square Food, Nestlé, and Akij.',
        ],
      },
      {
        title: '5. Specialized Labs & Food Pilot Plant',
        subtitle: '4 Specialized Analytical & Processing Labs',
        content: [
          'Facilities: Food Processing Pilot Plant, Food Microbiology Lab, Food Analytical Lab, and Nutritional Assessment & Diet Counseling Center.',
        ],
      },
    ],
    questions: [
      {
        id: 'nfe_q1',
        promptEn: 'What major food safety standard is comprehensively taught in DIU NFE quality assurance courses?',
        promptBn: 'ডিআইইউ এনএফই বিভাগে খাদ্য নিরাপত্তা ও মান নিয়ন্ত্রণে কোন আন্তর্জাতিক স্ট্যান্ডার্ড পড়ানো হয়?',
        options: [
          { id: 'a', textEn: 'HACCP & ISO 22000 Food Safety Standards', textBn: 'এইচএসিসিপি (HACCP) ও আইএসও ২২০০০' },
          { id: 'b', textEn: 'Building brick construction code', textBn: 'ইট তৈরির কনস্ট্রাকশন কোড' },
          { id: 'c', textEn: 'Car engine repair standard', textBn: 'গাড়ির ইঞ্জিন মেরামতের কোড' },
          { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
        ],
        correctOptionId: 'a',
        explanationEn: 'HACCP and ISO 22000 are essential global food safety standards ensuring contamination-free consumer food products.',
        explanationBn: 'খাদ্য উৎপাদনে আন্তর্জাতিক মান নিশ্চিত করার জন্য এইচএসিসিপি ও আইএসও ২২০০০ স্ট্যান্ডার্ড পড়ানো হয়।',
      },
      {
        id: 'nfe_q2',
        promptEn: 'Which practical facility allows NFE students to perform pasteurization, dehydration, and packaging experiments?',
        promptBn: 'এনএফই শিক্ষার্থীরা কোন গবেষণাগারে খাদ্য প্রক্রিয়াজাতকরণ ও প্যাকেজিংয়ের ব্যবহারিক কাজ সম্পন্ন করে?',
        options: [
          { id: 'a', textEn: 'Food Processing Pilot Plant', textBn: 'ফুড প্রসেসিং পাইলট প্ল্যান্ট' },
          { id: 'b', textEn: 'Campus Bus Garage', textBn: 'ক্যাম্পাস বাস গ্যারেজ' },
          { id: 'c', textEn: 'Lawn Tennis Court', textBn: 'লন টেনিস কোর্ট' },
          { id: 'd', textEn: 'Security gate', textBn: 'নিরাপত্তা ফটক' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The Food Processing Pilot Plant is a miniature industrial factory setting equipped for food preservation and packaging.',
        explanationBn: 'ফুড প্রসেসিং পাইলট প্ল্যান্টে শিক্ষার্থীরা সরাসরি শিল্প কারখানার মতো খাদ্য তৈরি ও সংরক্ষণ শেখে।',
      },
      {
        id: 'nfe_q3',
        promptEn: 'In which campus building is the Department of NFE situated?',
        promptBn: 'ড্যাফোডিল স্মার্ট সিটিতে এনএফই বিভাগ কোন ভবনে অবস্থিত?',
        options: [
          { id: 'a', textEn: 'Academic Building 1 (AB1)', textBn: 'একাডেমিক ভবন ১ (AB1)' },
          { id: 'b', textEn: 'Sports Stadium Bleachers', textBn: 'স্টেডিয়ামের গ্যালারির নিচে' },
          { id: 'c', textEn: 'Birulia Lake Island', textBn: 'বিরুলিয়া লেকের দ্বীপে' },
          { id: 'd', textEn: 'Bicycle parking lot', textBn: 'সাইকেল পার্কিংয়ে' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The Department of NFE and its analytical microbiology laboratories are located in Academic Building 1 (AB1).',
        explanationBn: 'এনএফই বিভাগ ও এর ল্যাবরেটরিগুলো একাডেমিক ভবন ১ (AB1)-এ অবস্থিত।',
      },
      {
        id: 'nfe_q4',
        promptEn: 'What top food & beverage conglomerates employ DIU NFE graduates as Quality Assurance Managers?',
        promptBn: 'বাংলাদেশের কোন শীর্ষ খাদ্য উৎপাদনকারী প্রতিষ্ঠানগুলোতে এনএফই গ্র্যাজুয়েটরা কিউএ অফিসার হিসেবে নিয়োজিত?',
        options: [
          { id: 'a', textEn: 'PRAN-RFL, Square Food, Nestlé, Akij Food', textBn: 'প্রাণ-আরএফএল, স্কয়ার ফুড, নেসলে, আকিজ ফুড' },
          { id: 'b', textEn: 'Used bookstore only', textBn: 'পুরাতন বইয়ের দোকান' },
          { id: 'c', textEn: 'None, graduates are not employed', textBn: 'কোনো প্রতিষ্ঠানে নেই' },
          { id: 'd', textEn: 'Bicycle tire shops', textBn: 'সাইকেল টায়ারের দোকানে' },
        ],
        correctOptionId: 'a',
        explanationEn: 'Graduates serve as chief food safety auditors, nutrition specialists, and factory QA leads across major FMCG giants.',
        explanationBn: 'এনএফই বিভাগের শিক্ষার্থীরা প্রাণ, স্কয়ার, নেসলের মতো বহুজাতিক খাদ্য কোম্পানিতে শীর্ষ পদে কর্মরত।',
      },
      {
        id: 'nfe_q5',
        promptEn: 'What vital public health role can NFE graduates pursue in hospitals and lifestyle clinics?',
        promptBn: 'এনএফই গ্র্যাজুয়েটরা হাসপাতাল ও ক্লিনিকে কোন স্বাস্থ্যসেবা পেশায় ক্যারিয়ার গড়ে তুলতে পারেন?',
        options: [
          { id: 'a', textEn: 'Clinical Dietitian & Nutritionist', textBn: 'ক্লিনিক্যাল ডায়েটিশিয়ান ও পুষ্টিবিদ' },
          { id: 'b', textEn: 'Airliner Pilot', textBn: 'বিমান চালক' },
          { id: 'c', textEn: 'Mechanical Welder', textBn: 'ওয়েল্ডিং মিস্ত্রি' },
          { id: 'd', textEn: 'Submarine Navigator', textBn: 'সাবমেরিন চালক' },
        ],
        correctOptionId: 'a',
        explanationEn: 'NFE graduates are certified to provide clinical diet therapy, patient nutrition planning, and community health counseling.',
        explanationBn: 'এনএফই গ্র্যাজুয়েটরা হাসপাতাল ও ক্লিনিকে দক্ষ ডায়েটিশিয়ান ও ক্লিনিক্যাল পুষ্টিবিদ হিসেবে কাজ করেন।',
      },
    ],
  },
  dept_law: {
    id: 'dept_law',
    code: 'LAW',
    name: 'Department of Law',
    nameBn: 'আইন বিভাগ',
    color: '#EF4444',
    icon: '⚖️',
    head: 'Prof. Dr. Farhana Helal Mehtab',
    headTitle: 'Professor & Associate Dean',
    degree: 'Bachelor of Laws (LL.B. Hons) - Bangladesh Bar Council Recognized',
    credits: 136,
    location: 'Moot Court Complex, Knowledge Tower',
    url: 'https://daffodilvarsity.edu.bd/department/law',
    cards: [
      {
        title: '1. Department Introduction & Overview',
        subtitle: 'Advocacy, Human Rights & Constitutional Justice',
        content: [
          'The Department of Law at DIU trains ethical advocates, judges, corporate legal advisors, and human rights defenders.',
        ],
      },
      {
        title: '2. Faculty & Judicial Mentorship',
        subtitle: 'Distinguished Jurists & Supreme Court Advocates',
        content: [
          'Guided by Prof. Dr. Farhana Helal Mehtab and former judges, offering rigorous legal advocacy training.',
        ],
      },
      {
        title: '3. Academic Programs & Curriculum',
        subtitle: '136 Credits Approved by Bangladesh Bar Council',
        content: [
          'LL.B. (Hons) and LL.M. curricula covering Constitutional Law, Criminal Law, Cyber Law, International Trade Law, and Human Rights.',
        ],
      },
      {
        title: '4. Achievements & National Moot Court Championships',
        subtitle: 'Championship Trophies in Philip C. Jessup Moot Court',
        content: [
          'DIU Law Mooting teams consistently represent Bangladesh in international rounds of the prestigious Philip C. Jessup International Law Moot Court.',
        ],
      },
      {
        title: '5. Moot Court Complex & Legal Clinic',
        subtitle: 'Full-Scale Simulated Courtroom & Free Legal Aid Clinic',
        content: [
          'Facilities: State-of-the-art DIU Moot Court Room replicating the High Court Division, and Human Rights Legal Aid Clinic serving the local community.',
        ],
      },
    ],
    questions: [
      {
        id: 'law_q1',
        promptEn: 'What is the full-scale simulated judicial facility used by DIU Law students for trial advocacy?',
        promptBn: 'আইন বিভাগের শিক্ষার্থীরা ট্রায়াল ওকালতির ব্যবহারিক অনুশীলনের জন্য কোন বিশেষ সুবিধা ব্যবহার করে?',
        options: [
          { id: 'a', textEn: 'DIU Moot Court Room', textBn: 'ডিআইইউ মুট কোর্ট রুম' },
          { id: 'b', textEn: 'Cricket field commentary box', textBn: 'ক্রিকেট মাঠের কমেন্ট্রি বক্স' },
          { id: 'c', textEn: 'Cafeteria food counter', textBn: 'ক্যাফেটেরিয়ার ফুড কাউন্টার' },
          { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The DIU Moot Court Room is a full-scale replica courtroom where students practice courtroom etiquette, evidence presentation, and oral arguments.',
        explanationBn: 'মুট কোর্ট রুম হলো হাইকোর্টের মতো একটি কৃত্রিম আদালত যেখানে শিক্ষার্থীরা সরাসরি মামলা পরিচালনার অনুশীলন করে।',
      },
      {
        id: 'law_q2',
        promptEn: 'Which regulatory council in Bangladesh recognizes and accredits the DIU LL.B. (Hons) degree for legal practice?',
        promptBn: 'বাংলাদেশে আইন পেশায় সনদের জন্য ডিআইইউ এলএল.বি ডিগ্রি কোন কাউন্সিল কর্তৃক স্বীকৃত?',
        options: [
          { id: 'a', textEn: 'Bangladesh Bar Council', textBn: 'বাংলাদেশ বার কাউন্সিল' },
          { id: 'b', textEn: 'Football Federation', textBn: 'ফুটবল ফেডারেশন' },
          { id: 'c', textEn: 'Film Censor Board', textBn: 'চলচ্চিত্র সেন্সর বোর্ড' },
          { id: 'd', textEn: 'Post Office Authority', textBn: 'ডাক বিভাগ' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The Bangladesh Bar Council regulates legal education and administers the enrollment examination for advocates.',
        explanationBn: 'ডিআইইউর আইন ডিগ্রি বাংলাদেশ বার কাউন্সিল কর্তৃক সম্পূর্ণভাবে স্বীকৃত।',
      },
      {
        id: 'law_q3',
        promptEn: 'What is the total credit requirement for the Bachelor of Laws (LL.B. Hons) degree at DIU?',
        promptBn: 'ডিআইইউতে এলএল.বি (অনার্স) ডিগ্রির জন্য মোট কত ক্রেডিট সম্পন্ন করতে হয়?',
        options: [
          { id: 'a', textEn: '136 Credits', textBn: '১৩৬ ক্রেডিট' },
          { id: 'b', textEn: '80 Credits', textBn: '৮০ ক্রেডিট' },
          { id: 'c', textEn: '240 Credits', textBn: '২৪০ ক্রেডিট' },
          { id: 'd', textEn: '50 Credits', textBn: '৫০ ক্রেডিট' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The 4-year LL.B. (Hons) program consists of 136 credit hours encompassing statutory codes and practical court trials.',
        explanationBn: 'ডিআইইউ এলএল.বি (অনার্স) প্রোগ্রামে মোট ১৩৬ ক্রেডিট সম্পন্ন করতে হয়।',
      },
      {
        id: 'law_q4',
        promptEn: 'Which world-renowned international moot court competition does DIU Law actively compete in?',
        promptBn: 'বিশ্বের কোন খ্যাতনামা আন্তর্জাতিক মুট কোর্ট প্রতিযোগিতায় ডিআইইউ আইন বিভাগ নিয়মিত অংশ নেয়?',
        options: [
          { id: 'a', textEn: 'Philip C. Jessup International Law Moot Court', textBn: 'ফিলিপ সি. জেসাপ আন্তর্জাতিক মুট কোর্ট প্রতিযোগিতা' },
          { id: 'b', textEn: 'World wrestling entertainment', textBn: 'কুস্তি প্রতিযোগিতা' },
          { id: 'c', textEn: 'Car race championship', textBn: 'কার রেস চ্যাম্পিয়নশিপ' },
          { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The Philip C. Jessup Moot Court is the oldest and largest international moot court competition in the world.',
        explanationBn: 'ফিলিপ সি. জেসাপ বিশ্বের অন্যতম প্রাচীন ও মর্যাদাপূর্ণ আন্তর্জাতিক আইন প্রতিযোগিতা।',
      },
      {
        id: 'law_q5',
        promptEn: 'What community legal service is operated by the Department of Law at DIU?',
        promptBn: 'ডিআইইউ আইন বিভাগ স্থানীয় সাধারণ মানুষের জন্য কোন সমাজকল্যাণমূলক আইনি সেবা পরিচালনা করে?',
        options: [
          { id: 'a', textEn: 'Free Legal Aid & Human Rights Clinic', textBn: 'বিনামূল্যে আইনি সহায়তা ও মানবাধিকার ক্লিনিক' },
          { id: 'b', textEn: 'Car repair garage', textBn: 'গাড়ি মেরামতের গ্যারেজ' },
          { id: 'c', textEn: 'Cinema hall ticket booth', textBn: 'সিনেমা হলের টিকিট কাউন্টার' },
          { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The DIU Legal Aid Clinic provides pro-bono legal counseling to underserved communities while giving students clinical legal education.',
        explanationBn: 'ডিআইইউ লিগ্যাল এইড ক্লিনিক সাধারণ সুবিধাবঞ্চিত মানুষদের বিনামূল্যে আইনি পরামর্শ ও সেবা প্রদান করে।',
      },
    ],
  },
  dept_pharm: {
    id: 'dept_pharm',
    code: 'PHARM',
    name: 'Department of Pharmacy',
    nameBn: 'ফার্মেসি বিভাগ',
    color: '#14B8A6',
    icon: '💊',
    head: 'Prof. Dr. Muniruddin Ahmed',
    headTitle: 'Professor & Head of Department',
    degree: 'Bachelor of Pharmacy (B.Pharm Professional) - PCB Accredited',
    credits: 160,
    location: 'Inspiration Building, Daffodil Smart City',
    url: 'https://daffodilvarsity.edu.bd/department/pharmacy',
    cards: [
      {
        title: '1. Department Introduction & Overview',
        subtitle: 'Pharmaceutical Formulation, Drug Discovery & Clinical Therapeutics',
        content: [
          'The Department of Pharmacy is recognized by the Pharmacy Council of Bangladesh (PCB). Students graduate with an A-Grade Pharmacist registration enabling clinical practice and industrial drug manufacturing.',
        ],
      },
      {
        title: '2. Faculty & Pharmaceutical Research',
        subtitle: 'Distinguished Medicinal Chemists & Pharmacologists',
        content: [
          'Headed by celebrated pharmacologist Prof. Dr. Muniruddin Ahmed alongside professors with international postdoctoral research experience.',
        ],
      },
      {
        title: '3. Academic Programs & PCB Standards',
        subtitle: 'Rigorous 160-Credit Professional Degree',
        content: [
          'B.Pharm Professional spans 160 credit hours across 8 semesters, covering Pharmacology, Biopharmaceutics, Pharmacokinetics, Medicinal Chemistry, and Hospital Pharmacy.',
        ],
      },
      {
        title: '4. Achievements & Pharmaceutical Sector Placements',
        subtitle: 'Backbone of Bangladesh’s $3B Pharmaceutical Export Sector',
        content: [
          'Alumni hold senior R&D and Production managerial positions at Square Pharmaceuticals, Incepta, Beximco, Renata, and leading global drug regulators.',
        ],
      },
      {
        title: '5. Specialized Labs & Cleanrooms',
        subtitle: '5 World-Class Synthesis & Animal Research Labs',
        content: [
          'Facilities: Pharmaceutical Technology & Formulation Lab (Inspiration Bldg 606), Medicinal Chemistry Lab (703), Pharmacology & Animal House (701), and HPLC Spectroscopy Lab.',
        ],
      },
    ],
    questions: [
      {
        id: 'pharm_q1',
        promptEn: 'Which national regulatory body accredits the B.Pharm Professional degree at DIU?',
        promptBn: 'ডিআইইউতে বি.ফার্ম প্রফেশনাল ডিগ্রি কোন জাতীয় কাউন্সিল কর্তৃক অনুমোদিত ও অ্যাক্রিডিটেড?',
        options: [
          { id: 'a', textEn: 'Pharmacy Council of Bangladesh (PCB)', textBn: 'ফার্মেসি কাউন্সিল অব বাংলাদেশ (PCB)' },
          { id: 'b', textEn: 'Textile Mills Association', textBn: 'টেক্সটাইল মিলস অ্যাসোসিয়েশন' },
          { id: 'c', textEn: 'Tea Board Authority', textBn: 'চা বোর্ড' },
          { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The Pharmacy Council of Bangladesh (PCB) is the sole statutory licensing and accreditation authority for pharmacists.',
        explanationBn: 'ফার্মেসি কাউন্সিল অব বাংলাদেশ (PCB) ফার্মেসি শিক্ষার মান নিয়ন্ত্রণ ও ‘এ’ গ্রেড ফার্মাসিস্ট লাইসেন্স প্রদান করে।',
      },
      {
        id: 'pharm_q2',
        promptEn: 'How many total credits comprise the professional B.Pharm degree at DIU?',
        promptBn: 'ডিআইইউতে বি.ফার্ম প্রফেশনাল কোর্সে মোট কত ক্রেডিট রয়েছে?',
        options: [
          { id: 'a', textEn: '160 Credits', textBn: '১৬০ ক্রেডিট' },
          { id: 'b', textEn: '100 Credits', textBn: '১০০ ক্রেডিট' },
          { id: 'c', textEn: '50 Credits', textBn: '৫০ ক্রেডিট' },
          { id: 'd', textEn: '250 Credits', textBn: '২৫০ ক্রেডিট' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The 4-year professional B.Pharm program requires 160 credits as mandated by the Pharmacy Council.',
        explanationBn: 'পিসিবি নির্দেশিত কারিকুলাম অনুযায়ী বি.ফার্ম প্রফেশনাল ডিগ্রিতে মোট ১৬০ ক্রেডিট সম্পন্ন করতে হয়।',
      },
      {
        id: 'pharm_q3',
        promptEn: 'Which campus building houses the Department of Pharmacy laboratories?',
        promptBn: 'ড্যাফোডিল স্মার্ট সিটির কোন ভবনে ফার্মেসি বিভাগের ল্যাবরেটরিগুলো অবস্থিত?',
        options: [
          { id: 'a', textEn: 'Inspiration Building', textBn: 'ইনস্পিরেশন ভবন (Inspiration Building)' },
          { id: 'b', textEn: 'Cricket pitch dugout', textBn: 'ক্রিকেট পিচের ডাগআউটে' },
          { id: 'c', textEn: 'Lake water fountain', textBn: 'লেকের পানির ফোয়ারায়' },
          { id: 'd', textEn: 'Security barrier post', textBn: 'নিরাপত্তা ফটকে' },
        ],
        correctOptionId: 'a',
        explanationEn: 'The pharmacy analytical laboratories, cleanrooms, and animal research house are situated in the Inspiration Building.',
        explanationBn: 'ফার্মেসি বিভাগের সর্বাধুনিক ফর্মুলেশন ও মেডিসিনাল ল্যাব ইনস্পিরেশন ভবনে অবস্থিত।',
      },
      {
        id: 'pharm_q4',
        promptEn: 'What grade of pharmacist registration license are DIU B.Pharm graduates eligible for upon graduation?',
        promptBn: 'ডিআইইউ থেকে বি.ফার্ম সম্পন্নকারী গ্র্যাজুয়েটরা ফার্মেসি কাউন্সিল থেকে কোন গ্রেডের ফার্মাসিস্ট লাইসেন্স পান?',
        options: [
          { id: 'a', textEn: 'A-Grade Pharmacist Registration', textBn: '‘এ’ গ্রেড ফার্মাসিস্ট রেজিস্ট্রেশন' },
          { id: 'b', textEn: 'Z-Grade registration only', textBn: 'জেড গ্রেড' },
          { id: 'c', textEn: 'No license is provided', textBn: 'কোনো লাইসেন্স দেওয়া হয় না' },
          { id: 'd', textEn: 'Drivers license only', textBn: 'ড্রাইভিং লাইসেন্স' },
        ],
        correctOptionId: 'a',
        explanationEn: '4-year B.Pharm graduates are recognized as "A-Grade" Pharmacists by the Pharmacy Council of Bangladesh.',
        explanationBn: '৪ বছরের স্নাতক সম্পন্নকারী ফার্মেসি শিক্ষার্থীরা সরাসরি ‘এ’ গ্রেড ফার্মাসিস্ট হিসেবে সনদ লাভ করেন।',
      },
      {
        id: 'pharm_q5',
        promptEn: 'In which pharmaceutical companies do DIU Pharmacy alumni excel in drug manufacturing and R&D?',
        promptBn: 'কোন শীর্ষস্থানীয় ওষুধ শিল্প প্রতিষ্ঠানসমূহে ডিআইইউ ফার্মেসির সাবেক শিক্ষার্থীরা সফলভাবে কর্মরত?',
        options: [
          { id: 'a', textEn: 'Square Pharmaceuticals, Incepta, Beximco, Renata', textBn: 'স্কয়ার ফার্মাসিউটিক্যালস, ইনসেপ্টা, বেক্সিমকো, রেনাটা' },
          { id: 'b', textEn: 'Vegetable bazaar stalls only', textBn: 'শুধুমাত্র কাঁচা বাজারে' },
          { id: 'c', textEn: 'None', textBn: 'কোথাও কর্মরত নেই' },
          { id: 'd', textEn: 'Used furniture shop', textBn: 'পুরাতন আসবাবপত্রের দোকানে' },
        ],
        correctOptionId: 'a',
        explanationEn: 'DIU Pharmacy graduates lead pharmaceutical manufacturing, regulatory affairs, QA/QC, and formulation research at top national and multinational drug companies.',
        explanationBn: 'ডিআইইউ ফার্মেসির গ্র্যাজুয়েটরা স্কয়ার, ইনসেপ্টা, বেক্সিমকো ও রেনাটার মতো শীর্ষ ওষুধ কোম্পানিতে প্রোডাকশন ও কিউএ লিড হিসেবে কাজ করছেন।',
      },
    ],
  },
};

export const Level3DepartmentHub: React.FC<Level3DepartmentHubProps> = ({
  node,
  user: _user,
  onComplete,
  lang,
}) => {
  const [selectedDeptKey, setSelectedDeptKey] = useState<string | null>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [inQuiz, setInQuiz] = useState<boolean>(false);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  const activeDept = selectedDeptKey ? DEPARTMENTS_DATA[selectedDeptKey] : null;

  const handleSelectDept = (key: string) => {
    soundFx.playNodeClick();
    setSelectedDeptKey(key);
    setCurrentCardIndex(0);
    setInQuiz(false);
  };

  const handleNextCard = () => {
    soundFx.playNodeClick();
    if (activeDept && currentCardIndex < activeDept.cards.length - 1) {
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
    } else {
      setSelectedDeptKey(null); // return to dept selection
    }
  };

  const currentQ = activeDept?.questions[currentQIndex];
  const userSelected = currentQ ? selectedOptions[currentQ.id] : undefined;
  const isCorrect = currentQ ? userSelected === currentQ.correctOptionId : false;

  const handleSelectOption = (optId: string) => {
    if (!currentQ || selectedOptions[currentQ.id]) return;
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
    if (activeDept && currentQIndex < activeDept.questions.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* ===================================================================== */}
      {/* STEP 1: SELECT FROM ALL 7 DEPARTMENTS                                 */}
      {/* ===================================================================== */}
      {!selectedDeptKey && (
        <div className="space-y-4 animate-fadeIn">
          <div className="border-b border-slate-800 pb-3">
            <span className="text-[10px] font-extrabold uppercase text-questLime tracking-wider">
              Level 3: Department Hub • 7 Starter Disciplines
            </span>
            <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
              {lang === 'bn' ? 'আপনার কাঙ্ক্ষিত বিভাগটি নির্বাচন করুন' : 'Select a Department to Explore (7 Disciplines)'}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              {lang === 'bn'
                ? 'যেকোনো বিভাগে ক্লিক করে তাদের ফ্যাকাল্টি, কারিকুলাম, অর্জন ও ল্যাবরেটরির ৫টি তথ্যবহুল কার্ড দেখুন:'
                : 'Click any department card below to explore its 5 sequential briefing cards, faculty, curriculum, achievements, and labs:'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {Object.values(DEPARTMENTS_DATA).map((dept) => (
              <button
                key={dept.id}
                onClick={() => handleSelectDept(dept.id)}
                className="p-3.5 rounded-game-xl bg-[#132238] hover:bg-[#1A2D48] border border-slate-700 hover:border-questLime text-left space-y-2.5 transition-all group shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{dept.icon}</span>
                    <span
                      className="px-2 py-0.5 rounded text-[11px] font-black uppercase"
                      style={{ backgroundColor: `${dept.color}25`, color: dept.color, border: `1px solid ${dept.color}50` }}
                    >
                      {dept.code}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-questLime transition-colors" />
                </div>

                <div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-100 group-hover:text-questLime transition-colors line-clamp-1">
                    {dept.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                    {dept.degree}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
                  <span>{dept.credits} Credits</span>
                  <span className="text-discoveryBlue font-semibold">5 Cards + Quiz &rarr;</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* STEP 2: 5 SEQUENTIAL CARDS FOR CHOSEN DEPARTMENT                      */}
      {/* ===================================================================== */}
      {selectedDeptKey && activeDept && !inQuiz && (
        <div className="space-y-4 animate-fadeIn">
          {/* Header & Back to Dept Grid */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <button
              onClick={() => setSelectedDeptKey(null)}
              className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'সকল বিভাগে ফেরত যান' : 'Back to 7 Departments'}</span>
            </button>
            <div className="flex items-center gap-1.5">
              {activeDept.cards.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${currentCardIndex === idx ? 'w-6 bg-questLime shadow-lime-glow-sm' : 'w-2 bg-slate-700'
                    }`}
                />
              ))}
            </div>
          </div>

          {/* Department Banner Pill */}
          <div className="p-3 rounded-game-lg bg-[#0E1A2C] border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">{activeDept.icon}</span>
              <div>
                <h3 className="text-xs sm:text-sm font-black text-slate-100">
                  {activeDept.name} ({activeDept.code})
                </h3>
                <p className="text-[10px] text-slate-400">{activeDept.location}</p>
              </div>
            </div>
            <a
              href={activeDept.url}
              target="_blank"
              rel="noreferrer noopener"
              className="text-[10px] font-bold text-discoveryBlue hover:underline flex items-center gap-1 shrink-0"
            >
              <span>Official Web</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Active Sequential Card */}
          <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-3.5">
            <div className="border-b border-slate-800 pb-2.5">
              <span className="text-[10px] font-extrabold uppercase text-questLime tracking-wider">
                Card {currentCardIndex + 1} of 5 • {activeDept.code} Focus
              </span>
              <h4 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                {activeDept.cards[currentCardIndex].title}
              </h4>
              <p className="text-xs text-discoveryBlue font-semibold mt-0.5">
                {activeDept.cards[currentCardIndex].subtitle}
              </p>
            </div>

            <div className="space-y-2 text-xs text-slate-200 leading-relaxed">
              {activeDept.cards[currentCardIndex].content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {activeDept.cards[currentCardIndex].highlight && (
              <div className="p-3 rounded-game bg-[#142E28] border border-questLime/40 text-xs text-questLime font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{activeDept.cards[currentCardIndex].highlight}</span>
              </div>
            )}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handlePrevCard}
              className="px-3.5 py-2 rounded-game bg-[#1E3148] hover:bg-[#253B56] text-xs font-bold text-slate-300 flex items-center space-x-1.5 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{currentCardIndex === 0 ? 'Change Department' : 'Previous Card'}</span>
            </button>

            <button
              onClick={handleNextCard}
              className="px-5 py-2.5 rounded-game bg-questLime hover:bg-questLime-hover text-midnight text-xs font-extrabold shadow-lime-glow flex items-center space-x-1.5 transition-transform active:scale-95"
            >
              <span>
                {currentCardIndex === activeDept.cards.length - 1
                  ? lang === 'bn' ? 'বিভাগীয় কুইজ শুরু করুন (৫টি প্রশ্ন)' : 'Start 5 Department Questions'
                  : lang === 'bn' ? 'পরবর্তী কার্ড' : 'Next Card'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* STEP 3: 5 QUESTIONS BASED ON SELECTED DEPARTMENT                      */}
      {/* ===================================================================== */}
      {selectedDeptKey && activeDept && inQuiz && currentQ && (
        <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-questLime tracking-wider">
                {activeDept.code} Department Verification Quiz
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                {lang === 'bn' ? `প্রশ্ন ${currentQIndex + 1} / ${activeDept.questions.length}` : `Question ${currentQIndex + 1} of ${activeDept.questions.length}`}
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
                  {currentQIndex === activeDept.questions.length - 1
                    ? lang === 'bn' ? 'সম্পন্ন করুন ও লেভেল ৪ আনলক করুন' : 'Complete & Unlock Level 4'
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

