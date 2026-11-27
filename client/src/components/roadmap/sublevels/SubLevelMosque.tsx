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

interface SubLevelMosqueProps {
  node: RoadmapNodeItem;
  user?: UserProfile | null;
  onComplete: () => void;
  onClose: () => void;
  lang: 'en' | 'bn';
}

const MOSQUE_CARDS = [
  {
    cardNum: 1,
    title: 'Card 1: Mosque Introduction and Rules',
    titleBn: 'কার্ড ১: কেন্দ্রীয় মসজিদ পরিচিতি ও আদব-কায়দা',
    icon: '🕌',
    bgImage: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Spiritual Sanctuary of Daffodil Smart City (Birulia, Ashulia)',
    subtitleBn: 'ড্যাফোডিল স্মার্ট সিটির আধ্যাত্মিক কেন্দ্রবিন্দু (বিরুলিয়া, আশুলিয়া)',
    content: [
      {
        heading: 'Architecture & Campus Role',
        headingBn: 'স্থাপত্য ও ক্যাম্পাসে গুরুত্ব',
        desc: 'Inaugurated in May 2019, the DIU Central Mosque is a landmark architectural monument spanning multiple floors, accommodating over 5,000 worshippers during daily congregational prayers and Friday Jummah prayers.',
        descBn: '২০১৯ সালের মে মাসে উদ্বোধন হওয়া ডিআইইউ কেন্দ্রীয় মসজিদ ড্যাফোডিল স্মার্ট সিটির এক অনন্য স্থাপত্য নিদর্শন, যেখানে ৫,০০০-এর বেশি মুসল্লি একসাথে নামাজ আদায় করতে পারেন।',
      },
      {
        heading: 'Essential Mosque Rules & Etiquette',
        headingBn: 'মসজিদের অবশ্য পালনীয় নিয়মাবলি ও আদব',
        desc: '1. Switch off or silence all mobile phones before entering the prayer hall.\n2. Place shoes neatly on the designated shoe racks outside; never leave shoes in walkways.\n3. Enter with the right foot reciting the entrance Dua; maintain absolute silence and tranquility.\n4. Avoid crossing directly in front of worshippers actively praying.',
        descBn: '১. মসজিদে প্রবেশের পূর্বেই মোবাইল ফোন বন্ধ বা সাইলেন্ট করুন।\n২. জুতা নির্দিষ্ট তাকে সাজিয়ে রাখুন; হাঁটার রাস্তায় জুতা রাখা সম্পূর্ণ নিষেধ।\n৩. ডান পা দিয়ে দোয়া পড়ে মসজিদে প্রবেশ করুন এবং নীরবতা ও গাম্ভীর্য বজায় রাখুন।\n৪. নামাজরত ব্যক্তির সামনে দিয়ে যাতায়াত করবেন না।',
      },
    ],
  },
  {
    cardNum: 2,
    title: 'Card 2: Rules of Wudu (Ablution)',
    titleBn: 'কার্ড ২: ওজুর নিয়মাবলি ও ফরজসমূহ',
    icon: '💧',
    bgImage: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Purification before standing in the presence of Allah',
    subtitleBn: 'নামাজের জন্য পবিত্রতা অর্জনের সঠিক নিয়ম',
    content: [
      {
        heading: 'The 4 Obligatory Acts (Fard) of Wudu',
        headingBn: 'ওজুর ৪টি ফরজ',
        desc: '1. Washing the entire face from the hairline to the chin, and from earlobe to earlobe.\n2. Washing both arms including the elbows.\n3. Wiping (Masah) at least one-fourth of the head with wet hands.\n4. Washing both feet up to and including the ankles.',
        descBn: '১. সমস্ত মুখমণ্ডল (কপাল থেকে থুতনি এবং এক কানের লতি থেকে অন্য কান পর্যন্ত) একবার ধোয়া।\n২. দুই হাত কনুইসহ একবার ধোয়া।\n৩. মাথার চারভাগের একভাগ মাসেহ করা।\n৪. দুই পা টাখনু বা গোড়ালিসহ একবার ধোয়া।',
      },
      {
        heading: 'Step-by-Step Sunnah Procedure & Mistakes',
        headingBn: 'ধারাবাহিক সুন্নাহ পদ্ধতি ও সাধারণ ভুল',
        desc: 'Make Niyyah (Intention) → Say Bismillah → Wash hands 3 times → Rinse mouth (Madmadah) 3 times → Sniff water into nose (Istinshaq) 3 times → Wash face 3 times → Wash arms to elbows 3 times (right first) → Wipe head and ears once → Wash feet to ankles 3 times (right first). Common mistake: Leaving dry spots around heels or elbows invalidates Wudu.',
        descBn: 'নিয়ত করে বিসমিল্লাহ পাঠ → ৩ বার হাত ধোয়া → ৩ বার কুলি করা → ৩ বার নাকে পানি দেওয়া → ৩ বার মুখ ধোয়া → ৩ বার কনুইসহ হাত ধোয়া → মাথা ও কান একবার মাসেহ → ৩ বার টাখনুসহ পা ধোয়া। সতর্কতা: কনুই বা গোড়ালিতে কোনো শুকনো অংশ থাকলে ওজু বাতিল হয়ে যাবে।',
      },
    ],
  },
  {
    cardNum: 3,
    title: 'Card 3: How to Perform Salah (Prayer)',
    titleBn: 'কার্ড ৩: নামাজ পড়ার সঠিক ধারাবাহিক পদ্ধতি',
    icon: '🤲',
    bgImage: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'The second pillar of Islam and spiritual connection with the Creator',
    subtitleBn: 'ইসলামের দ্বিতীয় স্তম্ভ ও আত্মিক পরিশুদ্ধি',
    content: [
      {
        heading: 'Basic Steps of Salah in Sequence',
        headingBn: 'নামাজের ধারাবাহিক মৌলিক ধাপসমূহ',
        desc: '1. Niyyah & Takbirat al-Ihram: Face the Qiblah, raise hands to ears/shoulders, and say "Allahu Akbar".\n2. Qiyam & Recitation: Place right hand over left upon chest/navel, recite Thana, Ta\'awwudh, Surah Al-Fatihah, and another Surah.\n3. Ruku (Bowing): Bow with hands on knees saying "Subhana Rabbiyal Azeem" (3x), then rise saying "Sami Allahu Liman Hamidah - Rabbana Lakal Hamd".\n4. Sujud (Prostration): Prostrate on 7 points (forehead & nose, both hands, knees, toes) saying "Subhana Rabbiyal A\'la" (3x).\n5. Jalsah & Second Sujud: Sit up briefly, then perform the second prostration.\n6. Tashahhud & Tasleem: Sit after second/final Rak\'ah, recite At-Tahiyyat, Durood Ibrahim, and turn head right then left saying "Assalamu Alaikum wa Rahmatullah".',
        descBn: '১. নিয়ত ও তাকবিরে তাহরিমা: কিবলামুখী হয়ে দুই হাত তুলে "আল্লাহু আকবার" বলা।\n২. কিয়াম ও কিরাত: হাত বেঁধে সানা, সুরা ফাতিহা ও অন্য একটি সুরা পাঠ করা।\n৩. রুকু: হাত হাঁটুতে রেখে মাথা সোজা করে "সুবহানা রাব্বিয়াল আজিম" (৩ বার) পাঠ এবং সোজা হয়ে দাঁড়ানো।\n৪. সিজদা: কপাল, নাক, দুই হাত, দুই হাঁটু ও পায়ের আঙুল মাটিতে রেখে "সুবহানা রাব্বিয়াল আ\'লা" (৩ বার) পাঠ।\n৫. বৈঠক ও তাশাহহুদ: আত্তাহিয়্যাতু, দরুদ শরিফ ও দোয়ায়ে মাসুরা পড়ে ডানে ও বামে সালাম ফিরিয়ে নামাজ সম্পন্ন করা।',
      },
      {
        heading: 'Important Prayer Guidelines',
        headingBn: 'নামাজের জরুরি নির্দেশিকা',
        desc: 'Maintain Khushu (calm devotion), align ranks straight and shoulder-to-shoulder in congregation, and never rush between positions.',
        descBn: 'নামাজে একাগ্রতা ও প্রশান্তি বজায় রাখুন, জামাতে কাঁধে কাঁধ মিলিয়ে কাতার সোজা করুন এবং ধীরস্থিরভাবে রুকনসমূহ আদায় করুন।',
      },
    ],
  },
  {
    cardNum: 4,
    title: 'Card 4: Surah Al-Fatihah (The Opening)',
    titleBn: 'কার্ড ৪: সুরা আল-ফাতিহা (উম্মুল কিতাব)',
    icon: '📖',
    bgImage: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'The essential opening chapter of the Holy Quran, recited in every Rak\'ah',
    subtitleBn: 'পবিত্র কুরআনের প্রথম সুরা, যা নামাজের প্রতি রাকাআতে পাঠ করা ওয়াজিব',
    content: [
      {
        heading: 'Arabic Text (পবিত্র আরবি আয়াত)',
        headingBn: 'পবিত্র আরবি আয়াত',
        desc: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾',
        descBn: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾',
      },
      {
        heading: 'Bangla Pronunciation & Translation',
        headingBn: 'বাংলা উচ্চারণ ও অর্থ',
        desc: 'উচ্চারণ: ১. বিসমিল্লাহির রাহমানির রাহিম। ২. আলহামদু লিল্লাহি রাব্বিল আলামিন। ৩. আর-রাহমানির রাহিম। ৪. মালিকি ইয়াওমিদ্দিন। ৫. ইয়্যাকানা\'বুদু ওয়া ইয়্যাকানাসতা\'ইন। ৬. ইহদিনাস সিরাতাল মুস্তাকিম। ৭. সিরাতাল্লাজিনা আন\'আমতা আলাইহিম, গাইরিল মাগদুবি আলাইহিম ওয়ালাদ্দাল্লিন। (আমিন)\n\nঅর্থ: পরম করুণাময় ও অসীম দয়ালু আল্লাহর নামে শুরু করছি। সমস্ত প্রশংসা বিশ্বজগতের প্রতিপালক আল্লাহর। যিনি পরম করুণাময় ও অতিশয় দয়ালু। বিচার দিনের অধিপতি। আমরা একমাত্র তোমারই ইবাদত করি এবং শুধু তোমারই সাহায্য চাই। আমাদের সরল-সঠিক পথ প্রদর্শন করো। তাদের পথ, যাদের প্রতি তুমি অনুগ্রহ করেছ; তাদের পথ নয় যারা পথভ্রষ্ট হয়েছে।',
        descBn: 'উচ্চারণ: ১. বিসমিল্লাহির রাহমানির রাহিম। ২. আলহামদু লিল্লাহি রাব্বিল আলামিন। ৩. আর-রাহমানির রাহিম। ৪. মালিকি ইয়াওমিদ্দিন। ৫. ইয়্যাকানা\'বুদু ওয়া ইয়্যাকানাসতা\'ইন। ৬. ইহদিনাস সিরাতাল মুস্তাকিম। ৭. সিরাতাল্লাজিনা আন\'আমতা আলাইহিম, গাইরিল মাগদুবি আলাইহিম ওয়ালাদ্দাল্লিন। (আমিন)\n\nঅর্থ: পরম করুণাময় ও অসীম দয়ালু আল্লাহর নামে শুরু করছি। সমস্ত প্রশংসা বিশ্বজগতের প্রতিপালক আল্লাহর। যিনি পরম করুণাময় ও অতিশয় দয়ালু। বিচার দিনের অধিপতি। আমরা একমাত্র তোমারই ইবাদত করি এবং শুধু তোমারই সাহায্য চাই। আমাদের সরল-সঠিক পথ প্রদর্শন করো। তাদের পথ, যাদের প্রতি তুমি অনুগ্রহ করেছ; তাদের পথ নয় যারা পথভ্রষ্ট হয়েছে।',
      },
    ],
  },
  {
    cardNum: 5,
    title: 'Card 5: Surah Al-Ikhlas (The Sincerity)',
    titleBn: 'কার্ড ৫: সুরা আল-ইখলাস (তাওহিদের ঘোষণা)',
    icon: '✨',
    bgImage: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'The proclamation of the absolute Oneness of Allah',
    subtitleBn: 'আল্লাহর একত্ববাদ ও অমুখাপেক্ষিতার অকাট্য সাক্ষ্য',
    content: [
      {
        heading: 'Arabic Text (পবিত্র আরবি আয়াত)',
        headingBn: 'পবিত্র আরবি আয়াত',
        desc: 'قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ﴿٤﴾',
        descBn: 'قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ﴿٤﴾',
      },
      {
        heading: 'Bangla Pronunciation & Translation',
        headingBn: 'বাংলা উচ্চারণ ও অর্থ',
        desc: 'উচ্চারণ: ১. কুল হুয়াল্লাহু আহাদ। ২. আল্লাহুস সামাদ। ৩. লাম ইয়ালিদ ওয়া লাম ইউলাদ। ৪. ওয়া লাম ইয়াকুল্লাহু কুফুওয়ান আহাদ।\n\nঅর্থ: ১. বলুন, তিনিই আল্লাহ, অদ্বিতীয়। ২. আল্লাহ কারো মুখাপেক্ষী নন, সকলেই তাঁর মুখাপেক্ষী। ৩. তিনি কাউকে জন্ম দেননি এবং তাঁকেও কেউ জন্ম দেয়নি। ৪. এবং তাঁর সমকক্ষ বা সমতুল্য কেউই নেই।',
        descBn: 'উচ্চারণ: ১. কুল হুয়াল্লাহু আহাদ। ২. আল্লাহুস সামাদ। ৩. লাম ইয়ালিদ ওয়া লাম ইউলাদ। ৪. ওয়া লাম ইয়াকুল্লাহু কুফুওয়ান আহাদ।\n\nঅর্থ: ১. বলুন, তিনিই আল্লাহ, অদ্বিতীয়। ২. আল্লাহ কারো মুখাপেক্ষী নন, সকলেই তাঁর মুখাপেক্ষী। ৩. তিনি কাউকে জন্ম দেননি এবং তাঁকেও কেউ জন্ম দেয়নি। ৪. এবং তাঁর সমকক্ষ বা সমতুল্য কেউই নেই।',
      },
    ],
  },
  {
    cardNum: 6,
    title: 'Card 6: Surah Al-Falaq (The Daybreak)',
    titleBn: 'কার্ড ৬: সুরা আল-ফালাক (অনিষ্ট হতে আশ্রয় প্রার্থনা)',
    icon: '🛡️',
    bgImage: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Seeking protection from harm, dark evils, and envy',
    subtitleBn: 'হিংসা ও অনিষ্ট থেকে আল্লাহর দরবারে আশ্রয় লাভের সুরা',
    content: [
      {
        heading: 'Arabic Text (পবিত্র আরবি আয়াত)',
        headingBn: 'পবিত্র আরবি আয়াত',
        desc: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴿١﴾ مِن شَرِّ مَا خَلَقَ ﴿٢﴾ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ﴿٣﴾ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ﴿٤﴾ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ﴿٥﴾',
        descBn: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴿١﴾ مِن شَرِّ مَا خَلَقَ ﴿٢﴾ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ﴿٣﴾ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ﴿٤﴾ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ﴿٥﴾',
      },
      {
        heading: 'Bangla Pronunciation & Translation',
        headingBn: 'বাংলা উচ্চারণ ও অর্থ',
        desc: 'উচ্চারণ: ১. কুল আউজু বিরাব্বিল ফালাক। ২. মিন শাররি মা খালাক। ৩. ওয়া মিন শাররি গাসিকিন ইজা ওয়াকাব। ৪. ওয়া মিন শাররিন নাফ্ফাছাতি ফিল উকাদ। ৫. ওয়া মিন শাররি হাসিদিন ইজা হাসাদ।\n\nঅর্থ: ১. বলুন, আমি আশ্রয় চাই প্রভাত-রবির প্রতিপালকের। ২. তিনি যা সৃষ্টি করেছেন তার অনিষ্ট হতে। ৩. রাতের অন্ধকারের অনিষ্ট হতে যখন তা নিবিড় হয়। ৪. গ্রন্থিতে ফুঁক দিয়ে জাদুকারিনীদের অনিষ্ট হতে। ৫. এবং হিংসুকের অনিষ্ট হতে যখন সে হিংসা করে।',
        descBn: 'উচ্চারণ: ১. কুল আউজু বিরাব্বিল ফালাক। ২. মিন শাররি মা খালাক। ৩. ওয়া মিন শাররি গাসিকিন ইজা ওয়াকাব। ৪. ওয়া মিন শাররিন নাফ্ফাছাতি ফিল উকাদ। ৫. ওয়া মিন শাররি হাসিদিন ইজা হাসাদ।\n\nঅর্থ: ১. বলুন, আমি আশ্রয় চাই প্রভাত-রবির প্রতিপালকের। ২. তিনি যা সৃষ্টি করেছেন তার অনিষ্ট হতে। ৩. রাতের অন্ধকারের অনিষ্ট হতে যখন তা নিবিড় হয়। ৪. গ্রন্থিতে ফুঁক দিয়ে জাদুকারিনীদের অনিষ্ট হতে। ৫. এবং হিংসুকের অনিষ্ট হতে যখন সে হিংসা করে।',
      },
    ],
  },
  {
    cardNum: 7,
    title: 'Card 7: Additional Islamic Guidelines & Student Manners',
    titleBn: 'কার্ড ৭: ছাত্রজীবনে ইসলামী দিকনির্দেশনা ও চারিত্রিক গুণাবলি',
    icon: '🌟',
    bgImage: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Excellence in ethics, academic honesty, and community brotherhood',
    subtitleBn: 'উচ্চ নৈতিকতা, সততা এবং পারস্পরিক ভ্রাতৃত্ববোধ',
    content: [
      {
        heading: 'Surah An-Nas & Daily Protection',
        headingBn: 'সুরা আন-নাস ও প্রাত্যহিক হেফাজতের আমল',
        desc: 'Reciting Surah Al-Ikhlas, Al-Falaq, and An-Nas morning and evening protects students from anxiety, evil whispers, and harm. Always maintain truthfulness and clean speech.',
        descBn: 'সকাল ও সন্ধ্যায় সুরা ইখলাস, ফালাক ও নাস পাঠ মানুষের দুশ্চিন্তা ও কুপ্রবৃত্তি দূর করে অন্তরে প্রশান্তি এনে দেয়।',
      },
      {
        heading: 'Ethical Guidelines for University Students',
        headingBn: 'বিশ্ববিদ্যালয় শিক্ষার্থীদের জন্য প্রয়োজনীয় আদব',
        desc: '1. Academic Integrity: Avoid cheating, unauthorized copying, or plagiarism; earning knowledge honestly is an act of worship.\n2. Respect for Teachers & Elders: Honor university professors, staff, and senior mentors.\n3. Environmental Cleanliness: The Prophet (PBUH) taught that cleanliness is half of faith (Iman); protect campus cleanliness.\n4. Spreading Peace: Greet teachers and classmates warmly with "Assalamu Alaikum".',
        descBn: '১. একাডেমিক সততা: পরীক্ষায় অসদুপায় বা নকল সম্পূর্ণ বর্জনীয়; সততার সাথে জ্ঞানার্জন আল্লাহর ইবাদততুল্য।\n২. শিক্ষকদের প্রতি শ্রদ্ধা: বিশ্ববিদ্যালয়ের শিক্ষক ও কর্মচারীদের সাথে সর্বাবস্থায় সম্মানজনক আচরণ করা।\n৩. ক্যাম্পাসের পরিচ্ছন্নতা: ইসলামে পরিষ্কার-পরিচ্ছন্নতাকে ঈমানের অর্ধেক বলা হয়েছে; ক্যাম্পাসের পরিবেশ পরিচ্ছন্ন রাখা সবার দায়িত্ব।\n৪. সালামের প্রসার: সহপাঠী ও শিক্ষক সবার সাথে হাসিমুখে সালাম বিনিময় করা।',
      },
    ],
  },
];

