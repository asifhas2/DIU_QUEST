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

interface SubLevelHallsHubProps {
  node: RoadmapNodeItem;
  user?: UserProfile | null;
  onComplete: () => void;
  onClose: () => void;
  lang: 'en' | 'bn';
}

interface HallCardData {
  cardNum: number;
  name: string;
  nameBn: string;
  category: string;
  icon: string;
  bgImage: string;
  location: string;
  intro: { en: string; bn: string };
  accommodation: { en: string; bn: string };
  amenities: { en: string; bn: string };
  eligibility: { en: string; bn: string };
  costs: { en: string; bn: string };
  payment: { en: string; bn: string };
  rules: { en: string; bn: string };
  contact: { en: string; bn: string };
}

const HALLS_CARDS: HallCardData[] = [
  {
    cardNum: 1,
    name: 'Card 1: Introduction to DIU Residential Halls',
    nameBn: 'কার্ড ১: ডিআইইউ আবাসিক হল পরিচিতি ও নীতিমালা',
    category: 'General Overview',
    icon: '🏢',
    bgImage: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80',
    location: 'Daffodil Smart City, Birulia, Savar, Dhaka',
    intro: {
      en: 'Daffodil International University provides modern, secure, and fully equipped residential facilities accommodating thousands of male and female students in a vibrant academic living community.',
      bn: 'ড্যাফোডিল স্মার্ট সিটিতে ছাত্র ও ছাত্রীদের জন্য রয়েছে সম্পূর্ণ আধুনিক, নিরাপদ এবং সার্বক্ষণিক সুযোগ-সুবিধাসম্পন্ন আবাসিক হল ব্যবস্থা।',
    },
    accommodation: {
      en: 'Multi-story architectural buildings divided into Younus Khan Scholars\' Garden (YKSG 1, 2, 3) for male students and Rowshan Ara Scholars\' Garden (RASG 1, 2) for female students.',
      bn: 'ছেলেদের জন্য ইউনূস খান স্কলার্স গার্ডেন (YKSG ১, ২, ৩) এবং মেয়েদের জন্য রওশন আরা স্কলার্স গার্ডেন (RASG ১, ২) আধুনিক বহুতল ভবন।',
    },
    amenities: {
      en: '24/7 biometric fingerprint access control, high-speed fiber Wi-Fi, round-the-clock standby generator electricity, dedicated dining hall, modern gym, and silent reading rooms.',
      bn: 'বায়োমেট্রিক ফিঙ্গারপ্রিন্ট নিরাপত্তা, ২৪ ঘণ্টা বিদ্যুৎ ও হাই-স্পিড ওয়াইফাই, নিজস্ব ডাইনিং, জিমনেসিয়াম ও রিডিং রুম।',
    },
    eligibility: {
      en: 'Open to all currently registered full-time DIU undergraduate and postgraduate students with a clean disciplinary record.',
      bn: 'বিশ্ববিদ্যালয়ের যে কোনো নিয়মিত শিক্ষার্থী হল সিটের জন্য আবেদন করতে পারেন।',
    },
    costs: {
      en: 'Subsidized student seat rent varies between ৳3,000 to ৳5,500/month depending on room type (4-bed, 3-bed, 2-bed AC/non-AC); monthly meal subscription approx. ৳3,000 - ৳3,500.',
      bn: 'রুমের ধরনভেদে সিট ভাড়া মাসিক প্রায় ৩,০০০ থেকে ৫,৫০০ টাকা এবং মাসিক খাবার খরচ প্রায় ৩,০০০ থেকে ৩,৫০০ টাকা।',
    },
    payment: {
      en: 'All payments must be made online via the DIU Student Portal or bKash/Nagad using the student\'s verified Hall ID reference.',
      bn: 'ডিআইইউ স্টুডেন্ট পোর্টাল অথবা বিকাশ/নগদের মাধ্যমে সরাসরি হল ফি পরিশোধ করা যায়।',
    },
    rules: {
      en: 'Strict evening curfew (9:00 PM on weekdays, 9:30 PM on weekends); unauthorized outside visitors prohibited; ragging results in immediate permanent expulsion.',
      bn: 'রাত ৯:০০ টার মধ্যে হলে প্রবেশ বাধ্যতামূলক; বহিরাগত অতিথি প্রবেশ নিষেধ এবং র‍্যাগিং সম্পূর্ণ নিষিদ্ধ ও বহিষ্কারযোগ্য।',
    },
    contact: {
      en: 'Provost Office, DIU Halls. Official Web: https://hall.daffodilvarsity.edu.bd | Email: hall@daffodilvarsity.edu.bd',
      bn: 'প্রভোস্ট কার্যালয়, ডিআইইউ হল। ওয়েবসাইট: https://hall.daffodilvarsity.edu.bd | ইমেইল: hall@daffodilvarsity.edu.bd',
    },
  },
  {
    cardNum: 2,
    name: 'Card 2: YKSG-1 (Younus Khan Scholars\' Garden 1)',
    nameBn: 'কার্ড ২: ওয়াইকেএসজি-১ (ছেলেদের আবাসিক হল ১)',
    category: 'Boys\' Residential Hall',
    icon: '🔑',
    bgImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    location: 'West Campus Zone, Daffodil Smart City, Birulia',
    intro: {
      en: 'The pioneering boys\' residential hall at Daffodil Smart City, offering a peaceful lakeside environment and close proximity to academic buildings.',
      bn: 'স্মার্ট সিটির মনোরম লেকের পাশে অবস্থিত ছাত্রদের প্রথম আবাসিক হল, যা একাডেমিক ভবনসমূহের সন্নিকটে অবস্থিত।',
    },
    accommodation: {
      en: 'Spacious 4-seated and 3-seated non-AC and AC study rooms; each resident is provided an individual wooden bed, personal study desk, chair, and lockable wardrobe.',
      bn: 'প্রশস্ত ৪ সিট ও ৩ সিটের এসি এবং নন-এসি রুম; প্রত্যেকের জন্য আলাদা কাঠের খাট, রিডিং টেবিল, চেয়ার ও ব্যক্তিগত আলমারি।',
    },
    amenities: {
      en: 'Central dining mess, multi-purpose common room with TV and indoor games (Table Tennis, Carrom), hot water solar heating, and automated laundry services.',
      bn: 'নিজস্ব মেস ডাইনিং, টিভি ও ইনডোর গেমসসহ কমন রুম, সোলার গরম পানি ও স্বয়ংক্রিয় লন্ড্রি সুবিধা।',
    },
    eligibility: {
      en: 'Enrolled male students; allocation prioritized by academic semester seniority and geographic home distance from campus.',
      bn: 'দূরবর্তী এলাকা থেকে আগত ছাত্রদের অগ্রাধিকার ভিত্তিতে সিট বরাদ্দ দেওয়া হয়।',
    },
    costs: {
      en: 'Seat rent: 4-seated non-AC approx. ৳3,200/month; 3-seated non-AC ৳3,800/month; refundable security deposit required at admission.',
      bn: 'সিট ভাড়া: ৪ সিটের নন-এসি মাসিক প্রায় ৩,২০০ টাকা; ৩ সিটের নন-এসি প্রায় ৩,৮০০ টাকা এবং প্রাথমিক জামানত প্রযোজ্য।',
    },
    payment: {
      en: 'Semester seat charges payable in 3 installments through the Student Portal or bKash student bill pay channel.',
      bn: 'স্টুডেন্ট পোর্টালের মাধ্যমে অথবা বিকাশের এডুকেশন ফি অপশন থেকে সরাসরি পরিশোধযোগ্য।',
    },
    rules: {
      en: 'Fingerprint check-in before 9:00 PM; silence hours observed in corridors from 11:00 PM to 6:00 AM; smoking strictly prohibited.',
      bn: 'রাত ৯:০০ টার মধ্যে বায়োমেট্রিক এন্ট্রি; রাত ১১টা থেকে করিডোরে নীরবতা পালন এবং ধূমপান সম্পূর্ণ নিষিদ্ধ।',
    },
    contact: {
      en: 'Hall Superintendent Office, YKSG-1 Ground Floor. Official Link: https://hall.daffodilvarsity.edu.bd',
      bn: 'হল সুপারিনটেনডেন্ট কার্যালয়, ওয়াইকেএসজি-১ নিচতলা। ওয়েবসাইট: https://hall.daffodilvarsity.edu.bd',
    },
  },
  {
    cardNum: 3,
    name: 'Card 3: YKSG-2 (Younus Khan Scholars\' Garden 2)',
    nameBn: 'কার্ড ৩: ওয়াইকেএসজি-২ (ছেলেদের আবাসিক হল ২)',
    category: 'Boys\' Residential Hall',
    icon: '🔑',
    bgImage: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80',
    location: 'Central Residential Sector, Daffodil Smart City',
    intro: {
      en: 'A modern multi-story residential facility featuring expansive study lounges, natural cross-ventilation, and sports court views.',
      bn: 'খেলার মাঠ ও লেকের মনোরম দৃশ্যসহ ছাত্রদের জন্য নির্মিত আধুনিক সুযোগ-সুবিধাসম্পন্ন বহুতল আবাসিক হল।',
    },
    accommodation: {
      en: 'Choice of 4-bed shared rooms, 2-bed premium shared rooms, and climate-controlled AC rooms equipped with ergonomic study stations.',
      bn: '৪ সিট ও ২ সিটের প্রিমিয়াম রুম এবং এসি রুমের ব্যবস্থা রয়েছে, যাতে রয়েছে আধুনিক রিডিং কর্নার।',
    },
    amenities: {
      en: '24/7 dedicated high-speed optical fiber LAN ports, in-house student gymnasium with weight training equipment, prayer room, and purified drinking water dispensers on every floor.',
      bn: 'প্রতি ফ্লোরে হাই-স্পিড অপটিক্যাল ফাইবার ল্যান, আধুনিক ফিটনেস জিমনেসিয়াম, নামাজ ঘর ও ফিল্টার করা খাবার পানির ব্যবস্থা।',
    },
    eligibility: {
      en: 'Undergraduate and postgraduate male students; verified active enrollment and guardian contact verification required.',
      bn: 'স্নাতক ও স্নাতকোত্তর ছাত্র এবং অভিভাবকের সম্মতিপত্র থাকা আবশ্যক।',
    },
    costs: {
      en: 'Seat rent: 4-seated ৳3,400/month; 2-seated non-AC ৳4,500/month; 2-seated AC ৳5,500/month (electricity bill as per meter).',
      bn: 'সিট ভাড়া: ৪ সিট মাসিক ৩,৪০০ টাকা; ২ সিট নন-এসি ৪,৫০০ টাকা; ২ সিট এসি ৫,৫০০ টাকা (বিদ্যুৎ বিল মিটার অনুযায়ী)।',
    },
    payment: {
      en: 'Student Portal online gateway or authorized bank booths on campus (Bank Asia, First Security Islami Bank).',
      bn: 'স্টুডেন্ট পোর্টাল গেটওয়ে অথবা ক্যাম্পাসের ব্যাংক বুথের মাধ্যমে ফি প্রদান।',
    },
    rules: {
      en: 'Biometric exit and entry logging; guests permitted only in the ground-floor reception area during visiting hours (4:00 PM – 6:30 PM).',
      bn: 'বায়োমেট্রিক হাজিরা; দর্শনার্থীরা কেবল নিচতলার রিসিপশনে বিকাল ৪:০০ থেকে সন্ধ্যা ৬:৩০ পর্যন্ত দেখা করতে পারবেন।',
    },
    contact: {
      en: 'Provost Office, YKSG-2. Website: https://hall.daffodilvarsity.edu.bd',
      bn: 'প্রভোস্ট অফিস, ওয়াইকেএসজি-২। ওয়েবসাইট: https://hall.daffodilvarsity.edu.bd',
    },
  },
  {
    cardNum: 4,
    name: 'Card 4: YKSG-3 (Younus Khan Scholars\' Garden 3)',
    nameBn: 'কার্ড ৪: ওয়াইকেএসজি-৩ (ছেলেদের আবাসিক হল ৩)',
    category: 'Boys\' Residential Hall',
    icon: '🔑',
    bgImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    location: 'North Residential Enclave, Daffodil Smart City',
    intro: {
      en: 'The newest extension of Younus Khan Scholars\' Garden, incorporating eco-friendly green architecture and smart card door locks.',
      bn: 'গ্রিন আর্কিটেকচার ও স্মার্ট কার্ড লকিং সিস্টেমযুক্ত ছেলেদের সর্বাধুনিক বর্ধিত আবাসিক হল।',
    },
    accommodation: {
      en: 'Modern ergonomic 4-bed and 3-bed suites with large windows, individual reading lamps, high-speed Ethernet ports, and attached tiled washrooms.',
      bn: 'সংযুক্ত ওয়াশরুমযুক্ত ৪ সিট ও ৩ সিটের আধুনিক রুম, রিডিং ল্যাম্প ও প্রতিটি টেবিলে হাই-স্পিড ইন্টারনেট পোর্ট।',
    },
    amenities: {
      en: 'Rooftop green study garden, sound-isolated study hall for night-owl thesis scholars, indoor table tennis, and hygienic cafeteria.',
      bn: 'ছাদে গ্রিন স্টাডি গার্ডেন, গভীর রাতে পড়াশোনার জন্য সাউন্ডপ্রুফ স্টাডি হল ও পরিচ্ছন্ন ডাইনিং মেস।',
    },
    eligibility: {
      en: 'Regular students across all faculties; online application through the DIU Hall Portal with academic transcript.',
      bn: 'অনলাইন হল পোর্টালে একাডেমিক তথ্যাদি প্রদান করে আবেদনকারী সকল নিয়মিত শিক্ষার্থী।',
    },
    costs: {
      en: 'Standard 4-bed seat rent: approx. ৳3,300/month; monthly meal charge ৳3,200 (including 3 daily nutritious meals).',
      bn: 'স্ট্যান্ডার্ড ৪ সিটের ভাড়া মাসিক প্রায় ৩,৩০০ টাকা এবং ৩ বেলার পুষ্টিকর খাবার বাবদ প্রায় ৩,২০০ টাকা।',
    },
    payment: {
      en: 'Online payment via bKash, Nagad, Visa/Mastercard through the official DIU payment gateway.',
      bn: 'বিকাশ, নগদ বা ডেবিট কার্ডের মাধ্যমে অফিশিয়াল ডিআইইউ পেমেন্ট গেটওয়েতে পরিশোধযোগ্য।',
    },
    rules: {
      en: 'Mandatory night roll-call; cooking inside personal rooms is strictly prohibited for electrical safety.',
      bn: 'প্রতি রাতে হাজিরা প্রদান বাধ্যতামূলক; বৈদ্যুতিক সুরক্ষার স্বার্থে রুমে রান্না করা সম্পূর্ণ নিষিদ্ধ।',
    },
    contact: {
      en: 'Hall Office, YKSG-3 Ground Floor. Portal: https://hall.daffodilvarsity.edu.bd',
      bn: 'হল অফিস, ওয়াইকেএসজি-৩। পোর্টাল: https://hall.daffodilvarsity.edu.bd',
    },
  },
  {
    cardNum: 5,
    name: 'Card 5: RASG-1 (Rowshan Ara Scholars\' Garden 1)',
    nameBn: 'কার্ড ৫: আরএএসজি-১ (মেয়েদের আবাসিক হল ১)',
    category: 'Girls\' Residential Hall',
    icon: '🌸',
    bgImage: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80',
    location: 'South Garden Enclave, Daffodil Smart City, Birulia',
    intro: {
      en: 'A premier residential sanctuary for female students, offering an exceptionally secure, empowering, and culturally vibrant living environment.',
      bn: 'ছাত্রীদের জন্য সম্পূর্ণ সুরক্ষিত, আত্মমর্যাদাপূর্ণ ও চমৎকার প্রাকৃতিক পরিবেশে নির্মিত প্রথম আবাসিক হল।',
    },
    accommodation: {
      en: 'Furnished 4-seated and 3-seated rooms with individual beds, reading tables, wardrobes, ceiling fans, and mosquito-netted windows.',
      bn: '৪ ও ৩ সিটের সাজানো রুম; যাতে রয়েছে প্রতিটি ছাত্রীর জন্য নিজস্ব পড়ার টেবিল, চেয়ার, খাট ও ব্যক্তিগত ওয়ার্ডরোব।',
    },
    amenities: {
      en: 'Full-time female security guards, 24/7 CCTV surveillance, internal grocery and stationery store, fitness gym, and rooftop walking track.',
      bn: 'নারী নিরাপত্তা প্রহরী, ২৪ ঘণ্টা সিসিটিভি ক্যামেরা, হলের ভেতরেই কনফেকশনারি শপ, জিম ও ছাদে হাঁটার ব্যবস্থা।',
    },
    eligibility: {
      en: 'Enrolled female students of DIU; guardian signature on the official undertaking form required during admission.',
      bn: 'ডিআইইউর নিয়মিত নারী শিক্ষার্থী এবং ভর্তির সময় অভিভাবকের লিখিত সম্মতিপত্র প্রদান বাধ্যতামূলক।',
    },
    costs: {
      en: 'Seat rent: 4-seated room approx. ৳3,200/month; 3-seated room ৳3,800/month; monthly meal cost approximately ৳3,000.',
      bn: 'সিট ভাড়া: ৪ সিট মাসিক ৩,২০০ টাকা; ৩ সিট ৩,৮০০ টাকা এবং মাসিক পুষ্টিকর মেস খাবার খরচ প্রায় ৩,০০০ টাকা।',
    },
    payment: {
      en: 'Online via the DIU Student Portal or bKash Education Fee payment channel.',
      bn: 'ডিআইইউ স্টুডেন্ট পোর্টাল অথবা বিকাশ এডুকেশন ফি চ্যানেলের মাধ্যমে সহজে পরিশোধযোগ্য।',
    },
    rules: {
      en: 'Strict 7:30 PM entry cutoff for female student safety; overnight leave requires prior written guardian email and provost approval.',
      bn: 'নিরাপত্তার স্বার্থে সন্ধ্যা ৭:৩০ টার মধ্যে প্রবেশ বাধ্যতামূলক; রাতে বাইরে থাকার জন্য অভিভাবকের অনুমতি ও প্রভোস্টের অনুমোদন আবশ্যক।',
    },
    contact: {
      en: 'Provost Office, RASG-1. Official Web: https://hall.daffodilvarsity.edu.bd',
      bn: 'প্রভোস্ট কার্যালয়, আরএএসজি-১। ওয়েবসাইট: https://hall.daffodilvarsity.edu.bd',
    },
  },
  {
    cardNum: 6,
    name: 'Card 6: RASG-2 (Rowshan Ara Scholars\' Garden 2)',
    nameBn: 'কার্ড ৬: আরএএসজি-২ (মেয়েদের আবাসিক হল ২)',
    category: 'Girls\' Residential Hall',
    icon: '🌸',
    bgImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    location: 'Lakeside Residential Sector, Daffodil Smart City',
    intro: {
      en: 'A state-of-the-art residential high-rise for female scholars featuring modern elevators, lake-facing balconies, and digital study rooms.',
      bn: 'লেকের মনোরম দৃশ্য, আধুনিক লিফট ও ডিজিটাল স্টাডি রুমসহ ছাত্রীদের জন্য নির্মিত সর্বাধুনিক বহুতল হল।',
    },
    accommodation: {
      en: '4-bed shared, 2-bed twin-sharing, and air-conditioned rooms with high-speed Wi-Fi, tiled attached washrooms, and ample natural lighting.',
      bn: '৪ সিট, ২ সিট ও শীতাতপ নিয়ন্ত্রিত (AC) রুমের সুব্যবস্থা, যাতে রয়েছে অ্যাটাচড টাইলস ওয়াশরুম ও পর্যাপ্ত আলো-বাতাস।',
    },
    amenities: {
      en: 'Multi-cuisine dining hall serving balanced meals, indoor recreation center (Badminton court, Carrom), first-aid medical dispensary, and silent library.',
      bn: 'পুষ্টিকর ডাইনিং হল, ইনডোর ব্যাডমিন্টন কোর্ট, জরুরি প্রাথমিক চিকিৎসা বুথ এবং নীরব স্টাডি লাইব্রেরি।',
    },
    eligibility: {
      en: 'Enrolled female students across all departments; merit and distance criteria applied during seat distribution.',
      bn: 'সকল বিভাগের নিয়মিত ছাত্রীদের জন্য উন্মুক্ত; মেধা ও দূরত্বের ভিত্তিতে সিট বরাদ্দ করা হয়।',
    },
    costs: {
      en: 'Seat rent: 4-seated ৳3,400/month; 2-seated non-AC ৳4,500/month; 2-seated AC ৳5,500/month (metered electricity).',
      bn: 'সিট ভাড়া: ৪ সিট ৩,৪০০ টাকা; ২ সিট নন-এসি ৪,৫০০ টাকা; ২ সিট এসি ৫,৫০০ টাকা (মিটার অনুযায়ী বিদ্যুৎ বিল)।',
    },
    payment: {
      en: 'Student Portal online gateway or direct bKash/Nagad digital merchant transactions.',
      bn: 'স্টুডেন্ট পোর্টাল অথবা বিকাশ/নগদ ডিজিটাল পেমেন্টের মাধ্যমে সরাসরি পরিশোধ।',
    },
    rules: {
      en: 'Biometric fingerprint check-in; 7:30 PM gate closure; only registered guardians listed in admission documents may visit during designated hours.',
      bn: 'বায়োমেট্রিক হাজিরা; রাত ৭:৩০ টায় প্রধান গেট বন্ধ; শুধুমাত্র নথিতে উল্লিখিত অনুমোদিত অভিভাবকগণ ভিজিট করতে পারবেন।',
    },
    contact: {
      en: 'Provost Office, RASG-2 Ground Floor. Official Link: https://hall.daffodilvarsity.edu.bd',
      bn: 'প্রভোস্ট কার্যালয়, আরএএসজি-২। ওয়েবসাইট: https://hall.daffodilvarsity.edu.bd',
    },
  },
];

