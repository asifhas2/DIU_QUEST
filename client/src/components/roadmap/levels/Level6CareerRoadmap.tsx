import React, { useState } from 'react';
import {
  Briefcase,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Code,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { RoadmapNodeItem, UserProfile } from '@/types';
import { soundFx } from '@/lib/soundFx';

interface Level6CareerRoadmapProps {
  node: RoadmapNodeItem;
  user?: UserProfile | null;
  onComplete: () => void;
  onClose: () => void;
  lang: 'en' | 'bn';
}

interface CareerPath {
  id: string;
  title: string;
  titleBn: string;
  category: 'Technical' | 'Hybrid' | 'Management';
  icon: string;
  accentColor: string;
  overview: { en: string; bn: string };
  education: { en: string; bn: string };
  essentialSkills: { en: string[]; bn: string[] };
  languagesAndTools: { en: string[]; bn: string[] };
  learningRoadmap: {
    beginner: { en: string; bn: string };
    intermediate: { en: string; bn: string };
    advanced: { en: string; bn: string };
  };
  projectsAndPortfolio: { en: string; bn: string };
  internshipAndJobs: { en: string; bn: string };
  interviewPrep: { en: string; bn: string };
  careerGrowth: { en: string; bn: string };
}

const CAREER_PATHS: CareerPath[] = [
  {
    id: 'swe',
    title: '1. Software Engineer / Developer',
    titleBn: '১. সফটওয়্যার ইঞ্জিনিয়ার / ডেভেলপার',
    category: 'Technical',
    icon: '💻',
    accentColor: '#10B981',
    overview: {
      en: 'Architect, develop, test, and maintain robust software systems, web applications, and backend services that power modern digital enterprises.',
      bn: 'আধুনিক ডিজিটাল এন্টারপ্রাইজের জন্য শক্তিশালী সফটওয়্যার, ওয়েব অ্যাপ্লিকেশন ও ব্যাকএন্ড সার্ভিস ডিজাইন ও ডেভেলপ করা।',
    },
    education: {
      en: 'B.Sc. in Software Engineering (SWE), Computer Science & Engineering (CSE), or proven self-taught project portfolio with solid algorithmic foundation.',
      bn: 'সফটওয়্যার ইঞ্জিনিয়ারিং (SWE) বা সিএসই (CSE)-তে বিএসসি, অথবা মানসম্মত প্রজেক্ট পোর্টফোলিও ও অ্যালগরিদমিক দক্ষতা।',
    },
    essentialSkills: {
      en: ['Data Structures & Algorithms', 'Object-Oriented Design & SOLID Principles', 'REST & GraphQL APIs', 'Database Design & SQL Optimization', 'Git Version Control & CI/CD'],
      bn: ['ডাটা স্ট্রাকচার ও অ্যালগরিদম', 'অবজেক্ট-ওরিয়েন্টেড ডিজাইন ও সলিড প্রিন্সিপাল', 'রেস্ট এবং গ্রাফকিউএল এপিআই', 'ডাটাবেস ডিজাইন ও এসকিউএল অপটিমাইজেশন', 'গিট ও সিআই/সিডি অটোমেশন'],
    },
    languagesAndTools: {
      en: ['JavaScript / TypeScript', 'Python', 'Java / C#', 'React / Next.js', 'Node.js / Express / Spring Boot', 'Docker / Kubernetes', 'PostgreSQL / MongoDB'],
      bn: ['জাভাস্ক্রিপ্ট / টাইপস্ক্রিপ্ট', 'পাইথন', 'জাভা / সি#', 'রিঅ্যাক্ট / নেক্সট জেএস', 'নোড জেএস / স্প্রিং বুট', 'ডকার / কুবারনেটিস', 'পোস্টগ্রেস / মঙ্গোডিবি'],
    },
    learningRoadmap: {
      beginner: {
        en: 'Master structured programming in C/Python, basic Git workflows, HTML/CSS/JS fundamentals, and solve 100+ algorithmic problems.',
        bn: 'সি/পাইথন প্রোগ্রামিং, গিট বেসিকস, এইচটিএমএল/সিএসএস/জেএস এবং ১০০+ প্রবলেম সলভিং সম্পন্ন করা।',
      },
      intermediate: {
        en: 'Learn Data Structures (Trees, Graphs), OOP in Java/C++, build full-stack REST applications, relational database schemas, and state management.',
        bn: 'ট্রি, গ্রাফ, জাভা/সি++ দিয়ে ওওপি, ফুল-স্ট্যাক এপিআই ডেভেলপমেন্ট ও ডাটাবেস স্কিমা ডিজাইন শেখা।',
      },
      advanced: {
        en: 'Master microservices architecture, Redis caching, message brokers (Kafka/RabbitMQ), cloud deployment (AWS/GCP), and distributed systems.',
        bn: 'মাইক্রোসার্ভিস আর্কিটেকচার, রেডিস ক্যাশিং, মেসেজ ব্রোকার, ক্লাউড ডিপ্লয়মেন্ট ও ডিস্ট্রিবিউটেড সিস্টেম আয়ত্ত করা।',
      },
    },
    projectsAndPortfolio: {
      en: 'Build 3 production-grade applications: a multi-tenant SaaS with authentication & Stripe payments, a real-time collaborative chat app, and an open-source library.',
      bn: '৩টি মানসম্মত প্রজেক্ট: অথেন্টিকেশন ও পেমেন্টসহ মাল্টি-টেন্যান্ট SaaS অ্যাপ, রিয়েল-টাইম চ্যাট অ্যাপ্লিকেশন এবং ওপেন সোর্স কন্ট্রিবিউশন।',
    },
    internshipAndJobs: {
      en: 'Software Engineering Trainee, Junior Full-Stack Developer, Backend Engineer at software consultancies, fintech startups, and multinational tech firms.',
      bn: 'সফটওয়্যার ইঞ্জিনিয়ার ট্রেইনি, জুনিয়র ফুল-স্ট্যাক ডেভেলপার, ব্যাকএন্ড ইঞ্জিনিয়ার হিসেবে সফটওয়্যার ফার্ম বা স্টার্টআপে সুযোগ।',
    },
    interviewPrep: {
      en: 'Practice Blind 75 LeetCode problems (Array, String, Dynamic Programming), System Design basics (load balancing, caching), and STAR behavioral questions.',
      bn: 'LeetCode এর Blind 75 অ্যালগরিদম প্রবলেম, সিস্টেম ডিজাইন কনসেপ্ট এবং স্টার (STAR) মেথডে ইন্টারভিউ প্রস্তুতি।',
    },
    careerGrowth: {
      en: 'Junior Dev (Year 1-2) → Mid-Level Engineer (Year 2-4) → Senior Engineer (Year 5+) → Tech Lead / Principal Architect or Engineering Manager.',
      bn: 'জুনিয়র ডেভেলপার → মিড-লেভেল ইঞ্জিনিয়ার → সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার → টেক লিড / প্রিন্সিপাল আর্কিটেক্ট বা ইঞ্জিনিয়ারিং ম্যানেজার।',
    },
  },
  {
    id: 'ai_ml',
    title: '2. AI / Machine Learning Engineer',
    titleBn: '২. এআই / মেশিন লার্নিং ইঞ্জিনিয়ার',
    category: 'Technical',
    icon: '🤖',
    accentColor: '#3B82F6',
    overview: {
      en: 'Design, train, and deploy predictive machine learning models, computer vision systems, and generative AI large language model (LLM) pipelines.',
      bn: 'মেশিন লার্নিং মডেল, কম্পিউটার ভিশন সিস্টেম ও জেনারেটিভ এআই/এলএলএম (LLM) পাইপলাইন তৈরি ও সার্ভারে ডিপ্লয় করা।',
    },
    education: {
      en: 'B.Sc. in Computer Science & Engineering (CSE), Software Engineering (SWE), Data Science, Mathematics, or Physics with strong quantitative background.',
      bn: 'সিএসই, সফটওয়্যার ইঞ্জিনিয়ারিং, ডাটা সায়েন্স, গণিত বা পদার্থবিজ্ঞানে বিএসসি ডিগ্রি।',
    },
    essentialSkills: {
      en: ['Linear Algebra, Calculus & Statistics', 'Deep Neural Networks (CNNs, Transformers)', 'Feature Engineering & Data Preprocessing', 'MLOps & Model Deployment Pipelines', 'Model Quantization & Inference Optimization'],
      bn: ['লিনিয়ার অ্যালজেব্রা, ক্যালকুলাস ও পরিসংখ্যান', 'ডিপ নিউরাল নেটওয়ার্ক (সিএনএন, ট্রান্সফরমার)', 'ফিচার ইঞ্জিনিয়ারিং ও ডাটা প্রসেসিং', 'MLOps ও মডেল ডিপ্লয়মেন্ট', 'মডেল কোয়ান্টাইজেশন ও স্পিড অপটিমাইজেশন'],
    },
    languagesAndTools: {
      en: ['Python (NumPy, Pandas, Scikit-learn)', 'PyTorch / TensorFlow', 'Hugging Face Transformers', 'LangChain / LlamaIndex', 'FastAPI', 'Docker', 'MLflow / Weights & Biases'],
      bn: ['পাইথন (নামপাই, পান্ডাস, সাইকিট-লার্ন)', 'পাইটর্চ / টেনসরফ্লো', 'হাগিং ফেস', 'ল্যাংচেইন / লামা-ইনডেক্স', 'ফাস্টএপিআই', 'ডকার', 'এমএলফ্লো'],
    },
    learningRoadmap: {
      beginner: {
        en: 'Learn Python programming, numerical mathematics (matrix multiplication, gradients), Pandas data analysis, and basic regression/classification.',
        bn: 'পাইথন, ভেক্টর ও ম্যাট্রিক্স ম্যাথ, পান্ডাস দিয়ে ডাটা ক্লিন এবং রিগ্রেশন/ক্লাসিফিকেশন মডেল তৈরি।',
      },
      intermediate: {
        en: 'Build deep learning models using PyTorch, understand Backpropagation, implement CNNs for computer vision, and fine-tune NLP models.',
        bn: 'পাইটর্চ দিয়ে ডিপ লার্নিং, কম্পিউটার ভিশন সিএনএন মডেল এবং এনএলপি টেক্সট প্রসেসিং শেখা।',
      },
      advanced: {
        en: 'Master Generative AI, Retrieval-Augmented Generation (RAG) with vector databases, LLM fine-tuning (LoRA/QLoRA), and containerized MLOps pipelines.',
        bn: 'জেনারেটিভ এআই, ভেক্টর ডিবি দিয়ে RAG আর্কিটেকচার, এলএলএম ফাইন টিউনিং ও প্রোডাকশন MLOps ডিপ্লয়মেন্ট।',
      },
    },
    projectsAndPortfolio: {
      en: 'Develop an end-to-end Bengali Language Chatbot with RAG, an automated medical imaging classifier, and an open-source Hugging Face model/space.',
      bn: 'RAG ভিত্তিক বাংলা চ্যাটবট, কম্পিউটার ভিশন দিয়ে ইমেজ ক্লাসিফায়ার এবং হাগিং ফেসে ওপেন মডেল পাবলিশ করা।',
    },
    internshipAndJobs: {
      en: 'AI Research Intern, Junior ML Engineer, Computer Vision Engineer at research labs, enterprise AI companies, and multinational tech firms.',
      bn: 'এআই রিসার্চ ইন্টার্ন, জুনিয়র মেশিন লার্নিং ইঞ্জিনিয়ার, কম্পিউটার ভিশন স্পেশালিস্ট হিসেবে এআই ল্যাব ও ফার্মে ক্যারিয়ার।',
    },
    interviewPrep: {
      en: 'Be ready to derive mathematical cost functions on a whiteboard, explain Transformer attention mechanisms, and design scalable ML APIs.',
      bn: 'লস ফাংশন ও গ্রেডিয়েন্ট ডেসেন্ট গাণিতিকভাবে প্রমাণ, ট্রান্সফরমার অ্যাটেনশন আর্কিটেকচার ব্যাখ্যা এবং এমএল এপিআই ডিজাইন।',
    },
    careerGrowth: {
      en: 'Junior ML Engineer → Senior AI Engineer → Lead AI Architect → Head of AI / Chief Scientific Officer.',
      bn: 'জুনিয়র এমএল ইঞ্জিনিয়ার → সিনিয়র এআই ইঞ্জিনিয়ার → লিড এআই আর্কিটেক্ট → হেড অব এআই বা চিফ সায়েন্টিফিক অফিসার।',
    },
  },
  {
    id: 'data_science',
    title: '3. Data Scientist / Data Analyst',
    titleBn: '৩. ডাটা সায়েন্টিস্ট / ডাটা অ্যানালিস্ট',
    category: 'Technical',
    icon: '📊',
    accentColor: '#F59E0B',
    overview: {
      en: 'Extract strategic insights from massive datasets, build predictive statistical models, and communicate actionable business intelligence through dashboards.',
      bn: 'বিপুল পরিমাণ ডাটা থেকে ব্যবসায়িক সিদ্ধান্ত গ্রহণে পরিসংখ্যানভিত্তিক প্রেডিকশন এবং ইন্টারঅ্যাক্টিভ ড্যাশবোর্ড তৈরি করা।',
    },
    education: {
      en: 'B.Sc. in CSE, Statistics, Mathematics, SWE, Economics, or Business Information Systems.',
      bn: 'সিএসই, পরিসংখ্যান, গণিত, সফটওয়্যার ইঞ্জিনিয়ারিং বা অর্থনীতিতে বিএসসি ডিগ্রি।',
    },
    essentialSkills: {
      en: ['Exploratory Data Analysis (EDA)', 'Hypothesis Testing & A/B Experimentation', 'Statistical Predictive Modeling', 'Data Visualization & Executive Storytelling', 'Advanced SQL & Data Warehousing'],
      bn: ['এক্সপ্লোরেটরি ডাটা অ্যানালাইসিস (EDA)', 'হাইপোথিসিস টেস্টিং ও A/B টেস্টিং', 'পরিসংখ্যানভিত্তিক প্রেডিক্টিভ মডেলিং', 'ডাটা ভিজ্যুয়ালাইজেশন ও বিজনেস প্রেজেন্টেশন', 'অ্যাডভান্সড এসকিউএল ও ডাটা ওয়্যারহাউজিং'],
    },
    languagesAndTools: {
      en: ['Advanced SQL', 'Python (Pandas, Seaborn, Plotly)', 'Tableau / Microsoft Power BI', 'Snowflake / BigQuery', 'Excel (Power Query, VBA)', 'R'],
      bn: ['অ্যাডভান্সড এসকিউএল', 'পাইথন (পান্ডাস, সিবর্ন)', 'ট্যাবলো / পাওয়ার বিআই', 'স্নোফ্লেক / বিগকোয়ারি', 'এক্সেল পাওয়ার কোয়েরি', 'আর (R)'],
    },
    learningRoadmap: {
      beginner: {
        en: 'Master complex multi-table SQL queries, window functions, Excel data analysis, and descriptive statistical metrics.',
        bn: 'মাল্টিপল টেবিল এসকিউএল জয়েন, উইন্ডো ফাংশন, এক্সেল ডাটা অ্যানালাইসিস ও মৌলিক পরিসংখ্যান শেখা।',
      },
      intermediate: {
        en: 'Master Python EDA with Pandas, create interactive Power BI dashboards, and conduct A/B testing statistical analyses.',
        bn: 'পাইথন দিয়ে ডাটা ক্লিনিং, পাওয়ার বিআই ড্যাশবোর্ড তৈরি এবং A/B টেস্টিংয়ের মাধ্যমে ব্যবসায়িক ফলাফল বিশ্লেষণ।',
      },
      advanced: {
        en: 'Implement time-series forecasting, predictive customer lifetime value models, and cloud data warehouse pipelines in BigQuery.',
        bn: 'টাইম-সিরিজ ফোরকাস্টিং, গ্রাহক আচরণ প্রেডিকশন এবং ক্লাউড বিগকোয়ারি ডাটা পাইপলাইন পরিচালনা।',
      },
    },
    projectsAndPortfolio: {
      en: 'Publish an interactive Power BI sales intelligence dashboard with live drill-downs and a Kaggle notebook solving a real-world predictive churn problem.',
      bn: 'লাইভ পাওয়ার বিআই বিজনেস ইন্টেলিজেন্স ড্যাশবোর্ড এবং ক্যাগল (Kaggle)-এ প্রেডিক্টিভ ডাটা সায়েন্স নোটবুক তৈরি।',
    },
    internshipAndJobs: {
      en: 'Data Analyst Intern, Junior Business Intelligence Analyst, Data Scientist at telecommunications, fintech banks, e-commerce, and logistics firms.',
      bn: 'ডাটা অ্যানালিস্ট ইন্টার্ন, বিজনেস ইন্টেলিজেন্স স্পেশালিস্ট বা ডাটা সায়েন্টিস্ট হিসেবে টেলিকম, ব্যাংক বা ই-কমার্সে চাকরি।',
    },
    interviewPrep: {
      en: 'Master live SQL querying challenges (window functions, self-joins), case study business metrics (LTV, CAC, Retention), and statistical interpretations.',
      bn: 'লাইভ এসকিউএল কোডিং টেস্ট, ব্যবসায়িক মেট্রিক্স (LTV, CAC, Churn) বিশ্লেষণ এবং পরিসংখ্যানের বাস্তব প্রয়োগ ব্যাখ্যা।',
    },
    careerGrowth: {
      en: 'Junior Data Analyst → Data Scientist → Senior Analytics Manager → VP of Analytics / Chief Data Officer (CDO).',
      bn: 'জুনিয়র অ্যানালিস্ট → ডাটা সায়েন্টিস্ট → সিনিয়র অ্যানালিটিক্স ম্যানেজার → চিফ ডাটা অফিসার (CDO)।',
    },
  },
  {
    id: 'cybersecurity',
    title: '4. Cybersecurity Specialist',
    titleBn: '৪. সাইবার সিকিউরিটি স্পেশালিস্ট',
    category: 'Technical',
    icon: '🛡️',
    accentColor: '#EF4444',
    overview: {
      en: 'Protect critical infrastructure, corporate networks, and software applications against cyber threats, ransomware, vulnerabilities, and data breaches.',
      bn: 'আইটি অবকাঠামো, কর্পোরেট নেটওয়ার্ক ও সফটওয়্যারকে হ্যাকার ও সাইবার আক্রমণ থেকে সুরক্ষিত রাখা ও দুর্বলতা দূর করা।',
    },
    education: {
      en: 'B.Sc. in Computer Science & Engineering (CSE), Software Engineering (SWE), Information Technology, or recognized industry security certifications.',
      bn: 'সিএসই, সফটওয়্যার ইঞ্জিনিয়ারিং, আইটি অথবা সিকিউরিটি সার্টিফিকেশন সম্পন্ন গ্র্যাজুয়েট।',
    },
    essentialSkills: {
      en: ['Networking & Protocols (TCP/IP, DNS, SSL)', 'Penetration Testing & Ethical Hacking', 'OWASP Top 10 Web Security', 'Incident Response & Threat Hunting', 'Security Auditing & Compliance (ISO 27001)'],
      bn: ['নেটওয়ার্ক প্রোটোকল (টিসিপি/আইপি, ডিএনএস, এসএসএল)', 'পেনিট্রেশন টেস্টিং ও এথিক্যাল হ্যাকিং', 'OWASP টপ ১০ ওয়েব সিকিউরিটি', 'ইনসিডেন্ট রেসপন্স ও থ্রেট মনিটরিং', 'সিকিউরিটি অডিট ও কমপ্লায়েন্স'],
    },
    languagesAndTools: {
      en: ['Linux / Bash Scripting', 'Python for Security', 'Kali Linux', 'Burp Suite / OWASP ZAP', 'Wireshark', 'Metasploit', 'Splunk / SIEM Tools'],
      bn: ['লিনাক্স / ব্যাশ স্ক্রিপ্টিং', 'পাইথন স্ক্রিপ্টিং', 'কালি লিনাক্স', 'বার্প সুইট', 'ওয়্যারশার্ক', 'মেটাস্প্লয়েট', 'স্প্লাঙ্ক / SIEM'],
    },
    learningRoadmap: {
      beginner: {
        en: 'Master TCP/IP networking, Linux terminal administration, basic Python scripting, and fundamentals of the CompTIA Security+ syllabus.',
        bn: 'টিসিপি/আইপি নেটওয়ার্কিং, লিনাক্স কমান্ডলাইন, বেসিক পাইথন এবং সিকিউরিটির মূলনীতি আয়ত্ত করা।',
      },
      intermediate: {
        en: 'Learn web application vulnerability exploitation (SQL Injection, XSS, CSRF), Wireshark packet capture, and practice on TryHackMe/HackTheBox.',
        bn: 'ওয়েব ভার্নারেবিলিটি যেমন এসকিউএল ইনজেকশন ও ক্রস-সাইট স্ক্রিপ্টিং চিহ্নিতকরণ এবং ট্রাই-হ্যাক-মি প্ল্যাটফর্মে প্র্যাকটিস।',
      },
      advanced: {
        en: 'Perform Red Team adversary simulations, configure enterprise SIEM security log monitoring, and build automated DevSecOps pipelines.',
        bn: 'রেড টিম অ্যাডভার্সারি সিমুলেশন, এন্টারপ্রাইজ SIEM লগ মনিটরিং এবং সিআই/সিডি পাইপলাইনে সিকিউরিটি অটোমেশন।',
      },
    },
    projectsAndPortfolio: {
      en: 'Write and publish a comprehensive security audit vulnerability report on an open-source app and achieve a top 5% rank on TryHackMe or HackTheBox.',
      bn: 'একটি পূর্ণাঙ্গ সিকিউরিটি পেনিট্রেশন টেস্টিং রিপোর্ট প্রস্তুত করা এবং ট্রাই-হ্যাক-মি বা হ্যাক-দ্য-বক্সে সেরা র‍্যাঙ্ক অর্জন।',
    },
    internshipAndJobs: {
      en: 'SOC Analyst Tier 1, Junior Penetration Tester, Cybersecurity Consultant at banks, telecom giants, fintechs, and government security agencies.',
      bn: 'এসওসি (SOC) অ্যানালিস্ট, জুনিয়র পেনিট্রেশন টেস্টার, সিকিউরিটি কনসালট্যান্ট হিসেবে ব্যাংক ও আইটি সিকিউরিটি টিমে যোগদান।',
    },
    interviewPrep: {
      en: 'Demonstrate live packet analysis in Wireshark, explain how to remediate OWASP Top 10 vulnerabilities, and detail your incident containment protocols.',
      bn: 'ওয়্যারশার্ক প্যাকেট বিশ্লেষণ, OWASP দুর্বলতা দূর করার উপায় এবং সার্ভার হ্যাক হলে জরুরি পদক্ষেপ নেওয়ার নিয়ম ব্যাখ্যা।',
    },
    careerGrowth: {
      en: 'Security Analyst → Penetration Tester / Ethical Hacker → Lead DevSecOps Engineer → Chief Information Security Officer (CISO).',
      bn: 'সিকিউরিটি অ্যানালিস্ট → এথিক্যাল হ্যাকার / টেস্টার → লিড DevSecOps ইঞ্জিনিয়ার → চিফ ইনফরমেশন সিকিউরিটি অফিসার (CISO)।',
    },
  },
  {
    id: 'ui_ux',
    title: '5. UI/UX Designer',
    titleBn: '৫. ইউআই/ইউএক্স ডিজাইনার',
    category: 'Hybrid',
    icon: '🎨',
    accentColor: '#EC4899',
    overview: {
      en: 'Craft intuitive, accessible, and aesthetically engaging user interfaces and seamless user journeys across mobile apps, web platforms, and digital products.',
      bn: 'সহজ, ব্যবহারবান্ধব এবং দৃষ্টিনন্দন ডিজিটাল প্রোডাক্ট ও মোবাইল অ্যাপের ইন্টারফেস এবং ইউজার এক্সপেরিয়েন্স ডিজাইন করা।',
    },
    education: {
      en: 'B.Sc. in SWE, CSE, Multimedia & Creative Technology (MCT), Graphic Design, Human-Computer Interaction, or strong design portfolio.',
      bn: 'সফটওয়্যার ইঞ্জিনিয়ারিং, সিএসই, মাল্টিমিডিয়া টেকনোলজি (MCT) অথবা আকর্ষণীয় ডিজাইন পোর্টফোলিও।',
    },
    essentialSkills: {
      en: ['User Research & Persona Building', 'Wireframing & Information Architecture', 'Design Systems & Component Libraries', 'High-Fidelity Interactive Prototyping', 'WCAG Accessibility & Usability Testing'],
      bn: ['ইউজার রিসার্চ ও পারসোনা তৈরি', 'ওয়্যারফ্রেমিং ও ইনফরমেশন আর্কিটেকচার', 'ডিজাইন সিস্টেম ও কম্পোনেন্ট লাইব্রেরি', 'হাই-ফিডেলিটি ইন্টারঅ্যাক্টিভ প্রোটোটাইপিং', 'এক্সেসিবিলিটি (WCAG) ও ইউজার টেস্ট'],
    },
    languagesAndTools: {
      en: ['Figma (Auto-layout, Variables, Components)', 'FigJam', 'Adobe XD / Illustrator', 'Basic HTML/CSS understanding', 'Maze / UsabilityHub', 'Notion'],
      bn: ['ফিগমা (অটো-লেআউট, ভ্যারিয়েবল)', 'ফিগজ্যাম', 'অ্যাডোবি ইলাস্ট্রেটর', 'এইচটিএমএল ও সিএসএস বেসিকস', 'মেজ ইউজার টেস্টিং টুল'],
    },
    learningRoadmap: {
      beginner: {
        en: 'Learn visual design fundamentals: typography, color theory, 8pt spatial grid, visual hierarchy, and master Figma vector drawing tools.',
        bn: 'টাইপোগ্রাফি, কালার থিওরি, গ্রিড সিস্টেম, ভিজ্যুয়াল হায়ারার্কি এবং ফিগমা টুলের মৌলিক ব্যবহার শেখা।',
      },
      intermediate: {
        en: 'Conduct real user interviews, construct empathy maps, create interactive clickable prototypes, and build scalable reusable Figma design systems.',
        bn: 'ইউজার ইন্টারভিউ গ্রহণ, ইউজার জার্নি ম্যাপ তৈরি এবং ফিগমাতে রিয়্যুজ্যাবল ডিজাইন সিস্টেম তৈরি করা।',
      },
      advanced: {
        en: 'Design complex cross-platform responsive enterprise workflows, micro-interactions, WCAG AAA accessibility compliance, and developer token handoff.',
        bn: 'কমপ্লেক্স ড্যাশবোর্ড ডিজাইন, মাইক্রো-অ্যানিমেশন, আন্তর্জাতিক এক্সেসিবিলিটি স্ট্যান্ডার্ড এবং ডেভেলপার হ্যান্ডঅফ সিস্টেম।',
      },
    },
    projectsAndPortfolio: {
      en: 'Publish 2 in-depth Behance / Dribbble / Notion case studies showcasing the entire problem-solving process from user pain points to interactive prototype.',
      bn: 'বিহ্যান্স (Behance) বা ড্রিবলে ২টি পূর্ণাঙ্গ ইউজার রিসার্চভিত্তিক কেস স্টাডি ও ক্লিকযোগ্য প্রোটোটাইপ পাবলিশ করা।',
    },
    internshipAndJobs: {
      en: 'Junior Product Designer, UI/UX Design Intern, Interaction Designer at product-focused startups, tech agencies, and software houses.',
      bn: 'জুনিয়র প্রোডাক্ট ডিজাইনার, ইউআই/ইউএক্স ইন্টার্ন হিসেবে দেশি-বিদেশি স্টার্টআপ ও টেক কোম্পানিতে সুযোগ।',
    },
    interviewPrep: {
      en: 'Present a 30-minute deep-dive portfolio case study walkthrough, defend user-centric design trade-offs, and solve live 45-minute whiteboard design challenges.',
      bn: 'নিজের পোর্টফোলিও কেস স্টাডি প্রেজেন্টেশন, ডিজাইনের পেছনে লজিক ব্যাখ্যা এবং লাইভ হোয়াইটবোর্ড ডিজাইন চ্যালেঞ্জ সল্ভ করা।',
    },
    careerGrowth: {
      en: 'Junior UI/UX Designer → Product Designer → Senior Product Designer → Head of Design / VP of Design.',
      bn: 'জুনিয়র ডিজাইনার → প্রোডাক্ট ডিজাইনার → সিনিয়র প্রোডাক্ট ডিজাইনার → হেড অব ডিজাইন / ভিপি অব প্রোডাক্ট ডিজাইন।',
    },
  },
  {
    id: 'product_manager',
    title: '6. Product Manager',
    titleBn: '৬. প্রোডাক্ট ম্যানেজার',
    category: 'Management',
    icon: '🧭',
    accentColor: '#8B5CF6',
    overview: {
      en: 'Lead cross-functional teams of engineers, designers, and marketers to discover, prioritize, build, and launch successful digital products aligned with business goals.',
      bn: 'ইঞ্জিনিয়ার, ডিজাইনার ও বিজনেস টিমের সমন্বয়ে বাজার চাহিদা অনুযায়ী ডিজিটাল প্রোডাক্টের পরিকল্পনা ও সফল রিলিজ নিশ্চিত করা।',
    },
    education: {
      en: 'B.Sc. in SWE / CSE, BBA with Tech Minor, or multidisciplinary engineering and business management background.',
      bn: 'সফটওয়্যার ইঞ্জিনিয়ারিং, সিএসই বা বিবিএ ডিগ্রি এবং প্রযুক্তি ও বিজনেসের সমন্বিত অভিজ্ঞতা।',
    },
    essentialSkills: {
      en: ['Product Discovery & Market Research', 'Agile / Scrum Sprint Management', 'Feature Prioritization (RICE Framework)', 'Data-Driven Decision Making & KPI Tracking', 'Stakeholder & Cross-Functional Leadership'],
      bn: ['প্রোডাক্ট ডিসকভারি ও মার্কেট রিসার্চ', 'অ্যাজাইল ও স্ক্রাম স্প্রিন্ট পরিচালনা', 'ফিচার প্রায়োরিটাইজেশন (RICE ফ্রেমওয়ার্ক)', 'কেপিআই ও মেট্রিক্স পর্যবেক্ষণ', 'মাল্টি-টিম লিডারশিপ ও যোগাযোগ'],
    },
    languagesAndTools: {
      en: ['Jira / Linear', 'Confluence / Notion', 'Mixpanel / Google Analytics', 'Miro / Whimsical', 'Trello', 'SQL for PMs'],
      bn: ['জিরা / লিনিয়ার', 'কনফ্লুয়েন্স / নোশন', 'মিক্সপ্যানেল / গুগল অ্যানালিটিক্স', 'মিরো', 'বেসিক এসকিউএল'],
    },
    learningRoadmap: {
      beginner: {
        en: 'Understand Software Development Life Cycle (SDLC), learn how to write crisp User Stories with acceptance criteria, and study successful tech products.',
        bn: 'সফটওয়্যার ডেভেলপমেন্ট লাইফসাইকেল (SDLC), ইউজার স্টোরি লেখা এবং জনপ্রিয় অ্যাপের ফিচার মডেল বোঝা।',
      },
      intermediate: {
        en: 'Master product roadmapping, backlog grooming, competitive market analysis, and feature prioritization frameworks like MoSCoW and RICE.',
        bn: 'প্রোডাক্ট রোডম্যাপ তৈরি, ব্যাকলগ গ্রুমিং এবং RICE ফ্রেমওয়ার্ক দিয়ে অগ্রাধিকার নির্ধারণ শেখা।',
      },
      advanced: {
        en: 'Formulate Go-To-Market (GTM) rollout strategies, run multivariate A/B growth experiments, manage P&L unit economics, and negotiate across executive leaders.',
        bn: 'গো-টু-মার্কেট (GTM) স্ট্র্যাটেজি, A/B গ্রোথ এক্সপেরিমেন্ট এবং কোম্পানির ব্যবসায়িক আয়ের সাথে প্রোডাক্টের ভারসাম্য রক্ষা।',
      },
    },
    projectsAndPortfolio: {
      en: 'Author an exhaustive Product Requirements Document (PRD) detailing user personas, wireframes, and launch metrics for a novel fintech or healthtech feature.',
      bn: 'একটি নতুন ফিনটেক বা হেলথটেক ফিচারের জন্য পূর্ণাঙ্গ PRD (Product Requirements Document) ও রোডম্যাপ তৈরি।',
    },
    internshipAndJobs: {
      en: 'Associate Product Manager (APM), Product Operations Specialist, Junior PM at venture-backed startups and tech enterprises.',
      bn: 'অ্যাসোসিয়েট প্রোডাক্ট ম্যানেজার (APM), প্রোডাক্ট অপারেশন্স স্পেশালিস্ট হিসেবে গ্রোথ স্টার্টআপে ক্যারিয়ার শুরু।',
    },
    interviewPrep: {
      en: 'Master product sense inquiries ("How would you redesign Uber for seniors?"), metrics prioritization cases, and behavioral conflict resolution scenarios.',
      bn: 'প্রোডাক্ট সেন্স প্রশ্ন (যেমন: কোনো অ্যাপের ফিচার কীভাবে উন্নত করবেন), মেট্রিক্স ডিজাইন এবং ইঞ্জিনিয়ারদের সাথে মতভিন্নতা সমাধানের কেস স্টাডি।',
    },
    careerGrowth: {
      en: 'Associate PM → Product Manager → Senior PM → Group Product Manager → VP of Product / Chief Product Officer (CPO).',
      bn: 'অ্যাসোসিয়েট পিএম → প্রোডাক্ট ম্যানেজার → সিনিয়র পিএম → গ্রুপ প্রোডাক্ট ম্যানেজার → চিফ প্রোডাক্ট অফিসার (CPO)।',
    },
  },
  {
    id: 'business_analyst',
    title: '7. Business Analyst',
    titleBn: '৭. বিজনেস অ্যানালিস্ট',
    category: 'Management',
    icon: '📋',
    accentColor: '#06B6D4',
    overview: {
      en: 'Bridge the gap between enterprise business operations and IT solutions by eliciting requirements, analyzing processes, and architecting efficient workflows.',
      bn: 'ব্যবসায়িক কার্যক্রম ও আইটি সফটওয়্যার টিমের মধ্যে সমন্বয় করে ব্যবসার জটিল সমস্যা চিহ্নিত ও প্রযুক্তির মাধ্যমে সমাধান নিশ্চিত করা।',
    },
    education: {
      en: 'Bachelor of Business Administration (BBA), B.Sc. in SWE, CSE, Management Information Systems (MIS), or Industrial Engineering.',
      bn: 'বিবিএ, সফটওয়্যার ইঞ্জিনিয়ারিং, সিএসই, এমআইএস (MIS) বা ইন্ডাস্ট্রিয়াল ইঞ্জিনিয়ারিং ডিগ্রি।',
    },
    essentialSkills: {
      en: ['Business Process Model & Notation (BPMN 2.0)', 'Requirement Elicitation & Gap Analysis', 'Functional Requirements Specification (FRS)', 'Cost-Benefit Analysis & Financial Feasibility', 'User Acceptance Testing (UAT) Coordination'],
      bn: ['বিজনেস প্রসেস মডেলিং (BPMN 2.0)', 'রিকোয়ারমেন্ট সংগ্রহ ও গ্যাপ অ্যানালাইসিস', 'ফাংশনাল রিকোয়ারমেন্টস স্পেসিফিকেশন (FRS)', 'খরচ-লাভের সম্ভাব্যতা যাচাই', 'ইউজার অ্যাকসেপ্টেন্স টেস্টিং (UAT) পরিচালনা'],
    },
    languagesAndTools: {
      en: ['Microsoft Visio / Lucidchart', 'Advanced Microsoft Excel (VBA, PowerQuery)', 'SQL Queries', 'Jira / Confluence', 'Enterprise Architect / Power BI'],
      bn: ['মাইক্রোসফট ভিসিও / লুসিডচার্ট', 'অ্যাডভান্সড এক্সেল (VBA, পাওয়ার কোয়েরি)', 'এসকিউএল কোয়েরি', 'জিরা', 'পাওয়ার বিআই'],
    },
    learningRoadmap: {
      beginner: {
        en: 'Learn business fundamentals, organizational structures, workflow flowcharting, and documenting clear stakeholder requirements.',
        bn: 'ব্যবসায়িক সংগঠন কাঠামো, প্রসেস ফ্লোচার্ট আঁকা এবং স্টেকহোল্ডারদের সাথে আলোচনার নিয়মাবলি শেখা।',
      },
      intermediate: {
        en: 'Master BPMN 2.0 notation, write comprehensive Software Requirement Specifications (SRS/FRS), and run SQL queries to validate transactional data.',
        bn: 'BPMN 2.0 স্ট্যান্ডার্ডে প্রসেস ডায়াগ্রাম, পূর্ণাঙ্গ SRS ডকুমেন্টেশন তৈরি ও এসকিউএল দিয়ে ডাটা ভ্যালিডেশন।',
      },
      advanced: {
        en: 'Lead Enterprise Resource Planning (ERP) transformations, enterprise change management, risk assessments, and executive strategy presentations.',
        bn: 'ইআরপি (ERP) সিস্টেম সফটওয়্যার বাস্তবায়ন, বড় প্রতিষ্ঠানের টেকনোলজি রূপান্তর এবং ঝুঁকি নিরুপণ।',
      },
    },
    projectsAndPortfolio: {
      en: 'Create a complete Business Process Re-engineering case study demonstrating "As-Is" vs "To-Be" workflow optimization and 25% cost reduction for a retail bank.',
      bn: 'একটি ব্যাংকিং বা রিটেল প্রতিষ্ঠানের জটিল প্রসেস অপটিমাইজেশনের ওপর "As-Is" ও "To-Be" ডায়াগ্রামসহ কেস স্টাডি।',
    },
    internshipAndJobs: {
      en: 'Junior Business Analyst, Systems Analyst, IT Management Consultant at banking corporations, FMCG giants, and IT service providers.',
      bn: 'জুনিয়র বিজনেস অ্যানালিস্ট, সিস্টেম অ্যানালিস্ট বা আইটি কনসালট্যান্ট হিসেবে ব্যাংক, করপোরেট ও সফটওয়্যার কোম্পানিতে সুযোগ।',
    },
    interviewPrep: {
      en: 'Simulate live requirement elicitation interviews with simulated difficult clients, solve business bottleneck case studies, and write clear acceptance criteria.',
      bn: 'ক্লায়েন্টের কাছ থেকে রিকোয়ারমেন্ট আদায়ের লাইভ মক ইন্টারভিউ, প্রসেস বটলনেক সমাধান ও অ্যাকসেপ্টেন্স ক্রাইটেরিয়া তৈরি।',
    },
    careerGrowth: {
      en: 'Junior BA → Business Analyst → Senior Business Analyst → Lead Business Architect → VP of Operations / Strategy Director.',
      bn: 'জুনিয়র বিএ → বিজনেস অ্যানালিস্ট → সিনিয়র বিজনেস অ্যানালিস্ট → লিড আর্কিটেক্ট → স্ট্র্যাটেজি / অপারেশন্স ডিরেক্টর।',
    },
  },
];

const LEVEL_6_QUESTIONS = [
  {
    id: 'l6_q1',
    promptEn: 'Which career path focuses primarily on building deep neural network architectures, LLM pipelines, and fine-tuning AI models?',
    promptBn: 'কোন ক্যারিয়ারের মূল কাজ ডিপ নিউরাল নেটওয়ার্ক আর্কিটেকচার, এলএলএম পাইপলাইন তৈরি এবং এআই মডেল ফাইন-টিউনিং করা?',
    options: [
      { id: 'a', textEn: 'AI / Machine Learning Engineer', textBn: 'এআই / মেশিন লার্নিং ইঞ্জিনিয়ার' },
      { id: 'b', textEn: 'Printing Press Assistant', textBn: 'ছাপাখানার সহকারী' },
      { id: 'c', textEn: 'Building Security Guard', textBn: 'ভবন নিরাপত্তা প্রহরী' },
      { id: 'd', textEn: 'Cashier only', textBn: 'শুধুমাত্র ক্যাশিয়ার' },
    ],
    correctOptionId: 'a',
    explanationEn: 'AI/ML Engineers specialize in statistical learning algorithms, deep neural nets (CNNs, Transformers), and deploying machine learning pipelines.',
    explanationBn: 'এআই ও মেশিন লার্নিং ইঞ্জিনিয়াররা পাইটর্চ, নিউরাল নেটওয়ার্ক এবং জেনারেটিভ এআই মডেল নিয়ে গবেষণা ও ডেভেলপমেন্ট পরিচালনা করেন।',
  },
  {
    id: 'l6_q2',
    promptEn: 'What is the standard framework used by Product Managers to score and prioritize features based on Reach, Impact, Confidence, and Effort?',
    promptBn: 'প্রোডাক্ট ম্যানেজাররা রিচ, ইমপ্যাক্ট, কনফিডেন্স ও এফোর্ট বিবেচনা করে ফিচারকে স্কোরিং করার জন্য কোন ফ্রেমওয়ার্ক ব্যবহার করেন?',
    options: [
      { id: 'a', textEn: 'RICE Prioritization Framework', textBn: 'রাইস (RICE) ফ্রেমওয়ার্ক' },
      { id: 'b', textEn: 'Random Dice Rolling', textBn: 'লটারির মাধ্যমে সিদ্ধান্ত' },
      { id: 'c', textEn: 'Ignoring all customer feedback', textBn: 'গ্রাহকের মতামত উপেক্ষা করা' },
      { id: 'd', textEn: 'Alphabetical order', textBn: 'বর্ণানুক্রমিক তালিকা' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The RICE Framework (Reach, Impact, Confidence, Effort) is an industry-standard formula used by PMs to quantify and prioritize product initiatives.',
    explanationBn: 'RICE ফ্রেমওয়ার্কের মাধ্যমে হিসাব করে বের করা হয় কোন ফিচারটি গ্রাহকদের সবচেয়ে বেশি উপকারে আসবে এবং ব্যবসায়িক প্রবৃদ্ধি আনবে।',
  },
  {
    id: 'l6_q3',
    promptEn: 'A student passionate about creating visual design systems, wireframes, and conducting usability tests should pursue which role?',
    promptBn: 'যে শিক্ষার্থী আকর্ষণীয় ডিজাইন সিস্টেম, ওয়্যারফ্রেম ও ব্যবহারযোগ্যতা পরীক্ষা করতে ভালোবাসে, তার কোন ক্যারিয়ার বেছে নেওয়া উচিত?',
    options: [
      { id: 'a', textEn: 'UI/UX Designer', textBn: 'ইউআই/ইউএক্স ডিজাইনার (UI/UX Designer)' },
      { id: 'b', textEn: 'Civil Road Surveyor', textBn: 'সড়ক পরিমাপক' },
      { id: 'c', textEn: 'Network Cable Puller', textBn: 'কেবল মেরামতকারী' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'UI/UX Designers conduct user research, craft wireframes and interactive Figma prototypes, and ensure accessible, beautiful digital experiences.',
    explanationBn: 'ইউআই/ইউএক্স ডিজাইনাররা ব্যবহারকারীর সুবিধা অনুযায়ী ফিগমাতে ওয়্যারফ্রেম, প্রোটোটাইপ এবং ইন্টারফেস ডিজাইন করেন।',
  },
  {
    id: 'l6_q4',
    promptEn: 'What essential toolchain and security guidelines are vital for a Cybersecurity Specialist to master?',
    promptBn: 'একজন সাইবার সিকিউরিটি স্পেশালিস্টের জন্য কোন টুল ও গাইডলাইনগুলো আয়ত্ত করা অপরিহার্য?',
    options: [
      { id: 'a', textEn: 'Kali Linux, Wireshark, Burp Suite, and OWASP Top 10', textBn: 'কালি লিনাক্স, ওয়্যারশার্ক, বার্প সুইট ও OWASP টপ ১০' },
      { id: 'b', textEn: 'Drawing comic strips', textBn: 'কমিকস আঁকা' },
      { id: 'c', textEn: 'Playing music offline', textBn: 'গান শোনা' },
      { id: 'd', textEn: 'Using default admin passwords everywhere', textBn: 'সব জায়গায় সাধারণ পাসওয়ার্ড ব্যবহার' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Cybersecurity professionals use tools like Kali Linux, Wireshark, and Burp Suite to audit systems and defend against OWASP Top 10 vulnerabilities.',
    explanationBn: 'কালি লিনাক্স, বার্প সুইট এবং OWASP টপ ১০ সিকিউরিটি রুলস সাইবার আক্রমণ ঠেকাতে বিশ্বব্যাপী স্ট্যান্ডার্ড।',
  },
  {
    id: 'l6_q5',
    promptEn: 'Which role bridges the gap between commercial business stakeholders and software engineering teams by defining BPMN process flows and requirement specifications?',
    promptBn: 'কোন ভূমিকাটি ব্যবসায়িক স্টেকহোল্ডার ও ইঞ্জিনিয়ারদের মাঝে সমন্বয় ঘটিয়ে BPMN প্রসেস ফ্লো ও রিকোয়ারমেন্ট নির্ধারণ করে?',
    options: [
      { id: 'a', textEn: 'Business Analyst (BA)', textBn: 'বিজনেস অ্যানালিস্ট (Business Analyst)' },
      { id: 'b', textEn: 'Security guard', textBn: 'ভবন প্রহরী' },
      { id: 'c', textEn: 'Chef', textBn: 'বাবুর্চি' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Business Analysts elicit stakeholder needs, model workflows using BPMN 2.0, and write clear functional specifications for dev teams.',
    explanationBn: 'বিজনেস অ্যানালিস্টরা প্রতিষ্ঠানের ব্যবসায়িক প্রক্রিয়া পর্যালোচনা করে সফটওয়্যার টিমের জন্য সুনির্দিষ্ট কার্যপ্রণালী তৈরি করেন।',
  },
];

export const Level6CareerRoadmap: React.FC<Level6CareerRoadmapProps> = ({
  node: _node,
  user: _user,
  onComplete,
  lang,
}) => {
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [inQuiz, setInQuiz] = useState<boolean>(false);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  const totalCards = CAREER_PATHS.length; // 7 career cards
  const career = CAREER_PATHS[currentCardIndex];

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

  const currentQ = LEVEL_6_QUESTIONS[currentQIndex];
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
    if (currentQIndex < LEVEL_6_QUESTIONS.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {!inQuiz ? (
        /* =================================================================== */
        /* 7 SEQUENTIAL CAREER ROADMAP CARDS                                   */
        /* =================================================================== */
        <div className="space-y-4">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-questLime">
              <Briefcase className="w-4 h-4" />
              <span>
                {lang === 'bn'
                  ? `ক্যারিয়ার রোডম্যাপ • ট্র্যাক ${currentCardIndex + 1} / ${totalCards}`
                  : `Career Roadmap Hub • Track ${currentCardIndex + 1} of ${totalCards}`}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {CAREER_PATHS.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    currentCardIndex === idx ? 'w-5 bg-questLime shadow-lime-glow-sm' : 'w-2 bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Sequential Career Path Card */}
          <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 shadow-xl space-y-4 animate-fadeIn">
            {/* Card Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-3 gap-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{career.icon}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider"
                      style={{
                        backgroundColor: `${career.accentColor}25`,
                        color: career.accentColor,
                        border: `1px solid ${career.accentColor}50`,
                      }}
                    >
                      {career.category} Career Track
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold">
                      {currentCardIndex + 1} of {totalCards}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-slate-100 mt-0.5">
                    {lang === 'bn' ? career.titleBn : career.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* 1. Career Introduction and Overview */}
            <div className="p-3.5 rounded-game-lg bg-[#0E1A2C] border border-slate-800 text-xs text-slate-300 leading-relaxed">
              <p className="font-semibold text-slate-200">
                {lang === 'bn' ? career.overview.bn : career.overview.en}
              </p>
            </div>

            {/* 2 & 3. Educational Background & Essential Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {/* Educational Background */}
              <div className="p-3 rounded-game-lg bg-[#0E1A2C] border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-discoveryBlue text-[11px] uppercase tracking-wider">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'প্রয়োজনীয় শিক্ষাগত যোগ্যতা' : 'Educational Background'}</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  {lang === 'bn' ? career.education.bn : career.education.en}
                </p>
              </div>

              {/* Essential Skills */}
              <div className="p-3 rounded-game-lg bg-[#0E1A2C] border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-questLime text-[11px] uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'অপরিহার্য মূল দক্ষতাসমূহ' : 'Essential Core Skills'}</span>
                </div>
                <ul className="space-y-1 text-slate-300">
                  {(lang === 'bn' ? career.essentialSkills.bn : career.essentialSkills.en).map((sk, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-questLime shrink-0" />
                      <span>{sk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 4. Programming Languages & Relevant Tools */}
            <div className="p-3 rounded-game-lg bg-[#0E1A2C] border border-slate-800 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-amber-400 text-[11px] uppercase tracking-wider">
                <Code className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'প্রোগ্রামিং ভাষা ও ইন্ডাস্ট্রি টুলচেইন' : 'Programming Languages & Industry Toolchain'}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(lang === 'bn' ? career.languagesAndTools.bn : career.languagesAndTools.en).map((tool, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-game text-[11px] font-bold bg-[#1A2638] text-slate-200 border border-slate-700"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* 5. Beginner-to-Advanced Learning Roadmap */}
            <div className="p-3.5 rounded-game-lg bg-[#0E1A2C] border border-slate-800 space-y-2.5">
              <span className="font-black text-slate-200 uppercase text-[10px] tracking-wider block">
                {lang === 'bn' ? 'লার্নিং রোডম্যাপ: সূচনা থেকে অ্যাডভান্সড' : 'Beginner-to-Advanced Learning Roadmap'}
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                {/* Beginner */}
                <div className="p-2.5 rounded-game bg-[#142336] border border-slate-700 space-y-1">
                  <div className="flex items-center gap-1 text-[10px] font-black uppercase text-emerald-400">
                    <span>🌱</span>
                    <span>{lang === 'bn' ? '১. শিক্ষানবিস স্তর' : '1. Beginner Stage'}</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    {lang === 'bn' ? career.learningRoadmap.beginner.bn : career.learningRoadmap.beginner.en}
                  </p>
                </div>
                {/* Intermediate */}
                <div className="p-2.5 rounded-game bg-[#142336] border border-slate-700 space-y-1">
                  <div className="flex items-center gap-1 text-[10px] font-black uppercase text-discoveryBlue">
                    <span>⚡</span>
                    <span>{lang === 'bn' ? '২. মধ্যম স্তর' : '2. Intermediate Stage'}</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    {lang === 'bn' ? career.learningRoadmap.intermediate.bn : career.learningRoadmap.intermediate.en}
                  </p>
                </div>
                {/* Advanced */}
                <div className="p-2.5 rounded-game bg-[#142336] border border-slate-700 space-y-1">
                  <div className="flex items-center gap-1 text-[10px] font-black uppercase text-questLime">
                    <span>🚀</span>
                    <span>{lang === 'bn' ? '৩. অ্যাডভান্সড প্রো স্তর' : '3. Advanced Pro'}</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    {lang === 'bn' ? career.learningRoadmap.advanced.bn : career.learningRoadmap.advanced.en}
                  </p>
                </div>
              </div>
            </div>

            {/* 6 & 7. Practical Projects & Internship/Job Opportunities */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-game-lg bg-[#0E1A2C] border border-slate-800 space-y-1">
                <span className="font-bold text-slate-200 text-[11px] block">
                  📁 {lang === 'bn' ? 'বাস্তব প্রজেক্ট ও পোর্টফোলিও চাহিদা' : 'Practical Projects & Portfolio'}
                </span>
                <p className="text-slate-300 leading-relaxed">
                  {lang === 'bn' ? career.projectsAndPortfolio.bn : career.projectsAndPortfolio.en}
                </p>
              </div>

              <div className="p-3 rounded-game-lg bg-[#0E1A2C] border border-slate-800 space-y-1">
                <span className="font-bold text-slate-200 text-[11px] block">
                  💼 {lang === 'bn' ? 'ইন্টার্নশিপ ও চাকরির সুযোগ' : 'Internship & Job Opportunities'}
                </span>
                <p className="text-slate-300 leading-relaxed">
                  {lang === 'bn' ? career.internshipAndJobs.bn : career.internshipAndJobs.en}
                </p>
              </div>
            </div>

            {/* 8 & 9. Interview Prep & Career Growth */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-game-lg bg-[#0E1A2C] border border-slate-800 space-y-1">
                <span className="font-bold text-slate-200 text-[11px] block">
                  🎯 {lang === 'bn' ? 'ইন্টারভিউ প্রস্তুতি কৌশল' : 'Interview Preparation'}
                </span>
                <p className="text-slate-300 leading-relaxed">
                  {lang === 'bn' ? career.interviewPrep.bn : career.interviewPrep.en}
                </p>
              </div>

              <div className="p-3 rounded-game-lg bg-[#0E1A2C] border border-slate-800 space-y-1">
                <span className="font-bold text-slate-200 text-[11px] block">
                  📈 {lang === 'bn' ? 'ক্যারিয়ার পদোন্নতি ও ভবিষ্যৎ প্রবৃদ্ধি' : 'Career Growth & Future'}
                </span>
                <p className="text-slate-300 leading-relaxed">
                  {lang === 'bn' ? career.careerGrowth.bn : career.careerGrowth.en}
                </p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <button
                disabled={currentCardIndex === 0}
                onClick={handlePrevCard}
                className="px-4 py-2 rounded-game bg-[#1E3148] hover:bg-[#253B56] text-xs font-bold text-slate-300 disabled:opacity-30 disabled:pointer-events-none flex items-center space-x-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'পূর্ববর্তী ক্যারিয়ার' : 'Previous Career'}</span>
              </button>

              <button
                onClick={handleNextCard}
                className="px-5 py-2.5 rounded-game bg-questLime hover:bg-questLime-hover text-midnight text-xs font-black shadow-lime-glow flex items-center space-x-1.5 transition-transform active:scale-95"
              >
                <span>
                  {currentCardIndex < totalCards - 1
                    ? lang === 'bn'
                      ? 'পরবর্তী ক্যারিয়ার'
                      : 'Next Career Path'
                    : lang === 'bn'
                    ? 'ক্যারিয়ার কুইজ শুরু করুন'
                    : 'Start Career Quiz'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* =================================================================== */
        /* LEVEL 6 QUIZ: 5 CAREER QUESTIONS WITH INSTANT EDUCATIONAL FEEDBACK  */
        /* =================================================================== */
        <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 space-y-4 animate-fadeIn">
          {/* Quiz Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-discoveryBlue/20 text-discoveryBlue border border-discoveryBlue/40">
                {lang === 'bn' ? 'ক্যারিয়ার মূল্যায়ন কুইজ' : 'Career Master Quiz'}
              </span>
              <h4 className="text-sm font-black text-slate-100 mt-1">
                {lang === 'bn'
                  ? `প্রশ্ন ${currentQIndex + 1} / ${LEVEL_6_QUESTIONS.length}`
                  : `Question ${currentQIndex + 1} of ${LEVEL_6_QUESTIONS.length}`}
              </h4>
            </div>
            <div className="flex items-center gap-1">
              {LEVEL_6_QUESTIONS.map((q, idx) => (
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
                  : lang === 'bn' ? '✗ ভুল উত্তর — সঠিক তথ্য ও ক্যারিয়ার নির্দেশনা:' : '✗ Incorrect — Official Career Insight:'}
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
                  {currentQIndex < LEVEL_6_QUESTIONS.length - 1
                    ? lang === 'bn'
                      ? 'পরবর্তী প্রশ্ন'
                      : 'Next Question'
                    : lang === 'bn'
                    ? 'লেভেল ৬ সম্পন্ন করুন ও আনলক করুন'
                    : 'Complete Level 6 & Unlock Finale'}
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