const MOSQUE_QUESTIONS = [
  {
    id: 'mosque_q1',
    promptEn: 'How many obligatory (Fard) acts are there in Wudu (Ablution)?',
    promptBn: 'ওজুর মধ্যে মোট কয়টি ফরজ রয়েছে?',
    options: [
      { id: 'a', textEn: '4 Obligatory Acts', textBn: '৪টি ফরজ' },
      { id: 'b', textEn: '2 Acts', textBn: '২টি' },
      { id: 'c', textEn: '10 Acts', textBn: '১০টি' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The four obligatory acts of Wudu are: washing the face, washing both arms up to elbows, wiping 1/4th of the head, and washing both feet up to ankles.',
    explanationBn: 'ওজুর ৪টি ফরজ হলো: মুখমণ্ডল ধোয়া, কনুইসহ দুই হাত ধোয়া, মাথার চারভাগের একভাগ মাসেহ করা এবং টাখনুসহ দুই পা ধোয়া।',
  },
  {
    id: 'mosque_q2',
    promptEn: 'Which Surah is mandatory to recite in every single Rak\'ah of Salah (Prayer)?',
    promptBn: 'নামাজের প্রতিটি রাকাআতে কোন সুরা পাঠ করা অপরিহার্য?',
    options: [
      { id: 'a', textEn: 'Surah Al-Fatihah', textBn: 'সুরা আল-ফাতিহা' },
      { id: 'b', textEn: 'Surah Al-Baqarah', textBn: 'সুরা আল-বাকারাহ' },
      { id: 'c', textEn: 'Surah Yasin', textBn: 'সুরা ইয়াসিন' },
      { id: 'd', textEn: 'Surah Al-Mulk', textBn: 'সুরা আল-মুলক' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The Prophet (PBUH) said: "There is no prayer for the one who does not recite the Opening of the Book (Surah Al-Fatihah)."' ,
    explanationBn: 'রাসূলুল্লাহ (সা.) ইরশাদ করেছেন: যে ব্যক্তি সুরা ফাতিহা পাঠ করে না তার নামাজ হয় না।',
  },
  {
    id: 'mosque_q3',
    promptEn: 'What is the approximate worshipper capacity of the permanent DIU Central Mosque?',
    promptBn: 'ড্যাফোডিল স্মার্ট সিটির কেন্দ্রীয় মসজিদে একসাথে কতজন মুসল্লি নামাজ আদায় করতে পারেন?',
    options: [
      { id: 'a', textEn: 'Over 5,000 Worshippers', textBn: '৫,০০০-এর বেশি মুসল্লি' },
      { id: 'b', textEn: 'Only 100 people', textBn: 'মাত্র ১০০ জন' },
      { id: 'c', textEn: '500 people', textBn: '৫০০ জন' },
      { id: 'd', textEn: '50 people', textBn: '৫০ জন' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The multi-tiered DIU Central Mosque was inaugurated in May 2019 and accommodates over 5,000 worshippers across its halls.',
    explanationBn: '২০১৯ সালে নির্মিত ডিআইইউ কেন্দ্রীয় মসজিদ আধুনিক সুযোগ-সুবিধাসম্পন্ন এবং এর ধারণক্ষমতা ৫,০০০-এর অধিক।',
  },
  {
    id: 'mosque_q4',
    promptEn: 'What is the most important courtesy rule regarding mobile phones inside the mosque?',
    promptBn: 'মসজিদে প্রবেশের পর মোবাইল ফোন সংক্রান্ত সবচেয়ে গুরুত্বপূর্ণ নিয়ম কোনটি?',
    options: [
      { id: 'a', textEn: 'Switch off or keep on silent mode to preserve prayer tranquility', textBn: 'ফোন বন্ধ বা সাইলেন্ট মোডে রাখা যাতে নামাজের প্রশান্তি বজায় থাকে' },
      { id: 'b', textEn: 'Play music loudly', textBn: 'উচ্চ শব্দে গান বাজানো' },
      { id: 'c', textEn: 'Talk on speakerphone during prayer', textBn: 'স্পিকারে কথা বলা' },
      { id: 'd', textEn: 'Take flash selfies during congregation', textBn: 'নামাজের সময় ছবি তোলা' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Mobile phones must be strictly silenced or turned off so that congregation members are not disturbed during prayer.',
    explanationBn: 'মসজিদের ভাবগাম্ভীর্য ও অন্য মুসল্লিদের একাগ্রতা রক্ষার জন্য মোবাইল ফোন অবশ্যই সাইলেন্ট রাখতে হবে।',
  },
  {
    id: 'mosque_q5',
    promptEn: 'In Surah Al-Ikhlas, what fundamental Islamic belief is proclaimed?',
    promptBn: 'সুরা আল-ইখলাসে ইসলামের কোন মৌলিক বিশ্বাসের সাক্ষ্য প্রদান করা হয়েছে?',
    options: [
      { id: 'a', textEn: 'The absolute Oneness and uniqueness of Allah (Tawheed)', textBn: 'আল্লাহর অদ্বিতীয়ত্ব ও পরম একত্ববাদ (তাওহিদ)' },
      { id: 'b', textEn: 'Historical war dates', textBn: 'যুদ্ধের তারিখ' },
      { id: 'c', textEn: 'Astronomical calculations only', textBn: 'শুধু জ্যোতির্বিজ্ঞান' },
      { id: 'd', textEn: 'None of the above', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Surah Al-Ikhlas affirms the foundational pillar of Tawheed: Allah is One, Self-Sufficient, neither begets nor was begotten, and has no equal.',
    explanationBn: 'সুরা ইখলাসে তাওহিদ বা আল্লাহর একত্ববাদের নিখুঁত বর্ণনা দেওয়া হয়েছে—তিনি এক, অমুখাপেক্ষী এবং তাঁর কোনো সমকক্ষ নেই।',
  },
];

export const SubLevelMosque: React.FC<SubLevelMosqueProps> = ({
  node,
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

  const totalCards = MOSQUE_CARDS.length; // 7 cards
  const currentCard = MOSQUE_CARDS[currentCardIndex];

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

  const currentQ = MOSQUE_QUESTIONS[currentQIndex];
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
    if (currentQIndex < MOSQUE_QUESTIONS.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {!inQuiz ? (
        /* =================================================================== */
        /* 7 SEQUENTIAL CARDS (MOSQUE, WUDU, SALAH, SURAHS, GUIDELINES)        */
        /* =================================================================== */
        <div className="space-y-4">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-discoveryBlue">
              <span className="text-base">🕌</span>
              <span>
                {lang === 'bn'
                  ? `কেন্দ্রীয় মসজিদ গাইড • কার্ড ${currentCardIndex + 1} / ${totalCards}`
                  : `DIU Central Mosque Hub • Card ${currentCardIndex + 1} of ${totalCards}`}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {MOSQUE_CARDS.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    currentCardIndex === idx ? 'w-6 bg-discoveryBlue shadow-lg' : 'w-2 bg-slate-700'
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
                src={currentCard.bgImage}
                alt={currentCard.title}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A2C] via-[#0E1A2C]/70 to-black/40" />

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="text-2xl p-1.5 rounded-full bg-midnight/80 backdrop-blur-md border border-slate-700">
                  {currentCard.icon}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-discoveryBlue/25 text-discoveryBlue border border-discoveryBlue/50 backdrop-blur-md">
                  Card {currentCard.cardNum} of 7
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-lg sm:text-xl font-black text-white drop-shadow-md">
                  {lang === 'bn' ? currentCard.titleBn : currentCard.title}
                </h3>
                <p className="text-xs text-cyan-200 mt-0.5 font-medium drop-shadow">
                  {lang === 'bn' ? currentCard.subtitleBn : currentCard.subtitle}
                </p>
              </div>
            </div>

            {/* Card Content Details */}
            <div className="p-4 sm:p-5 space-y-3.5 bg-[#0E1A2C]/95 text-xs text-slate-200">
              {currentCard.content.map((sec, idx) => (
                <div key={idx} className="p-3.5 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1.5">
                  <h4 className="font-extrabold text-discoveryBlue text-xs flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-questLime shrink-0" />
                    <span>{lang === 'bn' ? sec.headingBn : sec.heading}</span>
                  </h4>
                  <p className="text-slate-300 leading-relaxed whitespace-pre-line text-xs font-sans">
                    {lang === 'bn' ? sec.descBn : sec.desc}
                  </p>
                </div>
              ))}

              {/* Official Source Provenance */}
              <div className="pt-2 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] text-discoveryBlue">
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                <a
                  href={node.sourceUrl || 'https://daffodilvarsity.edu.bd'}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:underline truncate"
                >
                  Verified Official DIU Reference: https://daffodilvarsity.edu.bd
                </a>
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
                      ? 'পরবর্তী কার্ড'
                      : 'Next Card'
                    : lang === 'bn'
                    ? 'মসজিদ কুইজ শুরু করুন'
                    : 'Start Mosque Quiz'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* =================================================================== */
        /* MOSQUE QUIZ: 5 QUESTIONS WITH IMMEDIATE FEEDBACK & POINTS           */
        /* =================================================================== */
        <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 space-y-4 animate-fadeIn">
          {/* Quiz Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-discoveryBlue/20 text-discoveryBlue border border-discoveryBlue/40">
                {lang === 'bn' ? 'মসজিদ জ্ঞান কুইজ' : 'Central Mosque Knowledge Quiz'}
              </span>
              <h4 className="text-sm font-black text-slate-100 mt-1">
                {lang === 'bn'
                  ? `প্রশ্ন ${currentQIndex + 1} / ${MOSQUE_QUESTIONS.length}`
                  : `Question ${currentQIndex + 1} of ${MOSQUE_QUESTIONS.length}`}
              </h4>
            </div>
            <div className="flex items-center gap-1">
              {MOSQUE_QUESTIONS.map((q, idx) => (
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
                  : lang === 'bn' ? '✗ ভুল উত্তর — সঠিক ইসলামী দিকনির্দেশনা:' : '✗ Incorrect — Official Religious Learning:'}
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
                  {currentQIndex < MOSQUE_QUESTIONS.length - 1
                    ? lang === 'bn'
                      ? 'পরবর্তী প্রশ্ন'
                      : 'Next Question'
                    : lang === 'bn'
                    ? 'মসজিদ জোন সম্পন্ন করুন ও পয়েন্ট নিন'
                    : 'Complete Mosque Zone & Claim Points'}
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
