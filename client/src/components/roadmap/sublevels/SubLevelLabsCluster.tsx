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

interface SubLevelLabsClusterProps {
  node: RoadmapNodeItem;
  user?: UserProfile | null;
  onComplete: () => void;
  onClose: () => void;
  lang: 'en' | 'bn';
}

interface LabData {
  labNum: number;
  name: string;
  nameBn: string;
  department: string;
  departmentBn: string;
  icon: string;
  bgImage: string;
  room: string;
  intro: { en: string; bn: string };
  equipment: { en: string; bn: string };
  experiments: { en: string; bn: string };
  accessHowTo: { en: string; bn: string };
  researchOpps: { en: string; bn: string };
  safetyRules: { en: string; bn: string };
  facilities: { en: string; bn: string };
}

const DIU_LABS: LabData[] = [
  {
    labNum: 1,
    name: '1. Fab Lab DIU (Fabrication Laboratory)',
    nameBn: '১. ফ্যাব ল্যাব ডিআইইউ (ডিজিটাল ফ্যাব্রিকেশন ল্যাব)',
    department: 'Faculty of Science & Information Technology',
    departmentBn: 'বিজ্ঞান ও তথ্যপ্রযুক্তি অনুষদ',
    icon: '🖨️',
    bgImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    room: 'Innovation Lab Ground Floor, Daffodil Smart City',
    intro: {
      en: 'Affiliated with the international Fab Foundation at MIT, Fab Lab DIU is a world-class rapid prototyping facility turning digital concepts into tangible physical inventions.',
      bn: 'এমআইটির ফ্যাব ফাউন্ডেশন অনুমোদিত বিশ্বমানের ডিজিটাল প্রোটোটাইপিং ল্যাব, যেখানে কম্পিউটার ডিজাইনকে বাস্তব হার্ডওয়্যারে রূপ দেওয়া হয়।',
    },
    equipment: {
      en: 'Industrial 3D Printers (FDM & SLA Resin), High-precision CNC Laser Cutters, Vinyl Cutters, Large CNC Router, High-speed Circuit Milling Machine, Electronic soldering rework stations.',
      bn: 'ইন্ডাস্ট্রিয়াল থ্রিডি প্রিন্টার, হাই-প্রিসিশন সিএনসি লেজার কাটার, ভিনাইল কাটার, সিএনসি রাউটার এবং স্বয়ংক্রিয় পিসিবি সার্কিট মিলিং মেশিন।',
    },
    experiments: {
      en: 'Rapid electronic enclosure prototyping, mechanical gear modeling, custom printed circuit board (PCB) fabrication, and architectural scale model construction.',
      bn: 'কাস্টম পিসিবি সার্কিট তৈরি, রোবটের কাঠামো থ্রিডি প্রিন্টিং এবং মেকানিক্যাল প্রোটোটাইপ প্রস্তুতকরণ।',
    },
    accessHowTo: {
      en: 'Open to all DIU students; complete the basic Fab Lab safety induction workshop, register through the lab portal, and book machinery time slots.',
      bn: 'বেসিক ফ্যাব ল্যাব ইনডাকশন কর্মশালা সম্পন্ন করে যে কোনো শিক্ষার্থী ল্যাব পোর্টালে স্লট বুক করে কাজ করতে পারে।',
    },
    researchOpps: {
      en: 'Hardware innovation startup incubation, national robotics hardware thesis, patent prototyping, and startup product validation.',
      bn: 'হার্ডওয়্যার স্টার্টআপ ইনকিউবেশন, ক্যাপস্টোন থিসিস প্রোটোটাইপ ও প্যাটেন্ট উপযোগী ডিভাইস তৈরি।',
    },
    safetyRules: {
      en: 'Wear protective goggles during laser and CNC operations; closed-toe shoes mandatory; never operate high-voltage machinery alone.',
      bn: 'লেজার ও সিএনসি মেশিনের সময় সেফটি গগলস ও জুতো পরা বাধ্যতামূলক; একা একা ভারী মেশিন চালানো নিষেধ।',
    },
    facilities: {
      en: 'High-speed CAD design workstations, raw acrylic/wood materials store, and expert in-house fabrication lab engineers.',
      bn: 'উচ্চক্ষমতাসম্পন্ন ক্যাড (CAD) ওয়ার্কস্টেশন এবং সার্বক্ষণিক অভিজ্ঞ টেকনিক্যাল ইঞ্জিনিয়ারদের পরামর্শ।',
    },
  },
  {
    labNum: 2,
    name: '2. ACM Contest Programming Lab',
    nameBn: '২. এসিএম কনটেস্ট প্রোগ্রামিং ল্যাব',
    department: 'Department of Computer Science & Engineering (CSE)',
    departmentBn: 'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগ (CSE)',
    icon: '💻',
    bgImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
    room: 'Knowledge Tower, Daffodil Smart City',
    intro: {
      en: 'The elite training sanctum where DIU competitive programming squads prepare for regional, national, and world finals of the ACM ICPC and NCPC.',
      bn: 'জাতীয় ও আন্তর্জাতিক আইসিপিসি (ICPC) প্রোগ্রামিং প্রতিযোগিতার জন্য ডিআইইউর মেধাবী প্রোগ্রামারদের নিবিড় প্রশিক্ষণ কেন্দ্র।',
    },
    equipment: {
      en: 'High-speed desktop rigs configured with Linux/Ubuntu, dedicated gigabit contest intranet, mechanical keyboards, and automated online judge servers.',
      bn: 'উচ্চগতির লিনাক্স ডেস্কটপ, আনইন্টারাপ্টেড গিগাবিট ইন্টারনেট ও স্বয়ংক্রিয় অনলাইন জাজ জুরিসার্ভার।',
    },
    experiments: {
      en: 'Advanced algorithm simulation: Graph Theory (Max Flow, SCC), Dynamic Programming, Number Theory, Computational Geometry, and Segment Trees.',
      bn: 'গ্রাফ থিওরি, ডায়নামিক প্রোগ্রামিং, নাম্বার থিওরি ও সেগমেন্ট ট্রি অ্যালগরিদমের নিবিড় প্রবলেম সলভিং।',
    },
    accessHowTo: {
      en: 'Selection through DIU CPC Take-Off contests and weekly intra-university preliminary algorithmic selection rounds.',
      bn: 'ডিআইইউ সিপিসি টেক-অফ কনটেস্ট এবং সাপ্তাহিক অ্যালগরিদম ট্রায়ালের মাধ্যমে নির্বাচিত কোডাররা প্রবেশাধিকার পায়।',
    },
    researchOpps: {
      en: 'Algorithmic efficiency optimization, graph neural research, and direct entry into top engineering companies worldwide.',
      bn: 'অ্যালগরিদম অপটিমাইজেশন গবেষণা ও বিশ্বমানের টেক কোম্পানিতে সফটওয়্যার ইঞ্জিনিয়ার নিয়োগের সেরা প্ল্যাটফর্ম।',
    },
    safetyRules: {
      en: 'No external USB flash drives permitted during simulated contests; preserve silence and strict contest environment ethics.',
      bn: 'মক কনটেস্ট চলাকালে পিনপতন নীরবতা বজায় রাখা এবং কোনো অননুমোদিত ড্রাইভ ব্যবহার না করা।',
    },
    facilities: {
      en: 'Algorithm library archives, 24/7 uninterrupted power generator, and mentorship from ICPC World Finalist alumni.',
      bn: 'আন্তর্জাতিক অ্যালগরিদম বুক আর্কাইভ এবং আইসিপিসি ওয়ার্ল্ড ফাইনালিস্ট অ্যালামনাইদের নিয়মিত গাইডেন্স।',
    },
  },
  {
    labNum: 3,
    name: '3. DIU NLP & Machine Learning Research Lab',
    nameBn: '৩. ডিআইইউ এনএলপি ও মেশিন লার্নিং রিসার্চ ল্যাব',
    department: 'Department of Software Engineering & CSE',
    departmentBn: 'সফটওয়্যার ইঞ্জিনিয়ারিং ও সিএসই বিভাগ',
    icon: '🧠',
    bgImage: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=80',
    room: 'Knowledge Tower KT-203A, Daffodil Smart City',
    intro: {
      en: 'Dedicated to artificial intelligence research, deep neural architectures, Bengali Natural Language Processing, speech recognition, and LLMs.',
      bn: 'বাংলা ন্যাচারাল ল্যাঙ্গুয়েজ প্রসেসিং (NLP), স্পিচ রিকগনিশন ও কৃত্রিম বুদ্ধিমত্তা গবেষণায় দেশের অন্যতম অগ্রণী ল্যাব।',
    },
    equipment: {
      en: 'Dedicated GPU compute servers (NVIDIA RTX A6000 & A100 clusters), high-throughput SSD arrays, and specialized acoustic audio recording chambers.',
      bn: 'এনভিডিয়া (NVIDIA) A100 ও RTX সার্ভার ক্লাস্টার এবং উচ্চমানের সাউন্ডপ্রুফ অডিও রেকর্ডিং বুথ।',
    },
    experiments: {
      en: 'Training Bengali transformer models, sentiment analysis on social datasets, automated legal document summarization, and Bengali OCR development.',
      bn: 'বাংলা ট্রান্সফরমার মডেল ট্রেনিং, অটোমেটেড টেক্সট সামারাইজেশন ও বাংলা ওসিআর (OCR) সিস্টেম উন্নয়ন।',
    },
    accessHowTo: {
      en: 'Open to final-year thesis students, graduate researchers, and undergraduate research assistants with advisor approval.',
      bn: 'গবেষণারত শিক্ষক, মাস্টার্স গবেষক ও থিসিস সুপারভাইজারের সুপারিশপ্রাপ্ত স্নাতক শিক্ষার্থীরা ব্যবহার করতে পারেন।',
    },
    researchOpps: {
      en: 'Publishing research papers in IEEE, Springer, and ACL international conferences; contributing to national AI datasets.',
      bn: 'আইইইই (IEEE) ও স্প্রিঞ্জারে গবেষণা পেপার প্রকাশ এবং জাতীয় কৃত্রিম বুদ্ধিমত্তা ডাটাবেসে অবদান।',
    },
    safetyRules: {
      en: 'Strict data privacy compliance; do not export proprietary research datasets without written ethics committee clearance.',
      bn: 'গবেষণার ডাটা প্রাইভেসির নিয়ম মেনে চলা এবং অনুমতি ছাড়া ডাটাবেস স্থানান্তর না করা।',
    },
    facilities: {
      en: 'Remote SSH access to high-performance GPU clusters and collaboration spaces with whiteboards and presentation screens.',
      bn: 'রিমোট ক্লাউড জিপিইউ ব্যবহারের সুবিধা ও আন্তর্জাতিক এআই কনফারেন্সে পেপার উপস্থাপনার সুযোগ।',
    },
  },
  {
    labNum: 4,
    name: '4. AR/VR & Game Development Lab',
    nameBn: '৪. এআর/ভিআর ও গেম ডেভেলপমেন্ট ল্যাব',
    department: 'Department of Software Engineering',
    departmentBn: 'সফটওয়্যার ইঞ্জিনিয়ারিং বিভাগ (SWE)',
    icon: '🥽',
    bgImage: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1200&q=80',
    room: 'Knowledge Tower KT-202A, Daffodil Smart City',
    intro: {
      en: 'Equipped for building immersive augmented reality (AR), virtual reality (VR), 3D spatial simulations, and multi-platform video games.',
      bn: 'ভার্চুয়াল রিয়েলিটি (VR), অগমেন্টেড রিয়েলিটি (AR) ও থ্রিডি ভিডিও গেম তৈরির সর্বাধুনিক প্রযুক্তি সমৃদ্ধ ল্যাব।',
    },
    equipment: {
      en: 'Meta Quest 2 & 3 VR Headsets, HTC Vive Pro Spatial Tracking Systems, high-end RTX 4080 GPU workstations, and 4K stereoscopic displays.',
      bn: 'মেটা কুয়েস্ট ৩ ও এইচটিসি ভাইভ ভিআর হেডসেট এবং আরটিএক্স ৪০৮০ গ্রাফিক্সযুক্ত হাই-এন্ড গেমিং রিগস।',
    },
    experiments: {
      en: 'Unity 3D and Unreal Engine 5 interactive environment modeling, spatial audio integration, and medical VR surgical simulations.',
      bn: 'ইউনিটি ও আনরিয়েল ইঞ্জিন ৫ দিয়ে থ্রিডি গেম তৈরি, অগমেন্টেড রিয়েলিটি অ্যাপ ও ভার্চুয়াল সার্জারি সিমুলেশন।',
    },
    accessHowTo: {
      en: 'Enrolled students of Game Design & Development courses or verified student indie game development project teams.',
      bn: 'গেম ডেভেলপমেন্ট কোর্সের শিক্ষার্থী বা প্রজেক্ট দলের জন্য ল্যাব রেজিস্ট্রেশনের মাধ্যমে ব্যবহারযোগ্য।',
    },
    researchOpps: {
      en: 'Metaverse educational learning environments, cognitive therapy VR applications, and publishing games on Steam and Google Play.',
      bn: 'ভার্চুয়াল এডুকেশন মেটাভার্স প্রজেক্ট এবং স্টিম ও প্লে-স্টোরে গেম রিলিজের বাস্তব সুযোগ।',
    },
    safetyRules: {
      en: 'Clear the 3m x 3m VR play area boundaries before entering immersive mode; sanitize headsets with UV-C after each use.',
      bn: 'ভিআর ব্যবহারের আগে ৩ মিটার বাউন্ডারি খালি রাখা এবং ব্যবহারের পর ইউভি-সি দিয়ে হেডসেট জীবাণুমুক্ত করা।',
    },
    facilities: {
      en: 'Green screen recording studio for mixed-reality game capture, sound design synthesizer gear, and motion capture sensors.',
      bn: 'মিক্সড-রিয়েলিটি গেম রেকর্ডিংয়ের গ্রিন স্ক্রিন স্টুডিও ও মোশন ক্যাপচার সেন্সর ব্যবস্থা।',
    },
  },
  {
    labNum: 5,
    name: '5. IoT & Embedded Systems Research Center (ESRC)',
    nameBn: '৫. আইওটি ও এমবেডেড সিস্টেমস রিসার্চ সেন্টার (ESRC)',
    department: 'Department of CSE & EEE',
    departmentBn: 'সিএসই ও ট্রিপল-ই বিভাগ',
    icon: '📡',
    bgImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    room: 'Knowledge Tower KT-301 & KT-502, Daffodil Smart City',
    intro: {
      en: 'Pioneering connected IoT devices, smart agriculture monitoring, industrial automation, and wireless sensor telemetry networks.',
      bn: 'স্মার্ট সিটি সেন্সর নেটওয়ার্ক, স্বয়ংক্রিয় কৃষি পর্যবেক্ষণ এবং শিল্পকারখানার আইওটি অটোমেশন গবেষণাগার।',
    },
    equipment: {
      en: 'LoRaWAN Gateways, ESP32/STM32 development kits, Digital Storage Oscilloscopes, Spectrum Analyzers, and environmental sensor arrays.',
      bn: 'লোরাওয়ান গেটওয়ে, এসটিএম৩২/ইএসপি৩২ ডেভেলপমেন্ট কিটস, ডিজিটাল অসিলোস্কোপ ও এনভায়রনমেন্টাল সেন্সর।',
    },
    experiments: {
      en: 'Campus smart weather station telemetry, wireless automated water management systems, and smart electricity metering prototypes.',
      bn: 'ক্যাম্পাসের আবহাওয়া মনিটরিং, স্বয়ংক্রিয় সেচ ব্যবস্থা এবং স্মার্ট বিদ্যুৎ মিটারিং ডিভাইসের পরীক্ষা।',
    },
    accessHowTo: {
      en: 'Students registered in Embedded Systems, IoT, or Microprocessors courses; research assistants in funded university projects.',
      bn: 'এমবেডেড সিস্টেম ও মাইক্রোপ্রসেসর ল্যাবের শিক্ষার্থী ও আইওটি রিসার্চ প্রজেক্টের গবেষকগণ।',
    },
    researchOpps: {
      en: 'Smart Bangladesh national digital transformation projects, agricultural drone sensors, and industrial automation consultancy.',
      bn: 'স্মার্ট এগ্রিকালচার ও ইন্ডাস্ট্রিয়াল ইন্টারনেট অব থিংস (IIoT) প্রজেক্টে সরকারি ও বেসরকারি অনুদান লাভ।',
    },
    safetyRules: {
      en: 'Observe correct DC voltage polarities; avoid short-circuiting lithium-ion batteries; use antistatic wrist straps.',
      bn: 'ব্যাটারি শর্ট-সার্কিট রোধে সতর্কতা ও সঠিক ডিসি ভোল্টেজ পোলারিটি বজায় রাখা আবশ্যক।',
    },
    facilities: {
      en: 'Outdoor meteorological mast sensor stations across Daffodil Smart City connected directly to ESRC servers.',
      bn: 'পুরো স্মার্ট সিটিতে স্থাপিত সেন্সর নোড থেকে সরাসরি ইএসআরসি সার্ভারে লাইভ ডাটা মনিটরিং সুবিধা।',
    },
  },
  {
    labNum: 6,
    name: '6. Cyber Security Center & Lab',
    nameBn: '৬. সাইবার সিকিউরিটি সেন্টার অ্যান্ড ল্যাব',
    department: 'Department of Software Engineering',
    departmentBn: 'সফটওয়্যার ইঞ্জিনিয়ারিং বিভাগ (SWE)',
    icon: '🛡️',
    bgImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    room: 'Academic Building 4, AB4-614, Daffodil Smart City',
    intro: {
      en: 'An isolated cybersecurity sandboxed proving ground for defensive hardening, penetration testing, malware analysis, and network defense.',
      bn: 'সাইবার আক্রমণ থেকে ডাটাবেস রক্ষা, পেনিট্রেশন টেস্টিং ও ম্যালওয়্যার বিশ্লেষণের সম্পূর্ণ সুরক্ষিত ল্যাব।',
    },
    equipment: {
      en: 'Air-gapped server racks, dual-NIC cyber range penetration testing terminals, hardware firewall appliances (Fortinet, Cisco), and Wireshark sniffer pods.',
      bn: 'এয়ার-গ্যাপড সার্ভার র‍্যাক, হার্ডওয়্যার ফায়ারওয়াল (সিসকো ও ফরটিনেট) এবং সাইবার রেঞ্জ টেস্টিং টার্মিনাল।',
    },
    experiments: {
      en: 'Simulated Red Team vs Blue Team attack/defense drills, OWASP Top 10 web exploitation, and cryptography cipher breaking.',
      bn: 'রেড টিম বনাম ব্লু টিম সাইবার ড্রিল, এসকিউএল ইনজেকশন ও পাসওয়ার্ড ক্রিপ্টোগ্রাফি ক্র্যাকিং পরীক্ষা।',
    },
    accessHowTo: {
      en: 'Restricted access: students enrolled in Information Security, Cryptography, or verified Cyber Security Club executive team members.',
      bn: 'ইনফরমেশন সিকিউরিটি ও ক্রিপ্টোগ্রাফির শিক্ষার্থী এবং সাইবার সিকিউরিটি ক্লাবের সদস্যদের জন্য বরাদ্দ।',
    },
    researchOpps: {
      en: 'Critical national infrastructure security evaluation, blockchain decentralized defense, and banking API security audits.',
      bn: 'ব্যাংকিং এপিআই সিকিউরিটি অডিট ও ব্লকচেইন নিরাপত্তা কাঠামো বিষয়ক উচ্চতর গবেষণা।',
    },
    safetyRules: {
      en: 'Penetration testing tools must NEVER be directed at live public university networks; strictly confined to internal sandboxed virtual cyber range.',
      bn: 'ল্যাবের বাইরে বা বিশ্ববিদ্যালয়ের পাবলিক নেটওয়ার্কে কোনো ধরনের হ্যাকিং টুল ব্যবহার সম্পূর্ণ বেআইনি ও বহিষ্কারযোগ্য অপরাধ।',
    },
    facilities: {
      en: '24/7 Security Operations Center (SOC) dashboard tracking simulated threats and isolated virtualization sandbox clusters.',
      bn: 'লাইভ থ্রেট ট্র্যাকিংয়ের জন্য ২৪/৭ এসওসি (SOC) ড্যাশবোর্ড এবং বিচ্ছিন্ন ভার্চুয়ালাইজেশন ক্লাস্টার।',
    },
  },
  {
    labNum: 7,
    name: '7. VLSI & Telecom Engineering Lab',
    nameBn: '৭. ভিএলএসআই ও টেলিকম ইঞ্জিনিয়ারিং ল্যাব',
    department: 'Department of Electrical & Electronic Engineering (EEE)',
    departmentBn: 'ইলেকট্রিক্যাল অ্যান্ড ইলেকট্রনিক ইঞ্জিনিয়ারিং বিভাগ (EEE)',
    icon: '⚡',
    bgImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    room: 'EEE Building, Rooms 201 & 202, Daffodil Smart City',
    intro: {
      en: 'Advanced microelectronics chip layout, Verilog hardware description modeling, microwave telecommunications, and antenna propagation research.',
      bn: 'মাইক্রোচিপ ডিজাইন, ভিএলএসআই (VLSI) লেআউট, মাইক্রোওয়েভ কমিউনিকেশন ও অ্যান্টেনা গবেষণার আধুনিক ল্যাব।',
    },
    equipment: {
      en: 'Xilinx FPGA & CPLD boards, Cadence & Synopsis VLSI design software suites, microwave transmission line benches, and optical fiber splicers.',
      bn: 'জাইলিঙ্কস এফপিজিএ (FPGA) বোর্ড, ক্যাডেন্স ভিএলএসআই ডিজাইন সফটওয়্যার এবং অপটিক্যাল ফাইবার স্প্লাইসিং সরঞ্জাম।',
    },
    experiments: {
      en: 'Synthesizing 32-bit ALU processors on FPGA chips, RF antenna radiation pattern measurement, and fiber-optic signal loss calculations.',
      bn: 'এফপিজিএ চিপে প্রসেসর আর্কিটেকচার তৈরি এবং ফাইবার অপটিক নেটওয়ার্কে সিগন্যাল লস নিরূপণ।',
    },
    accessHowTo: {
      en: 'EEE and Telecommunication engineering students during scheduled lab coursework and capstone VLSI chip design projects.',
      bn: 'ইইই ও টেলিকম বিভাগের ছাত্রছাত্রীরা কোর্স সিলেবাস ও ভিএলএসআই থিসিস প্রজেক্টের জন্য ব্যবহার করেন।',
    },
    researchOpps: {
      en: 'Semiconductor chip layout optimization, clean energy power electronics, and 5G/6G millimeter-wave antenna innovations.',
      bn: 'সেমিকন্ডাক্টর মাইক্রোচিপ ডিজাইন এবং ৫জি/৬জি মোবাইল নেটওয়ার্কের আধুনিক অ্যান্টেনা গবেষণা।',
    },
    safetyRules: {
      en: 'Always discharge static electricity before touching delicate FPGA and silicon boards; avoid looking directly into active laser fiber ports.',
      bn: 'চিপ স্পর্শ করার আগে স্ট্যাটিক বিদ্যুৎ ডিসচার্জ করতে হবে এবং অ্যাক্টিভ অপটিক্যাল ফাইবারে সরাসরি তাকানো নিষেধ।',
    },
    facilities: {
      en: 'Licensed industry EDA CAD software suites, RF anechoic testing chamber access, and direct industry semiconductor mentorship.',
      bn: 'আন্তর্জাতিক স্ট্যান্ডার্ড ইডিএ সফটওয়্যার লাইসেন্স এবং সেমিকন্ডাক্টর ইন্ডাস্ট্রির সাথে সরাসরি কাজের অভিজ্ঞতা।',
    },
  },
];