const HALL_QUESTIONS = [
  {
    id: 'hall_q1',
    promptEn: 'What are the official names of the male and female residential halls at Daffodil Smart City?',
    promptBn: 'ড্যাফোডিল স্মার্ট সিটিতে ছাত্র ও ছাত্রীদের আবাসিক হলগুলোর অফিশিয়াল নাম কী?',
    options: [
      { id: 'a', textEn: 'YKSG (Younus Khan Scholars\' Garden) & RASG (Rowshan Ara Scholars\' Garden)', textBn: 'ওয়াইকেএসজি (ইউনূস খান স্কলার্স গার্ডেন) ও আরএএসজি (রওশন আরা স্কলার্স গার্ডেন)' },
      { id: 'b', textEn: 'Hotel Sunshine & Moon Palace', textBn: 'হোটেল সানশাইন' },
      { id: 'c', textEn: 'Tent Camp 1 & 2', textBn: 'তাবু ক্যাম্প' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The university residential facilities are named Younus Khan Scholars\' Garden (YKSG 1, 2, 3) for boys and Rowshan Ara Scholars\' Garden (RASG 1, 2) for girls.',
    explanationBn: 'ডিআইইউর আবাসিক হলগুলোর নাম হলো ছাত্রদের জন্য YKSG এবং ছাত্রীদের জন্য RASG।',
  },
  {
    id: 'hall_q2',
    promptEn: 'What is the official website for DIU residential hall information and seat applications?',
    promptBn: 'ডিআইইউ আবাসিক হলের তথ্য ও সিট আবেদনের অফিশিয়াল ওয়েবসাইট কোনটি?',
    options: [
      { id: 'a', textEn: 'https://hall.daffodilvarsity.edu.bd', textBn: 'https://hall.daffodilvarsity.edu.bd' },
      { id: 'b', textEn: 'https://facebook.com/fakehall', textBn: 'ফেক ফেসবুক পেজ' },
      { id: 'c', textEn: 'No website exists', textBn: 'কোনো ওয়েবসাইট নেই' },
      { id: 'd', textEn: 'Random blogspot link', textBn: 'ব্লগস্পট লিংক' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Official residential hall procedures, seat allotments, rules, and contact info are hosted at https://hall.daffodilvarsity.edu.bd.',
    explanationBn: 'হলের সকল অফিশিয়াল তথ্য ও সিট বরাদ্দ সংক্রান্ত বিষয়াদি https://hall.daffodilvarsity.edu.bd পোর্টালে পরিচালিত হয়।',
  },
  {
    id: 'hall_q3',
    promptEn: 'What primary security access technology is implemented at all DIU hall entrances?',
    promptBn: 'ডিআইইউর প্রতিটি আবাসিক হলের প্রবেশদ্বারে কোন আধুনিক নিরাপত্তা প্রযুক্তি ব্যবহৃত হয়?',
    options: [
      { id: 'a', textEn: '24/7 Biometric fingerprint scanners and CCTV surveillance', textBn: '২৪/৭ বায়োমেট্রিক ফিঙ্গারপ্রিন্ট স্ক্যানার ও সিসিটিভি নজরদারি' },
      { id: 'b', textEn: 'Paper ticket checks once a month', textBn: 'মাসে একবার টিকিট দেখা' },
      { id: 'c', textEn: 'No security at all', textBn: 'কোনো নিরাপত্তা নেই' },
      { id: 'd', textEn: 'Password written on the gate', textBn: 'গেটে পাসওয়ার্ড লেখা' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Residents must check in and out using automated biometric fingerprint scanners, monitored by 24/7 security guards and CCTV cameras.',
    explanationBn: 'শিক্ষার্থীদের শতভাগ নিরাপত্তা নিশ্চিত করতে সার্বক্ষণিক বায়োমেট্রিক স্ক্যানার ও সিসিটিভি ক্যামেরা রয়েছে।',
  },
  {
    id: 'hall_q4',
    promptEn: 'What is the approximate monthly seat rent for a standard 4-seated shared room in DIU halls?',
    promptBn: 'ডিআইইউ আবাসিক হলে স্ট্যান্ডার্ড ৪ সিটের রুমে প্রতি সিটের আনুমানিক মাসিক ভাড়া কত?',
    options: [
      { id: 'a', textEn: 'Approximately ৳3,200 to ৳3,400 per month', textBn: 'মাসিক প্রায় ৩,২০০ থেকে ৩,৪০০ টাকা' },
      { id: 'b', textEn: '৳50,000 per month', textBn: 'মাসিক ৫০,০০০ টাকা' },
      { id: 'c', textEn: '৳100 per year', textBn: 'বছরে ১০০ টাকা' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Under university student welfare subsidies, standard 4-bed seat rent is affordable at approximately ৳3,200 to ৳3,400 per month.',
    explanationBn: 'শিক্ষার্থীবান্ধব ভর্তুকির কারণে স্ট্যান্ডার্ড ৪ সিটের ভাড়া মাত্র ৩,২০০ থেকে ৩,৪০০ টাকার মধ্যে হয়ে থাকে।',
  },
  {
    id: 'hall_q5',
    promptEn: 'What safety rule is strictly enforced regarding electrical appliances inside student hall rooms?',
    promptBn: 'আবাসিক হলের রুমের ভেতরে বৈদ্যুতিক নিরাপত্তার স্বার্থে কোন নিয়মটি কঠোরভাবে কার্যকর করা হয়?',
    options: [
      { id: 'a', textEn: 'Cooking or using high-wattage stoves/heaters inside rooms is strictly prohibited', textBn: 'রুমের ভেতরে রান্না করা বা অতিরিক্ত ওয়াটের হিটার/চুলা ব্যবহার সম্পূর্ণ নিষিদ্ধ' },
      { id: 'b', textEn: 'Every student must build an electric bonfire', textBn: 'রুমে আগুন জ্বালানো' },
      { id: 'c', textEn: 'Electric wiring must be cut with scissors', textBn: 'তার কেটে ফেলা' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'To prevent electrical fire hazards and preserve building safety, personal cooking appliances are strictly prohibited; meals are served in the dining mess.',
    explanationBn: 'অগ্নিকাণ্ড রোধে হলের রুমে চুলা বা হিটার দিয়ে রান্না করা সম্পূর্ণ নিষেধ; পুষ্টিকর খাবার হলের কেন্দ্রীয় ডাইনিংয়ে পরিবেশন করা হয়।',
  },
];

export const SubLevelHallsHub: React.FC<SubLevelHallsHubProps> = ({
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

  const totalCards = HALLS_CARDS.length; // 6 cards
  const hall = HALLS_CARDS[currentCardIndex];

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

  const currentQ = HALL_QUESTIONS[currentQIndex];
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
    if (currentQIndex < HALL_QUESTIONS.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {!inQuiz ? (
        /* =================================================================== */
        /* 6 SEQUENTIAL RESIDENTIAL HALL CARDS                                 */
        /* =================================================================== */
        <div className="space-y-4">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="text-base">{hall.icon}</span>
              <span>
                {lang === 'bn'
                  ? `ডিআইইউ আবাসিক হল গাইড • হল ${currentCardIndex + 1} / ${totalCards}`
                  : `DIU Residential Halls Hub • Card ${currentCardIndex + 1} of ${totalCards}`}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {HALLS_CARDS.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    currentCardIndex === idx ? 'w-6 bg-amber-400 shadow-lg' : 'w-2 bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Sequential Card with Authentic Background Image & High Contrast Overlay */}
          <div className="relative rounded-game-2xl bg-[#0E1A2C] border-2 border-amber-500/40 shadow-2xl overflow-hidden animate-fadeIn">
            {/* Background Image Container */}
            <div className="relative h-44 sm:h-52 bg-slate-900 overflow-hidden">
              <img
                src={hall.bgImage}
                alt={hall.name}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A2C] via-[#0E1A2C]/70 to-black/40" />

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="text-2xl p-1.5 rounded-full bg-midnight/80 backdrop-blur-md border border-slate-700">
                  {hall.icon}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500/25 text-amber-300 border border-amber-500/50 backdrop-blur-md">
                  {hall.category}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-lg sm:text-xl font-black text-white drop-shadow-md">
                  {lang === 'bn' ? hall.nameBn : hall.name}
                </h3>
                <p className="text-xs text-amber-200 mt-0.5 font-medium drop-shadow">
                  📍 {hall.location}
                </p>
              </div>
            </div>

            {/* Complete Card Sections Grid */}
            <div className="p-4 sm:p-5 space-y-3 bg-[#0E1A2C]/95 text-xs text-slate-200">
              {/* 1. Hall Overview */}
              <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                <h4 className="font-extrabold text-amber-300 text-xs flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-questLime shrink-0" />
                  <span>{lang === 'bn' ? 'আবাসিক হলের পরিচিতি' : 'Hall Introduction & Living Environment'}</span>
                </h4>
                <p className="text-slate-300 leading-relaxed font-sans text-xs">
                  {lang === 'bn' ? hall.intro.bn : hall.intro.en}
                </p>
              </div>

              {/* 2 & 3. Accommodation & Room Facilities & Amenities */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                  <h4 className="font-bold text-discoveryBlue text-[11px] uppercase tracking-wider">
                    🛏️ {lang === 'bn' ? 'রুম ও সিট সুবিধা' : 'Room & Bed Facilities'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'bn' ? hall.accommodation.bn : hall.accommodation.en}
                  </p>
                </div>
                <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                  <h4 className="font-bold text-questLime text-[11px] uppercase tracking-wider">
                    ✨ {lang === 'bn' ? 'সার্ভিস ও সুবিধাসমূহ' : 'Services & Amenities'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'bn' ? hall.amenities.bn : hall.amenities.en}
                  </p>
                </div>
              </div>

              {/* 4 & 5. Eligibility & Monthly Costs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                  <h4 className="font-bold text-slate-200 text-[11px]">
                    📋 {lang === 'bn' ? 'ভর্তির যোগ্যতা ও নিয়ম' : 'Eligibility & Requirements'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'bn' ? hall.eligibility.bn : hall.eligibility.en}
                  </p>
                </div>
                <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                  <h4 className="font-bold text-amber-300 text-[11px]">
                    💵 {lang === 'bn' ? 'মাসিক সিট ভাড়া ও মেস খরচ' : 'Monthly Rent & Meal Costs'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'bn' ? hall.costs.bn : hall.costs.en}
                  </p>
                </div>
              </div>

              {/* 6 & 7. Payment Procedures & Strict Hall Regulations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                  <h4 className="font-bold text-emerald-400 text-[11px]">
                    💳 {lang === 'bn' ? 'পেমেন্ট পদ্ধতি' : 'Payment Procedures'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'bn' ? hall.payment.bn : hall.payment.en}
                  </p>
                </div>
                <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                  <h4 className="font-bold text-red-400 text-[11px]">
                    ⚠️ {lang === 'bn' ? 'হলের নিয়মাবলি ও কারফিউ' : 'Hall Rules & Security Curfew'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'bn' ? hall.rules.bn : hall.rules.en}
                  </p>
                </div>
              </div>

              {/* Official Source Provenance */}
              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-discoveryBlue">
                <div className="flex items-center gap-1.5 truncate">
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <a
                    href="https://hall.daffodilvarsity.edu.bd"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:underline truncate"
                  >
                    Official DIU Hall Portal: https://hall.daffodilvarsity.edu.bd
                  </a>
                </div>
                <span className="text-amber-400 font-bold shrink-0">Official DIU Hall ✓</span>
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
                <span>{lang === 'bn' ? 'পূর্ববর্তী' : 'Previous'}</span>
              </button>

              <button
                onClick={handleNextCard}
                className="px-5 py-2.5 rounded-game bg-questLime hover:bg-questLime-hover text-midnight text-xs font-black shadow-lime-glow flex items-center space-x-1.5 transition-transform active:scale-95"
              >
                <span>
                  {currentCardIndex < totalCards - 1
                    ? lang === 'bn'
                      ? 'পরবর্তী হল'
                      : 'Next Hall'
                    : lang === 'bn'
                    ? 'হল কুইজ শুরু করুন'
                    : 'Start Hall Quiz'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* =================================================================== */
        /* HALLS QUIZ: 5 QUESTIONS WITH IMMEDIATE FEEDBACK & POINTS            */
        /* =================================================================== */
        <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 space-y-4 animate-fadeIn">
          {/* Quiz Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40">
                {lang === 'bn' ? 'আবাসিক হল জ্ঞান কুইজ' : 'DIU Halls Knowledge Quiz'}
              </span>
              <h4 className="text-sm font-black text-slate-100 mt-1">
                {lang === 'bn'
                  ? `প্রশ্ন ${currentQIndex + 1} / ${HALL_QUESTIONS.length}`
                  : `Question ${currentQIndex + 1} of ${HALL_QUESTIONS.length}`}
              </h4>
            </div>
            <div className="flex items-center gap-1">
              {HALL_QUESTIONS.map((q, idx) => (
                <div
                  key={idx}
                  className={`w-3 h-3 rounded-full ${
                    selectedOptions[q.id]
                      ? selectedOptions[q.id] === q.correctOptionId
                        ? 'bg-questLime'
                        : 'bg-red-400'
                      : currentQIndex === idx
                      ? 'bg-amber-400 animate-pulse'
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
                  : lang === 'bn' ? '✗ ভুল উত্তর — হলের সঠিক তথ্য:' : '✗ Incorrect — Official Hall Information:'}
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
                  {currentQIndex < HALL_QUESTIONS.length - 1
                    ? lang === 'bn'
                      ? 'পরবর্তী প্রশ্ন'
                      : 'Next Question'
                    : lang === 'bn'
                    ? 'আবাসিক হল সম্পন্ন করুন ও পয়েন্ট নিন'
                    : 'Complete Halls Hub & Claim Points'}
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
