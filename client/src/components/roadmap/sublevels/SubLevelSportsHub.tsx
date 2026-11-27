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

interface SubLevelSportsHubProps {
  node: RoadmapNodeItem;
  user?: UserProfile | null;
  onComplete: () => void;
  onClose: () => void;
  lang: 'en' | 'bn';
}

const SPORTS_CARDS = [
  {
    cardNum: 1,
    title: 'Card 1: DIU Sports & Ground Introduction',
    titleBn: 'কার্ড ১: ডিআইইউ স্পোর্টস কমপ্লেক্স ও খেলার মাঠ পরিচিতি',
    icon: '🏟️',
    bgImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'International standard stadium, athletic track, and vibrant sports culture',
    subtitleBn: 'আন্তর্জাতিক মানের স্টেডিয়াম, অ্যাথলেটিক ট্র্যাক ও ক্রীড়া চর্চা',
    content: [
      {
        heading: 'Expansive Campus Sports Infrastructure',
        headingBn: 'ক্যাম্পাস ক্রীড়া অবকাঠামো',
        desc: 'Daffodil Smart City boasts an expansive green sports arena featuring a full-sized natural grass football turf, Olympic-standard red sprint track, multiple cricket practice nets, outdoor basketball court, and a covered indoor recreation complex.',
        descBn: 'ড্যাফোডিল স্মার্ট সিটিতে রয়েছে আন্তর্জাতিক মানের পূর্ণাঙ্গ ফুটবল মাঠ, অলিম্পিক লাল রানিং ট্র্যাক, ক্রিকেট প্র্যাকটিস নেট, বাস্কেটবল কোর্ট এবং সুসজ্জিত ইনডোর গেমস এরিনা।',
      },
      {
        heading: 'Night Sports & Department Derby Championships',
        headingBn: 'ফ্লাডলাইট নাইট টুর্নামেন্ট ও ডিপার্টমেন্ট ডার্বি',
        desc: 'Surrounded by 4 towering stadium floodlight pylons, the arena hosts exhilarating night football and cricket matches. Every year, over 20,000 students cheer during the high-stakes DIU Department Derby, Chancellor Cup, and Inter-University Tournaments.',
        descBn: '৪টি শক্তিশালী ফ্লাডলাইট টাওয়ারের কারণে রাতেও ম্যাচ অনুষ্ঠিত হয়। প্রতি বছর জাঁকজমকপূর্ণ ডিপার্টমেন্ট ডার্বি ও চ্যান্সেলর কাপে হাজার হাজার শিক্ষার্থী উল্লাসে মেতে ওঠে।',
      },
    ],
  },
  {
    cardNum: 2,
    title: 'Card 2: Cricket',
    titleBn: 'কার্ড ২: ক্রিকেট',
    icon: '🏏',
    bgImage: 'https://images.unsplash.com/photo-1531415074868-036b1c57e3b0?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'National Champions of the Bangabandhu Inter-University Sports Championship',
    subtitleBn: 'বঙ্গবন্ধু আন্তঃবিশ্ববিদ্যালয় ক্রিকেট চ্যাম্পিয়ন দল',
    content: [
      {
        heading: 'Sport Overview & Basic Rules',
        headingBn: 'খেলার সংক্ষিপ্ত নিয়মাবলি',
        desc: 'Played between two teams of 11 players across T20 and One-Day formats, where batting and bowling teams compete to score runs while taking wickets within set over limits.',
        descBn: '১১ জনের দুটি দলের মধ্যে টি-টোয়েন্টি ও ওয়ানডে ফরম্যাটে খেলা হয়। নির্ধারিত ওভারে সর্বোচ্চ রান সংগ্রহকারী দল বিজয়ী ঘোষিত হয়।',
      },
      {
        heading: 'How to Join & Training at DIU',
        headingBn: 'ডিআইইউ ক্রিকেট দলে সুযোগ ও প্রশিক্ষণ',
        desc: 'Open seasonal trials are conducted every semester by the DIU Physical Education Office and Sports Club. Selected varsity players receive professional coaching, specialized fitness conditioning, and access to dedicated practice turf nets.',
        descBn: 'প্রতি সেমিস্টারে উন্মুক্ত ট্রায়ালের মাধ্যমে বিশ্ববিদ্যালয়ের ক্রিকেট দল গঠন করা হয়। নির্বাচিত খেলোয়াড়রা প্রফেশনাল কোচের অধীনে অনুশীলনের সুযোগ পান।',
      },
      {
        heading: 'Verified DIU Achievements',
        headingBn: 'ডিআইইউ ক্রিকেট দলের অর্জন',
        desc: 'Gold Medalists and National Champions at the Bangabandhu Inter-University Sports Championship; regular champions of private university cricket tournaments.',
        descBn: 'বঙ্গবন্ধু আন্তঃবিশ্ববিদ্যালয় স্পোর্টস চ্যাম্পিয়নশিপে স্বর্ণপদক ও চ্যাম্পিয়ন হওয়ার গৌরব এবং জাতীয় পর্যায়ে শীর্ষস্থান।',
      },
    ],
  },
  {
    cardNum: 3,
    title: 'Card 3: Football',
    titleBn: 'কার্ড ৩: ফুটবল',
    icon: '⚽',
    bgImage: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'The beautiful game on an international standard natural grass pitch',
    subtitleBn: 'আন্তর্জাতিক মানের প্রাকৃতিক সবুজ মাঠে ফুটবলের রোমাঞ্চ',
    content: [
      {
        heading: 'Sport Overview & Basic Rules',
        headingBn: 'খেলার নিয়মাবলি',
        desc: 'Two 11-player squads compete in a 90-minute regulation match to propel the ball into the opposing net without hand contact (except goalkeepers within their penalty box).',
        descBn: '১১ জনের দুটি দল ৯০ মিনিটের ম্যাচে পায়ে বল ড্রিবলিং ও পাসিংয়ের মাধ্যমে বিপক্ষের জালে গোল করার জন্য প্রতিদ্বন্দ্বিতা করে।',
      },
      {
        heading: 'DIU Varsity Trials & Tournaments',
        headingBn: 'ফুটবল টিমে অংশগ্রহণ ও টুর্নামেন্ট',
        desc: 'Students can participate in the annual Inter-Department Chancellor Cup Football and varsity team selections. Practice takes place early mornings and evenings under floodlights.',
        descBn: 'শিক্ষার্থীরা বার্ষিক আন্তঃবিভাগ চ্যান্সেলর কাপ ফুটবল টুর্নামেন্টে অংশ নেন এবং সেরা পারফরমাররা ভার্সিটি দলে সুযোগ পান।',
      },
      {
        heading: 'Verified DIU Achievements',
        headingBn: 'ডিআইইউ ফুটবল দলের সাফল্য',
        desc: 'Champions of the National Inter-University Football Tournament; DIU footballers regularly represent Bangladesh Championship League (BCL) clubs.',
        descBn: 'জাতীয় আন্তঃবিশ্ববিদ্যালয় ফুটবলে চ্যাম্পিয়নশিপ এবং দলের একাধিক খেলোয়াড় জাতীয় ক্লাব পর্যায়ে অংশগ্রহণ করছেন।',
      },
    ],
  },
  {
    cardNum: 4,
    title: 'Card 4: Basketball',
    titleBn: 'কার্ড ৪: বাস্কেটবল',
    icon: '🏀',
    bgImage: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Fast-paced agility on a dedicated outdoor hardcourt',
    subtitleBn: 'ক্যাম্পাসের আধুনিক বাস্কেটবল কোর্টে গতি ও শারীরিক দক্ষতার লড়াই',
    content: [
      {
        heading: 'Sport Overview & Basic Rules',
        headingBn: 'খেলার সংক্ষিপ্ত নিয়ম',
        desc: 'Two 5-player teams strive to score field goals through an elevated 10-foot hoop across four 10-minute quarters through dribbling, passing, and shooting.',
        descBn: '৫ জনের দুটি দল ১০ ফুট উঁচুতে থাকা বাস্কেটে বল প্রবেশ করিয়ে পয়েন্ট অর্জনের চেষ্টা করে। এতে প্রয়োজন ক্ষিপ্রতা ও শুটিং দক্ষতা।',
      },
      {
        heading: 'Court Facilities & Team Selection',
        headingBn: 'কোর্ট সুবিধা ও দল নির্বাচন',
        desc: 'The DIU Basketball court features high-durability acrylic all-weather surfacing with tempered glass backboards. Open tryouts are held before the Inter-University Basketball League.',
        descBn: 'স্মার্ট সিটির বাস্কেটবল কোর্টটিতে রয়েছে আধুনিক টেম্পার্ড গ্লাস ব্যাকবোর্ড। বিশ্ববিদ্যালয় বাস্কেটবল লিগের আগে উন্মুক্ত ট্রায়াল অনুষ্ঠিত হয়।',
      },
      {
        heading: 'Verified DIU Achievements',
        headingBn: 'ডিআইইউ বাস্কেটবল অর্জন',
        desc: 'Regular finalists in private university basketball tournaments with both male and female varsity squads.',
        descBn: 'জাতীয় বিশ্ববিদ্যালয় পর্যায়ে ছেলে ও মেয়েদের উভয় বাস্কেটবল টিম নিয়মিত ফাইনালে প্রতিদ্বন্দ্বিতা করে সুনাম অর্জন করেছে।',
      },
    ],
  },
  {
    cardNum: 5,
    title: 'Card 5: Table Tennis (Ping Pong)',
    titleBn: 'কার্ড ৫: টেবিল টেনিস',
    icon: '🏓',
    bgImage: 'https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Lightning-fast indoor reflexes and precision spins',
    subtitleBn: 'ইনডোর স্পোর্টস কমপ্লেক্সে গতি, স্পিন ও নিখুঁত প্রতিচ্ছবি',
    content: [
      {
        heading: 'Sport Overview & Basic Rules',
        headingBn: 'খেলার মৌলিক নিয়ম',
        desc: 'Played singles or doubles across a hard table divided by a net; players hit a lightweight ball back and forth using small rubber-coated paddles up to 11 points per game.',
        descBn: 'একক বা দ্বৈত খেলোয়াড়দের মধ্যে ১১ পয়েন্টের সেটে খেলা হয়। দ্রুত রিফ্লেক্স এবং রাবারের ব্যাটে স্পিন নিয়ন্ত্রণ এই খেলার মূল চাবিকাঠি।',
      },
      {
        heading: 'Indoor Games Arena Facilities',
        headingBn: 'ইনডোর টেবিল টেনিস সুবিধা',
        desc: 'Located inside the Student Activity Center, equipped with tournament-standard Butterfly tables, wooden non-slip flooring, and paddle checkouts.',
        descBn: 'স্টুডেন্ট অ্যাক্টিভিটি সেন্টারের ইনডোর এরিনায় রয়েছে আন্তর্জাতিক বাটারফ্লাই টিটি টেবিল এবং অনুশীলনের সুব্যবস্থা।',
      },
      {
        heading: 'Verified DIU Achievements',
        headingBn: 'ডিআইইউ টিটি সাফল্য',
        desc: 'Silver and Bronze medalists in national collegiate table tennis championships and annual intra-university department showdowns.',
        descBn: 'জাতীয় কলেজিয়েট টেবিল টেনিসে রৌপ্য ও ব্রোঞ্জ পদক এবং আন্তঃবিভাগ টুর্নামেন্টে শিক্ষার্থীদের স্বতঃস্ফূর্ত অংশগ্রহণ।',
      },
    ],
  },
  {
    cardNum: 6,
    title: 'Card 6: Badminton',
    titleBn: 'কার্ড ৬: ব্যাডমিন্টন',
    icon: '🏸',
    bgImage: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Winter tournament fever and covered indoor synthetic courts',
    subtitleBn: 'শীতকালীন জমজমাট টুর্নামেন্ট ও ইনডোর সিন্থেটিক কোর্ট',
    content: [
      {
        heading: 'Sport Overview & Basic Rules',
        headingBn: 'খেলার সংক্ষিপ্ত নিয়ম',
        desc: 'Racket sport played using feather or nylon shuttlecocks across a net on a rectangular court; games are played to 21 rally points in best-of-three matches.',
        descBn: 'র‌্যাকেটের সাহায্যে শাটলকক নেটের উপর দিয়ে আদান-প্রদান করা হয়। ২১ পয়েন্টের ৩টি সেটে জয়-পরাজয় নির্ধারিত হয়।',
      },
      {
        heading: 'Campus Courts & Winter Festival',
        headingBn: 'ক্যাম্পাস ব্যাডমিন্টন উৎসব',
        desc: 'Daffodil Smart City features covered indoor badminton courts with shock-absorbing synthetic mats, illuminated by glare-free overhead LED banks. The Winter Badminton Fest is one of the most popular student events.',
        descBn: 'স্মার্ট সিটিতে রয়েছে আধুনিক সিন্থেটিক ম্যাটের ইনডোর ব্যাডমিন্টন কোর্ট। প্রতি শীতে আয়োজিত ব্যাডমিন্টন ফেস্টে শত শত শিক্ষার্থী অংশ নেন।',
      },
      {
        heading: 'Verified DIU Achievements',
        headingBn: 'ডিআইইউ ব্যাডমিন্টন সাফল্য',
        desc: 'Top honors in Inter-University Badminton Tournaments in both Men\'s and Women\'s singles and doubles categories.',
        descBn: 'আন্তঃবিশ্ববিদ্যালয় ব্যাডমিন্টন প্রতিযোগিতায় পুরুষ ও নারী দ্বৈত ক্যাটাগরিতে একাধিক ট্রফি ও চ্যাম্পিয়নশিপ জয়।',
      },
    ],
  },
  {
    cardNum: 7,
    title: 'Card 7: Chess & Mind Sports',
    titleBn: 'কার্ড ৭: দাবা ও বুদ্ধিবৃত্তিক ক্রীড়া',
    icon: '♟️',
    bgImage: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Strategic foresight, mental resilience, and national masterclasses',
    subtitleBn: 'কৌশলী চিন্তা, দূরদর্শিতা ও জাতীয় দাবা প্রতিযোগিতা',
    content: [
      {
        heading: 'Sport Overview & Basic Rules',
        headingBn: 'খেলার নিয়মাবলি',
        desc: 'Two-player mental tactical board game played on a 64-square checkered grid with 16 pieces per player, where the goal is to checkmate the opponent\'s king.',
        descBn: '৬৪ ঘরের বোর্ডে ১৬টি করে ঘুঁটি নিয়ে দুই খেলোয়াড়ের মধ্যে বুদ্ধির লড়াই, যেখানে প্রতিপক্ষের রাজাকে ‘কিস্তিমাত’ করাই মূল উদ্দেশ্য।',
      },
      {
        heading: 'DIU Chess Club & FIDE Ratings',
        headingBn: 'ডিআইইউ দাবা ক্লাব ও আন্তর্জাতিক রেটিং',
        desc: 'The DIU Chess Club organizes regular blitz and classical chess tournaments inside the central library study lounges, offering coaching by Grandmaster and FIDE-rated mentors.',
        descBn: 'ডিআইইউ চেস ক্লাবের উদ্যোগে ক্যাম্পাসে নিয়মিত ব্লিটজ ও ক্লাসিক্যাল দাবা প্রতিযোগিতা এবং আন্তর্জাতিক রেটেড খেলোয়াড়দের প্রশিক্ষণ দেওয়া হয়।',
      },
      {
        heading: 'Verified DIU Achievements',
        headingBn: 'ডিআইইউ দাবাড়ুদের সাফল্য',
        desc: 'Consistent medalists in the National Inter-University Chess Championship with multiple students holding verified international FIDE ratings.',
        descBn: 'জাতীয় আন্তঃবিশ্ববিদ্যালয় দাবা চ্যাম্পিয়নশিপে রৌপ্য ও ব্রোঞ্জ পদক এবং আন্তর্জাতিক ফিদে (FIDE) রেটিং অর্জনকারী একাধিক শিক্ষার্থী।',
      },
    ],
  },
];