const LAB_QUESTIONS = [
  {
    id: 'lab_q1',
    promptEn: 'What specialized rapid prototyping equipment is available inside Fab Lab DIU?',
    promptBn: 'ফ্যাব ল্যাব ডিআইইউতে কোন ধরনের ডিজিটাল প্রোটোটাইপিং সরঞ্জাম বিদ্যমান?',
    options: [
      { id: 'a', textEn: 'Industrial 3D Printers, CNC Laser Cutters, and Vinyl Cutters', textBn: 'ইন্ডাস্ট্রিয়াল থ্রিডি প্রিন্টার, সিএনসি লেজার কাটার ও সার্কিট মিলিং মেশিন' },
      { id: 'b', textEn: 'Typewriters only', textBn: 'টাইপরাইটার' },
      { id: 'c', textEn: 'Blackboards only', textBn: 'শুধু ব্ল্যাকবোর্ড' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Fab Lab DIU is an MIT-affiliated facility equipped with FDM/SLA 3D printers, CNC laser cutters, and electronics prototyping stations.',
    explanationBn: 'ফ্যাব ল্যাব ডিআইইউতে রয়েছে থ্রিডি প্রিন্টার ও লেজার কাটার যা দিয়ে ডিজিটাল ডিজাইনকে মুহূর্তেই বাস্তব হার্ডওয়্যারে রূপ দেওয়া যায়।',
  },
  {
    id: 'lab_q2',
    promptEn: 'In which dedicated facility do DIU competitive programming teams train for ACM ICPC world championships?',
    promptBn: 'আইসিপিসি (ICPC) প্রতিযোগিতার জন্য ডিআইইউ প্রোগ্রামাররা কোন ল্যাবে প্রশিক্ষণ নেন?',
    options: [
      { id: 'a', textEn: 'ACM Contest Programming Lab in Knowledge Tower', textBn: 'নলেজ টাওয়ারের এসিএম কনটেস্ট প্রোগ্রামিং ল্যাব' },
      { id: 'b', textEn: 'Open sports field', textBn: 'খোলা মাঠ' },
      { id: 'c', textEn: 'Parking garage', textBn: 'গাড়ি পার্কিং' },
      { id: 'd', textEn: 'Cafeteria counter', textBn: 'ক্যাফেটেরিয়া' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The ACM Contest Programming Lab is an intranet-isolated, high-performance Linux facility dedicated exclusively to competitive algorithm squads.',
    explanationBn: 'নলেজ টাওয়ারে অবস্থিত এসিএম ল্যাবটি প্রতিযোগিতামূলক প্রোগ্রামারদের জন্য নিবেদিত একটি উচ্চপ্রযুক্তিসম্পন্ন গবেষণাগার।',
  },
  {
    id: 'lab_q3',
    promptEn: 'What is the primary scientific focus of the DIU NLP & Machine Learning Research Lab (KT-203A)?',
    promptBn: 'ডিআইইউ এনএলপি ও মেশিন লার্নিং রিসার্চ ল্যাবের প্রধান বৈজ্ঞানিক গবেষণা ক্ষেত্র কোনটি?',
    options: [
      { id: 'a', textEn: 'Bengali Natural Language Processing (NLP), Speech Recognition, and LLMs', textBn: 'বাংলা ন্যাচারাল ল্যাঙ্গুয়েজ প্রসেসিং (NLP), স্পিচ রিকগনিশন ও এআই মডেল' },
      { id: 'b', textEn: 'Making paper boats', textBn: 'কাগজের নৌকা তৈরি' },
      { id: 'c', textEn: 'Car oil changes', textBn: 'গাড়ির তেল বদল' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The NLP & ML Lab focuses on Bengali language transformers, legal summarization, and deep learning neural architectures powered by NVIDIA GPU clusters.',
    explanationBn: 'এই ল্যাবে বাংলা টেক্সট ও ভয়েস প্রসেসিং, ট্রান্সফরমার নিউরাল নেটওয়ার্ক এবং জেনারেটিভ এআই মডেল নিয়ে গবেষণা পরিচালিত হয়।',
  },
  {
    id: 'lab_q4',
    promptEn: 'What crucial ethical safety rule must students obey in the Cyber Security Center & Lab?',
    promptBn: 'সাইবার সিকিউরিটি সেন্টারে শিক্ষার্থীদের জন্য সবচেয়ে গুরুত্বপূর্ণ নৈতিক সুরক্ষাবিধি কোনটি?',
    options: [
      { id: 'a', textEn: 'Testing tools must strictly remain within the isolated sandbox and NEVER target university public networks', textBn: 'হ্যাকিং টুলস কেবল ল্যাবের স্যান্ডবক্সে সীমাবদ্ধ থাকবে এবং বিশ্ববিদ্যালয়ের নেটওয়ার্কে কখনো প্রয়োগ করা যাবে না' },
      { id: 'b', textEn: 'Hack any bank account you want', textBn: 'যে কারো অ্যাকাউন্ট হ্যাক করা' },
      { id: 'c', textEn: 'Share virus links with teachers', textBn: 'ভাইরাস ছড়ানো' },
      { id: 'd', textEn: 'Shut down the city electricity grid', textBn: 'বিদ্যুৎ সংযোগ বন্ধ করা' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Ethical hacking rules strictly prohibit directing penetration testing tools at live public or university networks; violations result in expulsion.',
    explanationBn: 'হোয়াইট হ্যাট নীতি অনুযায়ী ল্যাবের সুরক্ষিত স্যান্ডবক্সের বাইরে হ্যাকিং টুল ব্যবহার সম্পূর্ণ বেআইনি ও দণ্ডনীয় অপরাধ।',
  },
  {
    id: 'lab_q5',
    promptEn: 'Which software tools and technologies are mastered in the VLSI & Telecom Engineering Lab?',
    promptBn: 'ভিএলএসআই ও টেলিকম ইঞ্জিনিয়ারিং ল্যাবে কোন ধরনের প্রযুক্তি ও সফটওয়্যার শেখানো হয়?',
    options: [
      { id: 'a', textEn: 'Xilinx FPGA boards, Verilog, and Cadence semiconductor chip layout suites', textBn: 'জাইলিঙ্কস এফপিজিএ (FPGA) বোর্ড, ভেরিলগ এবং ক্যাডেন্স মাইক্রোচিপ ডিজাইন সফটওয়্যার' },
      { id: 'b', textEn: 'Microsoft Paint only', textBn: 'পেইন্ট ব্রাশ' },
      { id: 'c', textEn: 'Simple calculators', textBn: 'ক্যালকুলেটর' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Students design 32-bit digital processors and microelectronic silicon layouts using Xilinx FPGA hardware and Cadence EDA design software.',
    explanationBn: 'এই ল্যাবে সেমিকন্ডাক্টর মাইক্রোচিপ ও প্রসেসর সার্কিট ডিজাইন করার আন্তর্জাতিক মানের এফপিজিএ ও ক্যাডেন্স টুলস ব্যবহৃত হয়।',
  },
];

export const SubLevelLabsCluster: React.FC<SubLevelLabsClusterProps> = ({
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

  const totalCards = DIU_LABS.length; // 7 cards
  const lab = DIU_LABS[currentCardIndex];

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

  const currentQ = LAB_QUESTIONS[currentQIndex];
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
    if (currentQIndex < LAB_QUESTIONS.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {!inQuiz ? (
        /* =================================================================== */
        /* 7 SEQUENTIAL DIU LABORATORY CARDS                                   */
        /* =================================================================== */
        <div className="space-y-4">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-questLime">
              <span className="text-base">{lab.icon}</span>
              <span>
                {lang === 'bn'
                  ? `অফিসিয়াল ল্যাবরেটরি হাব • ল্যাব ${currentCardIndex + 1} / ${totalCards}`
                  : `Official Labs Cluster • Lab ${currentCardIndex + 1} of ${totalCards}`}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {DIU_LABS.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    currentCardIndex === idx ? 'w-6 bg-questLime shadow-lime-glow-sm' : 'w-2 bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Sequential Card with Authentic Background Image & High Contrast Overlay */}
          <div className="relative rounded-game-2xl bg-[#0E1A2C] border-2 border-emerald-500/40 shadow-2xl overflow-hidden animate-fadeIn">
            {/* Background Image Container */}
            <div className="relative h-44 sm:h-52 bg-slate-900 overflow-hidden">
              <img
                src={lab.bgImage}
                alt={lab.name}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A2C] via-[#0E1A2C]/70 to-black/40" />

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="text-2xl p-1.5 rounded-full bg-midnight/80 backdrop-blur-md border border-slate-700">
                  {lab.icon}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/25 text-emerald-300 border border-emerald-500/50 backdrop-blur-md">
                  {lang === 'bn' ? lab.departmentBn : lab.department}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-lg sm:text-xl font-black text-white drop-shadow-md">
                  {lang === 'bn' ? lab.nameBn : lab.name}
                </h3>
                <p className="text-xs text-emerald-200 mt-0.5 font-medium drop-shadow">
                  📍 {lab.room}
                </p>
              </div>
            </div>

            {/* Complete Card Sections Grid */}
            <div className="p-4 sm:p-5 space-y-3 bg-[#0E1A2C]/95 text-xs text-slate-200">
              {/* 1. Purpose & Introduction */}
              <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                <h4 className="font-extrabold text-questLime text-xs flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-discoveryBlue shrink-0" />
                  <span>{lang === 'bn' ? 'ল্যাবের উদ্দেশ্য ও পরিচিতি' : 'Introduction & Lab Purpose'}</span>
                </h4>
                <p className="text-slate-300 leading-relaxed font-sans">
                  {lang === 'bn' ? lab.intro.bn : lab.intro.en}
                </p>
              </div>

              {/* 2 & 3. Available Equipment & Practical Experiments */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                  <h4 className="font-bold text-discoveryBlue text-[11px] uppercase tracking-wider">
                    ⚙️ {lang === 'bn' ? 'প্রয়োজনীয় যন্ত্রপাতি ও টেকনোলজি' : 'Equipment & Technologies'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'bn' ? lab.equipment.bn : lab.equipment.en}
                  </p>
                </div>
                <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                  <h4 className="font-bold text-amber-300 text-[11px] uppercase tracking-wider">
                    🧪 {lang === 'bn' ? 'ব্যবহারিক পরীক্ষা ও কার্যক্রম' : 'Practical Experiments & Tasks'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'bn' ? lab.experiments.bn : lab.experiments.en}
                  </p>
                </div>
              </div>

              {/* 4 & 5. Student Access & Research Opportunities */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                  <h4 className="font-bold text-slate-200 text-[11px]">
                    🔑 {lang === 'bn' ? 'শিক্ষার্থীদের প্রবেশের নিয়ম' : 'Access & Booking Procedures'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'bn' ? lab.accessHowTo.bn : lab.accessHowTo.en}
                  </p>
                </div>
                <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                  <h4 className="font-bold text-emerald-400 text-[11px]">
                    📈 {lang === 'bn' ? 'গবেষণা ও থিসিস সুযোগ' : 'Research & Thesis Opportunities'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {lang === 'bn' ? lab.researchOpps.bn : lab.researchOpps.en}
                  </p>
                </div>
              </div>

              {/* 6. Safety Guidelines & Rules */}
              <div className="p-3 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1">
                <h4 className="font-bold text-red-400 text-[11px]">
                  ⚠️ {lang === 'bn' ? 'ল্যাব ব্যবহারের সুরক্ষাবিধি ও সতর্কতা' : 'Safety Rules & Conduct Guidelines'}
                </h4>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  {lang === 'bn' ? lab.safetyRules.bn : lab.safetyRules.en}
                </p>
              </div>

              {/* Official Source Provenance */}
              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-discoveryBlue">
                <div className="flex items-center gap-1.5 truncate">
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <a
                    href="https://daffodilvarsity.edu.bd/lab-facilities"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:underline truncate"
                  >
                    Official DIU Labs Directory: https://daffodilvarsity.edu.bd/lab-facilities
                  </a>
                </div>
                <span className="text-questLime font-bold shrink-0">Official University Lab ✓</span>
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
                <span>{lang === 'bn' ? 'পূর্ববর্তী ল্যাব' : 'Previous Lab'}</span>
              </button>

              <button
                onClick={handleNextCard}
                className="px-5 py-2.5 rounded-game bg-questLime hover:bg-questLime-hover text-midnight text-xs font-black shadow-lime-glow flex items-center space-x-1.5 transition-transform active:scale-95"
              >
                <span>
                  {currentCardIndex < totalCards - 1
                    ? lang === 'bn'
                      ? 'পরবর্তী ল্যাব'
                      : 'Next Laboratory'
                    : lang === 'bn'
                    ? 'ল্যাব কুইজ শুরু করুন'
                    : 'Start Labs Quiz'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* =================================================================== */
        /* LABS QUIZ: 5 QUESTIONS WITH IMMEDIATE FEEDBACK & POINTS             */
        /* =================================================================== */
        <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 space-y-4 animate-fadeIn">
          {/* Quiz Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                {lang === 'bn' ? 'ল্যাবরেটরি জ্ঞান কুইজ' : 'DIU Labs Knowledge Quiz'}
              </span>
              <h4 className="text-sm font-black text-slate-100 mt-1">
                {lang === 'bn'
                  ? `প্রশ্ন ${currentQIndex + 1} / ${LAB_QUESTIONS.length}`
                  : `Question ${currentQIndex + 1} of ${LAB_QUESTIONS.length}`}
              </h4>
            </div>
            <div className="flex items-center gap-1">
              {LAB_QUESTIONS.map((q, idx) => (
                <div
                  key={idx}
                  className={`w-3 h-3 rounded-full ${
                    selectedOptions[q.id]
                      ? selectedOptions[q.id] === q.correctOptionId
                        ? 'bg-questLime'
                        : 'bg-red-400'
                      : currentQIndex === idx
                      ? 'bg-emerald-400 animate-pulse'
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
                  : lang === 'bn' ? '✗ ভুল উত্তর — ল্যাবের সঠিক তথ্য:' : '✗ Incorrect — Official Lab Information:'}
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
                  {currentQIndex < LAB_QUESTIONS.length - 1
                    ? lang === 'bn'
                      ? 'পরবর্তী প্রশ্ন'
                      : 'Next Question'
                    : lang === 'bn'
                    ? 'ল্যাব হাব সম্পন্ন করুন ও পয়েন্ট নিন'
                    : 'Complete Labs Hub & Claim Points'}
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