const SPORTS_QUESTIONS = [
  {
    id: 'sports_q1',
    promptEn: 'In which prestigious nationwide tournament did the DIU Cricket Team emerge as national champions?',
    promptBn: 'কোন জাতীয় মর্যাদাপূর্ণ টুর্নামেন্টে ডিআইইউ ক্রিকেট টিম জাতীয় চ্যাম্পিয়ন হওয়ার গৌরব অর্জন করে?',
    options: [
      { id: 'a', textEn: 'Bangabandhu Inter-University Sports Championship', textBn: 'বঙ্গবন্ধু আন্তঃবিশ্ববিদ্যালয় স্পোর্টস চ্যাম্পিয়নশিপ' },
      { id: 'b', textEn: 'Primary school sack race', textBn: 'স্কুল বস্তাদৌড়' },
      { id: 'c', textEn: 'Local kite tournament', textBn: 'ঘুড়ি ওড়ানো' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The DIU Cricket Team won the Gold Medal and National Trophy at the Bangabandhu Inter-University Sports Championship.',
    explanationBn: 'ডিআইইউ ক্রিকেট দল বঙ্গবন্ধু আন্তঃবিশ্ববিদ্যালয় ক্রীড়া চ্যাম্পিয়নশিপে স্বর্ণপদক জয় করে।',
  },
  {
    id: 'sports_q2',
    promptEn: 'What feature makes the DIU sports arena suitable for evening and night tournaments?',
    promptBn: 'ডিআইইউ স্টেডিয়ামে রাতেও ম্যাচ আয়োজনের জন্য কোন বিশেষ সুবিধা রয়েছে?',
    options: [
      { id: 'a', textEn: 'High-powered stadium floodlight towers surrounding the pitch', textBn: 'মাঠের চারপাশের উচ্চক্ষমতাসম্পন্ন ফ্লাডলাইট টাওয়ার' },
      { id: 'b', textEn: 'Holding flashlights by hand', textBn: 'হাতে টর্চলাইট ধরে রাখা' },
      { id: 'c', textEn: 'Lighting candles on the turf', textBn: 'মোমবাতি জ্বালিয়ে রাখা' },
      { id: 'd', textEn: 'Matches are never played after sunset', textBn: 'রাতে কোনো খেলা হয় না' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The stadium is equipped with 4 large floodlight towers, enabling night football, cricket matches, and evening athletic meets.',
    explanationBn: 'স্টেডিয়ামে ৪টি পেশাদার ফ্লাডলাইট টাওয়ার থাকায় রাতেও অনায়াসে ফুটবল ও ক্রিকেট ম্যাচ খেলা যায়।',
  },
  {
    id: 'sports_q3',
    promptEn: 'How can a talented student officially join the DIU varsity sports teams?',
    promptBn: 'একজন প্রতিভাবান শিক্ষার্থী কীভাবে আনুষ্ঠানিকভাবে ডিআইইউ ভার্সিটি স্পোর্টস টিমে সুযোগ পেতে পারে?',
    options: [
      { id: 'a', textEn: 'Attend open seasonal trials announced by the Physical Education Office & Sports Club', textBn: 'শারীরিক শিক্ষা বিভাগ ও স্পোর্টস ক্লাবের উন্মুক্ত ট্রায়ালে অংশ নিয়ে' },
      { id: 'b', textEn: 'Buy a fake jersey online', textBn: 'অনলাইনে জার্সি কিনে' },
      { id: 'c', textEn: 'Run onto the pitch during a live match', textBn: 'ম্যাচ চলাকালে মাঠে ঢুকে পড়ে' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The Physical Education Office and DIU Sports Club host transparent seasonal trials where student athletes are selected based on merit and skill.',
    explanationBn: 'প্রতি সেমিস্টারে আয়োজিত উন্মুক্ত ট্রায়ালের মাধ্যমে খেলোয়াড়দের দক্ষতা যাচাই করে ভার্সিটি দলে অন্তর্ভুক্ত করা হয়।',
  },
  {
    id: 'sports_q4',
    promptEn: 'Where are indoor sports like Table Tennis, Badminton, and Chess conducted on campus?',
    promptBn: 'টেবিল টেনিস, ব্যাডমিন্টন ও দাবার মতো ইনডোর খেলাগুলো ক্যাম্পাসের কোথায় অনুষ্ঠিত হয়?',
    options: [
      { id: 'a', textEn: 'Inside the Student Activity Center & Covered Indoor Sports Complex', textBn: 'স্টুডেন্ট অ্যাক্টিভিটি সেন্টার ও ইনডোর স্পোর্টস কমপ্লেক্সে' },
      { id: 'b', textEn: 'In the bus parking lot', textBn: 'বাস টার্মিনালে' },
      { id: 'c', textEn: 'Inside computer servers', textBn: 'সার্ভার রুমে' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The university provides dedicated indoor facilities with professional Butterfly TT tables, synthetic badminton mats, and chess lounges.',
    explanationBn: 'স্টুডেন্ট অ্যাক্টিভিটি সেন্টারের ইনডোর এরিনায় আন্তর্জাতিক মানের টেবিল ও ম্যাটযুক্ত কোর্ট রয়েছে।',
  },
  {
    id: 'sports_q5',
    promptEn: 'What is the signature annual intra-university championship where departments compete across all sports?',
    promptBn: 'ডিআইইউর সকল বিভাগের মধ্যে সব খেলায় বার্ষিক মর্যাদাপূর্ণ প্রতিযোগিতার নাম কী?',
    options: [
      { id: 'a', textEn: 'DIU Department Derby / Chancellor Cup', textBn: 'ডিআইইউ ডিপার্টমেন্ট ডার্বি / চ্যান্সেলর কাপ' },
      { id: 'b', textEn: 'Intergalactic race', textBn: 'মহাজাগতিক রেস' },
      { id: 'c', textEn: 'World Cup finals', textBn: 'বিশ্বকাপ' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The DIU Department Derby and Chancellor Cup are the premier athletic festivals where all university faculties compete for the championship banner.',
    explanationBn: 'ডিপার্টমেন্ট ডার্বি ও চ্যান্সেলর কাপ ক্যাম্পাসের সবচেয়ে জনপ্রিয় ও প্রতিদ্বন্দ্বিতাপূর্ণ বার্ষিক ক্রীড়া উৎসব।',
  },
];

export const SubLevelSportsHub: React.FC<SubLevelSportsHubProps> = ({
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

  const totalCards = SPORTS_CARDS.length; // 7 cards
  const sport = SPORTS_CARDS[currentCardIndex];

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

  const currentQ = SPORTS_QUESTIONS[currentQIndex];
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
    if (currentQIndex < SPORTS_QUESTIONS.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {!inQuiz ? (
        /* =================================================================== */
        /* 7 SEQUENTIAL SPORTS CARDS                                           */
        /* =================================================================== */
        <div className="space-y-4">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="text-base">{sport.icon}</span>
              <span>
                {lang === 'bn'
                  ? `ডিআইইউ স্পোর্টস হাব • কার্ড ${currentCardIndex + 1} / ${totalCards}`
                  : `DIU Sports Activities Hub • Card ${currentCardIndex + 1} of ${totalCards}`}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {SPORTS_CARDS.map((_, idx) => (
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
                src={sport.bgImage}
                alt={sport.title}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A2C] via-[#0E1A2C]/70 to-black/40" />

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="text-2xl p-1.5 rounded-full bg-midnight/80 backdrop-blur-md border border-slate-700">
                  {sport.icon}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500/25 text-amber-300 border border-amber-500/50 backdrop-blur-md">
                  Card {sport.cardNum} of 7
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-lg sm:text-xl font-black text-white drop-shadow-md">
                  {lang === 'bn' ? sport.titleBn : sport.title}
                </h3>
                <p className="text-xs text-amber-200 mt-0.5 font-medium drop-shadow">
                  {lang === 'bn' ? sport.subtitleBn : sport.subtitle}
                </p>
              </div>
            </div>

            {/* Complete Card Sections Grid */}
            <div className="p-4 sm:p-5 space-y-3 bg-[#0E1A2C]/95 text-xs text-slate-200">
              {sport.content.map((sec, idx) => (
                <div key={idx} className="p-3.5 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1.5">
                  <h4 className="font-extrabold text-amber-300 text-xs flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-questLime shrink-0" />
                    <span>{lang === 'bn' ? sec.headingBn : sec.heading}</span>
                  </h4>
                  <p className="text-slate-300 leading-relaxed font-sans text-xs">
                    {lang === 'bn' ? sec.descBn : sec.desc}
                  </p>
                </div>
              ))}

              {/* Official Source Provenance */}
              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-discoveryBlue">
                <div className="flex items-center gap-1.5 truncate">
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <a
                    href="https://studentshub.daffodilvarsity.edu.bd"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:underline truncate"
                  >
                    Official DIU Sports Source: https://studentshub.daffodilvarsity.edu.bd
                  </a>
                </div>
                <span className="text-amber-400 font-bold shrink-0">Official DIU Sports ✓</span>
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
                      ? 'পরবর্তী খেলা'
                      : 'Next Sport'
                    : lang === 'bn'
                    ? 'স্পোর্টস কুইজ শুরু করুন'
                    : 'Start Sports Quiz'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* =================================================================== */
        /* SPORTS QUIZ: 5 QUESTIONS WITH IMMEDIATE FEEDBACK & POINTS           */
        /* =================================================================== */
        <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 space-y-4 animate-fadeIn">
          {/* Quiz Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40">
                {lang === 'bn' ? 'স্পোর্টস জ্ঞান কুইজ' : 'DIU Sports Knowledge Quiz'}
              </span>
              <h4 className="text-sm font-black text-slate-100 mt-1">
                {lang === 'bn'
                  ? `প্রশ্ন ${currentQIndex + 1} / ${SPORTS_QUESTIONS.length}`
                  : `Question ${currentQIndex + 1} of ${SPORTS_QUESTIONS.length}`}
              </h4>
            </div>
            <div className="flex items-center gap-1">
              {SPORTS_QUESTIONS.map((q, idx) => (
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
                  : lang === 'bn' ? '✗ ভুল উত্তর — স্পোর্টসের সঠিক তথ্য:' : '✗ Incorrect — Official Sports Info:'}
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
                  {currentQIndex < SPORTS_QUESTIONS.length - 1
                    ? lang === 'bn'
                      ? 'পরবর্তী প্রশ্ন'
                      : 'Next Question'
                    : lang === 'bn'
                    ? 'স্পোর্টস হাব সম্পন্ন করুন ও পয়েন্ট নিন'
                    : 'Complete Sports Hub & Claim Points'}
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
