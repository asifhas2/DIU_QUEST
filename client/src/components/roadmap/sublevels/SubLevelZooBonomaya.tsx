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

interface SubLevelZooBonomayaProps {
  node: RoadmapNodeItem;
  user?: UserProfile | null;
  onComplete: () => void;
  onClose: () => void;
  lang: 'en' | 'bn';
}

const ZOO_BONOMAYA_CARDS = [
  // =========================================================================
  // 1. ZOO & BONOMAYA INTRODUCTION (CARDS 1 & 2)
  // =========================================================================
  {
    cardNum: 1,
    title: 'Card 1: Bangladesh National Zoo',
    titleBn: 'কার্ড ১: বাংলাদেশ জাতীয় চিড়িয়াখানা পরিচিতি ও ইতিহাস',
    icon: '🦁',
    bgImage: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Largest zoological conservation haven in Bangladesh (Mirpur, Dhaka)',
    subtitleBn: 'বাংলাদেশের বৃহত্তম বন্যপ্রাণী সংরক্ষণ ও শিক্ষাকেন্দ্র (মিরপুর, ঢাকা)',
    content: [
      {
        heading: 'Name, History & Geographic Scope',
        headingBn: 'নাম, ইতিহাস ও ভৌগোলিক আয়তন',
        desc: 'Established in 1974 and officially opened to the public, the Bangladesh National Zoo (বাংলাদেশ জাতীয় চিড়িয়াখানা) spans an expansive 186.63 acres (75.53 hectares) in Mirpur-1, Dhaka. Located just 15-20 minutes from DIU Daffodil Smart City via the Birulia highway, it is home to two scenic natural lakes covering 30 acres that host thousands of migratory birds each winter.',
        descBn: '১৯৭৪ সালে প্রতিষ্ঠিত এবং জনসাধারণের জন্য উন্মুক্ত বাংলাদেশ জাতীয় চিড়িয়াখানা মিরপুর-১ এ ১৮৬.৬৩ একর জায়গাজুড়ে অবস্থিত। ডিআইইউ ড্যাফোডিল স্মার্ট সিটি থেকে বিরুলিয়া সড়ক দিয়ে মাত্র ১৫-২০ মিনিটের দূরত্বে অবস্থিত এই চিড়িয়াখানায় রয়েছে ৩০ একরের দুটি মনোরম প্রাকৃতিক লেক, যা প্রতি শীতে হাজারো পরিযায়ী পাখির কলকাকলিতে মুখরিত হয়।',
      },
      {
        heading: 'Purpose, Hours, Tickets & Conservation Role',
        headingBn: 'উদ্দেশ্য, সময়সূচি, টিকিট ও সংরক্ষণ গুরুত্ব',
        desc: '• Purpose: Ex-situ wildlife preservation, scientific zoological research, captive breeding of rare species, and environmental education.\n• Opening Hours: 9:00 AM – 6:00 PM (Summer: April–October), 9:00 AM – 5:00 PM (Winter: November–March). Closed on Sundays (except national holidays).\n• Ticket Prices: Adults 50 BDT, Children under 2 years enter Free, Zoo Museum Entry: 10 BDT.\n• Significance: Serves as Bangladesh’s foremost living biology laboratory for university researchers, biology students, and wildlife conservationists.',
        descBn: '• মূল লক্ষ্য: বন্যপ্রাণী সংরক্ষণ, বৈজ্ঞানিক গবেষণা, বিরল প্রজাতির কৃত্রিম প্রজনন ও পরিবেশ সচেতনতা তৈরি।\n• সময়সূচি: সকাল ৯:০০ টা থেকে সন্ধ্যা ৬:০০ টা (গ্রীষ্মকালে) এবং সকাল ৯:০০ টা থেকে বিকাল ৫:০০ টা (শীতকালে)। প্রতি রবিবার বন্ধ (সরকারি ছুটির দিন ব্যতীত)।\n• টিকিট মূল্য: সাধারণ প্রবেশ ফি ৫০ টাকা, ২ বছরের নিচের শিশুদের জন্য ফ্রি, চিড়িয়াখানা জাদুঘর প্রবেশ ফি ১০ টাকা।\n• গুরুত্ব: বিশ্ববিদ্যালয় শিক্ষার্থী ও গবেষকদের জন্য দেশের সবচেয়ে বড় জীববৈচিত্র্য ও প্রাণিবিদ্যা শিক্ষাকেন্দ্র।',
      },
    ],
  },
  {
    cardNum: 2,
    title: 'Card 2: Bonomaya',
    titleBn: 'কার্ড ২: বনমায়া ইকো-পার্ক ও লেকসাইড উদ্যান',
    icon: '🌿',
    bgImage: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Lush ecological sanctuary and tranquil waterside retreat adjacent to DIU Smart City',
    subtitleBn: 'ড্যাফোডিল স্মার্ট সিটির সন্নিকটে অবস্থিত স্নিগ্ধ সবুজ ইকো-ট্যুরিজম ও প্রকৃতি উদ্যান',
    content: [
      {
        heading: 'Introduction, Location & Purpose',
        headingBn: 'পরিচিতি, অবস্থান ও প্রতিষ্ঠার লক্ষ্য',
        desc: 'Bonomaya (বনমায়া) is an eco-friendly ecological sanctuary, botanical park, and agro-tourism retreat situated along the Birulia canal in Savar, right next to the permanent campus of Daffodil International University. Its purpose is to conserve riverine flora, promote biodiversity education, and provide clean green breathing space away from urban industrial sprawl.',
        descBn: 'বনমায়া হলো বিরুলিয়া খালের তীরঘেঁষে গড়ে ওঠা একটি প্রাকৃতিক ইকো-উদ্যান ও বোটানিক্যাল পার্ক, যা ড্যাফোডিল আন্তর্জাতিক বিশ্ববিদ্যালয়ের স্থায়ী ক্যাম্পাসের একদম পাশেই অবস্থিত। নদীমাতৃক বাংলার দেশীয় গাছপালা সংরক্ষণ, সবুজায়ন ও শিক্ষার্থীদের জন্য দূষণমুক্ত উন্মুক্ত প্রাকৃতিক পরিবেশ নিশ্চিত করাই এর মূল লক্ষ্য।',
      },
      {
        heading: 'Main Attractions & Student Significance',
        headingBn: 'প্রধান আকর্ষণ ও শিক্ষার্থীদের জন্য গুরুত্ব',
        desc: '• Main Attractions: Lotus and water lily canals, arched wooden footbridges, bamboo groves, herbal medicinal plant orchards, and scenic sunset viewing decks.\n• Available Facilities: Shaded study benches, nature photography trails, pedal boating, and outdoor refreshment spots.\n• Student Value: DIU students and environmental clubs frequently visit Bonomaya for club meetings, team building, outdoor study sessions, and mental rejuvenation in pure nature.',
        descBn: '• প্রধান আকর্ষণ: পদ্মপুকুর ও শাপলা খাল, কাঠের নান্দনিক সাঁকো, বাঁশঝাড়, ঔষধি ও ফলদ বৃক্ষের বাগান এবং নয়নাভিরাম সূর্যাস্ত দেখার ডেক।\n• নাগরিক সুবিধা: বসার জন্য ছায়াসুনিবিড় বেঞ্চ, ওয়াকিং ট্রেইল, প্যাডেল বোট রাইডিং এবং ফ্রেশ রিফ্রেশমেন্ট কর্নার।\n• শিক্ষার্থীদের গুরুত্ব: ডিআইইউ শিক্ষার্থীরা ও বিভিন্ন ক্লাব নিয়মিত এখানে আউটডোর স্টাডি, গ্রুপ মিটিং, ফটোগ্রাফি ও রিফ্রেশমেন্টের জন্য আসে।',
      },
    ],
  },

  // =========================================================================
  // 2. ZOO EXPLORATION (CARDS 3, 4 & 5)
  // =========================================================================
  {
    cardNum: 3,
    title: 'Card 3: Animal Kingdom',
    titleBn: 'কার্ড ৩: প্রাণিজগতের বৈচিত্র্য ও আবাসস্থল',
    icon: '🐅',
    bgImage: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Over 3,000 specimens spanning 191 species of mammals, birds, and reptiles',
    subtitleBn: '১৯১টি প্রজাতির ৩,০০০-এর বেশি স্তন্যপায়ী, পাখি ও সরীসৃপের সমাহার',
    content: [
      {
        heading: 'Mammals & Apex Predators',
        headingBn: 'স্তন্যপায়ী বন্যপ্রাণী ও শীর্ষ শিকারী',
        desc: '• Royal Bengal Tiger (Panthera tigris tigris): National animal of Bangladesh native to the Sundarbans mangrove; apex carnivore renowned for its swimming prowess and nocturnal hunting.\n• Asian Elephant (Elephas maximus): Native to hilly forests of Chattogram and Sylhet; massive herbivores consuming up to 150 kg of grass, roots, and banana stems daily.\n• Spotted Deer / Chital (Axis axis): Gregarious herbivores of the Sundarbans with golden coats and permanent white spots.\n• African Lion, White Rhinoceros, Zebra, Giraffe, Black Bear, and Gibbons.',
        descBn: '• রয়েল বেঙ্গল টাইগার: বাংলাদেশের জাতীয় পশু, সুন্দরবনের শীর্ষ শিকারী ও দক্ষ সাঁতারু।\n• এশীয় হাতি: চট্টগ্রাম ও সিলেটের পাহাড়ি বনাঞ্চলের বিশাল স্তন্যপায়ী প্রাণী, যারা দিনে প্রায় ১৫০ কেজি ঘাস ও লতাপাতা খায়।\n• চিত্রা হরিণ: সুন্দরবনের মায়াবী হরিণ, যাদের শরীরে স্থায়ী সাদা ফোঁটা থাকে।\n• অন্যান্য: আফ্রিকান সিংহ, সাদা গণ্ডার, জেব্রা, জিরাফ, ভাল্লুক ও বিভিন্ন প্রজাতির বানর-উল্লুক।',
      },
      {
        heading: 'Birds, Reptiles & Rare Fauna',
        headingBn: 'পাখি, সরীসৃপ ও বিরল জলজ জীব',
        desc: '• Aviary Wonders: Over 1,500 birds of 67 species including Indian Peafowl, Great Hornbill, Sarus Crane, Pelicans, White-bellied Sea Eagles, and vibrant Macaws.\n• Reptiles: Freshwater Gharial (Gavialis gangeticus) with its elongated slender snout specialized for catching fish; Saltwater Crocodile, Burmese Python, and King Cobra.\n• Lake Ecosystem: The 30-acre natural lakes host resident ducks and thousands of migratory whistling ducks from Siberia during winter.',
        descBn: '• পক্ষিশালা: ময়ূর, ধনেশ, সারস, পেলিক্যান, শঙ্খচিল ও রঙিন ম্যাকাওসহ ৬৭ প্রজাতির ১,৫০০ এর অধিক পাখি।\n• সরীসৃপ: সংকটাপন্ন মিঠাপানির ঘড়িয়াল (মাছ শিকারের জন্য বিশেষ সরু মুখ), লোনাপানির কুমির, অজগর ও শঙ্খচূড় সাপ।\n• লেকের পরিবেশ: শীতকালে চিড়িয়াখানার লেকে সুদূর সাইবেরিয়া থেকে হাজার হাজার পরিযায়ী বালিহাঁস ও পানকৌড়ি আশ্রয় নেয়।',
      },
    ],
  },
  {
    cardNum: 4,
    title: 'Card 4: Animal Habitats and Conservation',
    titleBn: 'কার্ড ৪: প্রাণীর যত্ন, বাসস্থান ও জীববৈচিত্র্য সংরক্ষণ',
    icon: '🏥',
    bgImage: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Scientific veterinary healthcare, captive breeding, and wildlife protection',
    subtitleBn: 'আধুনিক চিকিৎসা, কৃত্রিম প্রজনন ও বন্যপ্রাণী সুরক্ষা কার্যক্রম',
    content: [
      {
        heading: 'Veterinary Healthcare & Nutritional Diets',
        headingBn: 'পশুচিকিৎসা ও পুষ্টিকর খাদ্য ব্যবস্থাপনা',
        desc: '• Veterinary Hospital: Modern quarantine wards, clinical pathology labs, and surgical suites ensure round-the-clock veterinary care and disease prevention.\n• Balanced Nutrition: Animals receive certified, species-specific diets prepared fresh daily (tested beef and poultry for carnivores, fresh grass, greens, and grains for herbivores).\n• Enclosure Enrichment: Naturalistic environments with moats, wooden climbing logs, and swimming ponds reduce stress and foster natural animal instincts.',
        descBn: '• আধুনিক হাসপাতাল: কোয়ারেন্টাইন ওয়ার্ড, প্যাথলজিক্যাল ল্যাব ও অস্ত্রোপচার সুবিধাসম্পন্ন বিশেষায়িত হাসপাতাল সার্বক্ষণিক চিকিৎসাসেবা দেয়।\n• পুষ্টিকর খাবার: প্রতিদিন মানসম্মত ও স্বাস্থ্যসম্মত সুষম খাদ্য তালিকা নিশ্চিত করা হয় (মাংসাশীদের জন্য পরীক্ষিত মাংস এবং তৃণভোজীদের জন্য কাঁচা ঘাস ও ফলমূল)।\n• বাসস্থানের সমৃদ্ধি: খাচায় প্রাকৃতিক পরিখা, গাছের গুঁড়ি ও জলাশয় তৈরি করে বন্য পরিবেশের অনুভূতি বজায় রাখা হয়।',
      },
      {
        heading: 'Breeding Programs & Wildlife Legal Protection',
        headingBn: 'প্রজনন প্রকল্প ও আইনগত বন্যপ্রাণী সুরক্ষা',
        desc: '• Captive Breeding Success: Highly successful breeding programs for endangered species including the Royal Bengal Tiger and the critically endangered Freshwater Gharial.\n• Legal Safeguards: Governed under the Bangladesh Wildlife (Conservation and Security) Act, 2012 and international CITES conventions prohibiting poaching and illegal wildlife trade.\n• Biodiversity Importance: Preserving genetic lineages of endangered species ensures ecological equilibrium and prevents total species extinction.',
        descBn: '• প্রজনন প্রকল্প: রয়েল বেঙ্গল টাইগার ও সংকটাপন্ন মিঠাপানির ঘড়িয়ালের সফল কৃত্রিম প্রজনন প্রকল্প পরিচালিত হচ্ছে।\n• বন্যপ্রাণী আইন: ‘বন্যপ্রাণী (সংরক্ষণ ও নিরাপত্তা) আইন, ২০১২’ এবং আন্তর্জাতিক সাইটস (CITES) অনুযায়ী সব প্রাণী কঠোর সুরক্ষায় থাকে।\n• জীববৈচিত্র্যের গুরুত্ব: প্রতিটি প্রাণীর সুরক্ষা প্রাকৃতিক বাস্তুতন্ত্র ও খাদ্যশৃঙ্খলের ভারসাম্য রক্ষার জন্য অপরিহার্য।',
      },
    ],
  },
  {
    cardNum: 5,
    title: 'Card 5: Zoo Facilities and Visitor Guidelines',
    titleBn: 'কার্ড ৫: চিড়িয়াখানার সুযোগ-সুবিধা ও দর্শনার্থী আচরণবিধি',
    icon: '📜',
    bgImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Visitor amenities, ticketing protocol, and essential wildlife safety ethics',
    subtitleBn: 'দর্শনার্থীদের সেবা, টিকিট গ্রহণ এবং অবশ্য পালনীয় সুরক্ষা আচরণবিধি',
    content: [
      {
        heading: 'Visitor Amenities & Services',
        headingBn: 'দর্শনার্থীদের জন্য উপলব্ধ সুবিধাসমূহ',
        desc: '• Electric Eco-Vans: Battery-operated shuttle vehicles available for elderly, children, and differently-abled visitors.\n• Rest & Refreshments: Shaded rest pavilions throughout the 186 acres, clean drinking water filtration units, hygienic washrooms, and authorized food kiosks.\n• Zoological Museum: Houses historical skeletal taxidermy specimens, educational fossils, and interactive biodiversity displays.',
        descBn: '• ইলেকট্রিক ইকো-ভ্যান: বয়োবৃদ্ধ, শিশু ও বিশেষ চাহিদাসম্পন্ন ব্যক্তিদের ক্যাম্পাসে চলাচলের জন্য ব্যাটারিচালিত পরিবেশবান্ধব ভ্যান রয়েছে।\n• বিশ্রাম ও পানীয়: পুরো চত্বরে ছায়াযুক্ত বিশ্রামাগার, ফিল্টার করা বিশুদ্ধ খাবার পানি, পরিষ্কার শৌচাগার ও অনুমোদিত ফুড কিয়স্ক রয়েছে।\n• জুওলজিক্যাল মিউজিয়াম: প্রাণীদের কঙ্কাল, ট্যাক্সিডার্মি নমুনা ও বিলুপ্তপ্রায় প্রাণীর ইতিহাসসমৃদ্ধ শিক্ষণীয় জাদুঘর।',
      },
      {
        heading: 'Essential Rules & Code of Conduct',
        headingBn: 'জরুরি নিয়মাবলি ও দায়িত্বশীল আচরণবিধি',
        desc: '1. STRICTLY FORBIDDEN to feed any animal: Outside snacks (chips, bread, nuts) cause fatal bacterial infections, obesity, and death.\n2. DO NOT tease, shout, or throw pebbles/objects into animal enclosures.\n3. ZERO PLASTIC LITTERING: Dispose of wrappers and bottles strictly into designated waste receptacles.\n4. Stay behind security barricades and guardrails at all times for personal and animal safety.',
        descBn: '১. প্রাণীদের খাবার দেওয়া সম্পূর্ণ নিষেধ: বাইরের খাবার (চিপস, রুটি, চানাচুর) খেলে প্রাণীদের মারাত্মক পেটের পীড়া ও মৃত্যু হতে পারে।\n২. প্রাণীদের উদ্দেশ্য করে ঢিল ছোঁড়া, চিৎকার করা বা উত্ত্যক্ত করা সম্পূর্ণ দণ্ডনীয় অপরাধ।\n৩. প্লাস্টিক দূষণ রোধ: পানির বোতল ও চিপসের প্যাকেট নির্দিষ্ট ডাস্টবিনে ফেলুন।\n৪. ব্যক্তিগত ও প্রাণীদের সুরক্ষায় সর্বদা নিরাপত্তা বেষ্টনীর বাইরে অবস্থান করুন।',
      },
    ],
  },

  // =========================================================================
  // 3. BONOMAYA EXPLORATION (CARDS 6, 7 & 8)
  // =========================================================================
  {
    cardNum: 6,
    title: 'Card 6: Natural Environment and Attractions',
    titleBn: 'কার্ড ৬: বনমায়ার প্রাকৃতিক পরিবেশ ও নয়নাভিরাম আকর্ষণ',
    icon: '🌸',
    bgImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Canal-side greenery, rich indigenous flora, and tranquil sunset trails',
    subtitleBn: 'খালপাড়ের সবুজ বৃক্ষরাজি, দেশীয় উদ্ভিদের সমাহার ও মনমুগ্ধকর প্রাকৃতিক পরিবেশ',
    content: [
      {
        heading: 'Natural Surroundings & Ecological Richness',
        headingBn: 'প্রাকৃতিক চারপাশ ও উদ্ভিদের প্রাচুর্য',
        desc: 'Nestled along the quiet Birulia canal, Bonomaya is blanketed by mature mahogany, neem, debdaru, and indigenous fruit-bearing trees. Its thriving wetlands feature native water hyacinths, pink water lilies (Shapla), and lotus ponds that attract colorful dragonflies, kingfishers, and herons.',
        descBn: 'শান্ত বিরুলিয়া খালের পাড়ে গড়ে ওঠা বনমায়ায় রয়েছে মেহগনি, নিম, দেবদারু ও দেশীয় ফলের গাছগাছালি। এর প্রাকৃতিক জলাশয়ে ফোটে জাতীয় ফুল শাপলা ও পদ্ম, যেখানে মাছরাঙা, বক ও ঘুঘু পাখির অবাধ বিচরণ দেখতে পাওয়া যায়।',
      },
      {
        heading: 'Exploration Opportunities for Students',
        headingBn: 'শিক্ষার্থী ও দর্শনার্থীদের অন্বেষণের সুযোগ',
        desc: '• Nature Walking Trails: Paved brick and grass pathways for relaxing morning or evening walks.\n• Lakeside Observation Decks: Elevated timber platforms providing panoramic sunset views over the Birulia riverfront.\n• Botany Field Studies: Excellent living laboratory for Agriculture and Environmental Engineering students to study local plant ecosystems.',
        descBn: '• নেচার ওয়াকিং ট্রেইল: সকাল ও বিকেলে হাঁটার জন্য ইট ও ঘাসের মনোরম সবুজ পথ।\n• লেকসাইড ভিউ ডেক: খালের ওপর কাঠের পাটাতন যেখানে বসে সূর্যাস্ত ও স্নিগ্ধ নির্মল বাতাস উপভোগ করা যায়।\n• উদ্ভিদবিজ্ঞান গবেষণা: কৃষি ও পরিবেশ বিজ্ঞানের শিক্ষার্থীদের জন্য দেশীয় উদ্ভিদের জীবন্ত গবেষণাগার।',
      },
    ],
  },
  {
    cardNum: 7,
    title: 'Card 7: Activities and Facilities',
    titleBn: 'কার্ড ৭: বিনোদনমূলক কার্যক্রম ও উপলব্ধ সুবিধাসমূহ',
    icon: '🚣',
    bgImage: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Pedal boating, group study gazebos, traditional refreshments, and eco-cottages',
    subtitleBn: 'প্যাডেল বোটিং, উন্মুক্ত স্টাডি গেজেবো, দেশীয় নাস্তা ও ইকো-কটেজ সুবিধা',
    content: [
      {
        heading: 'Recreational Activities & Boating',
        headingBn: 'বিনোদনমূলক বিনোদন ও প্যাডেল বোটিং',
        desc: '• Canal Pedal Boating: 2-seater and 4-seater pedal boats available with mandatory life jackets for safe gliding across the water.\n• Photography & Creative Sessions: Highly popular venue for amateur photographers, student club creative shoots, and open-air poetry circles.\n• Outdoor Brainstorming: Shaded thatch-roof gazebos equipped with wooden benches for group discussions and assignment work.',
        descBn: '• খালের জলে প্যাডেল বোটিং: লাইফ জ্যাকেটসহ ২ ও ৪ সিটের প্যাডেল বোটে চড়ে নিরাপদ জলভ্রমণ।\n• ফটোগ্রাফি ও ক্রিয়েটিভ সেশন: শিক্ষার্থী ও শৌখিন আলোকচিত্রীদের জন্য মনোমুগ্ধকর ল্যান্ডস্কেপ ফটোগ্রাফির আদর্শ স্থান।\n• উন্মুক্ত ব্রেইনস্টর্মিং: খড়ের ছাদযুক্ত ছায়ানিবিড় গেজেবোতে বসে দলীয় আলোচনা ও অ্যাসাইনমেন্ট তৈরির চমৎকার সুযোগ।',
      },
      {
        heading: 'Food, Dining & Event Facilities',
        headingBn: 'খাবারদাবার, ক্যাফেটেরিয়া ও ইভেন্ট সুবিধা',
        desc: '• Fresh Local Refreshments: Open-air cafe offering tender green coconuts (Daab), fresh fruit juices, traditional Bengali snacks, and hot milk tea.\n• Student Group Retreats: Pre-arranged subsidized lunch packages available for registered DIU departmental picnics and club gatherings.\n• Restroom & Prayer Space: Clean sanitation facilities and dedicated quiet prayer pavilions available for visitors.',
        descBn: '• সতেজ খাবার ও রিফ্রেশমেন্ট: টাটকা ডাবের পানি, তাজা ফলের জুস, ঐতিহ্যবাহী পিঠাপুলি ও গরম চা সমৃদ্ধ ক্যাফে।\n• পিকনিক ও রিট্রিট: ডিআইইউ বিভিন্ন ডিপার্টমেন্ট ও ক্লাবের জন্য পূর্ব-নির্ধারিত পিকনিক ও ডে-আউটিং প্যাকেজ।\n• অন্যান্য সুবিধা: পরিষ্কার শৌচাগার, নিরাপদ সীমানা ও নামাজের সুব্যবস্থা।',
      },
    ],
  },
  {
    cardNum: 8,
    title: 'Card 8: Ticketing, Booking and Visitor Guidelines',
    titleBn: 'কার্ড ৮: টিকিট, বুকিং, খরচ ও দর্শনার্থী নির্দেশিকা',
    icon: '🎫',
    bgImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80',
    subtitle: 'Entry fees, operating hours, booking procedures, and safety guidelines',
    subtitleBn: 'প্রবেশ ফি, সময়সূচি, বুকিং নিয়মাবলি এবং দর্শনার্থীদের নিরাপত্তা বিধিমালা',
    content: [
      {
        heading: 'Entry Fees, Hours & Booking Procedures',
        headingBn: 'প্রবেশ মূল্য, সময়সূচি ও বুকিং পদ্ধতি',
        desc: '• Entry Ticket: 50 – 80 BDT per person (Special concession available upon presenting a valid DIU Student ID card).\n• Pedal Boat Rental: 100 – 150 BDT per 30 minutes.\n• Opening Hours: Open 7 days a week from 8:00 AM to 7:00 PM.\n• Group Reservations: Departmental picnics, club gatherings, and photography shoots require advance reservation with the site office.',
        descBn: '• প্রবেশ মূল্য: জনপ্রতি ৫০ – ৮০ টাকা (বৈধ ডিআইইউ স্টুডেন্ট আইডি কার্ড দেখালে বিশেষ ছাড় পাওয়া যায়)।\n• বোটিং ভাড়া: প্রতি ৩০ মিনিটের জন্য ১০০ – ১৫০ টাকা।\n• সময়সূচি: সপ্তাহের ৭ দিনই সকাল ৮:০০ টা থেকে সন্ধ্যা ৭:০০ টা পর্যন্ত খোলা থাকে।\n• গ্রুপ বুকিং: ডিপার্টমেন্টাল পিকনিক বা ক্লাব ইভেন্টের জন্য অফিসিয়াল ডেস্কে আগে যোগাযোগ করে বুকিং নিশ্চিত করতে হয়।',
      },
      {
        heading: 'Visitor Rules, Water Safety & Payment Methods',
        headingBn: 'নিরাপত্তা বিধি, ওয়াটার সেফটি ও পেমেন্ট মাধ্যম',
        desc: '1. Water Safety: Wearing life jackets during pedal boating is STRICTLY COMPULSORY; swimming in the canal is strictly prohibited.\n2. Protect Nature: Do not pluck rare flowers, damage tree branches, or disturb nesting aquatic birds.\n3. Zero Noise Pollution: Loud amplified music systems are not permitted to preserve the acoustic peace.\n4. Payment Methods: Cash, bKash, and Nagad digital MFS are fully accepted at the counter.',
        descBn: '১. ওয়াটার সেফটি: প্যাডেল বোটে ওঠার সময় লাইফ জ্যাকেট পরিধান করা বাধ্যতামূলক; খালে সাঁতার কাটা সম্পূর্ণ নিষেধ।\n২. পরিবেশ রক্ষা: ফুল ছেঁড়া, গাছের ক্ষতি করা বা জলচর পাখিদের বিরক্ত করা নিষেধ।\n৩. শব্দদূষণ পরিহার: বনের স্বাভাবিক নীরবতা রক্ষায় উচ্চস্বরে সাউন্ড বক্স বাজানো সম্পূর্ণ নিষিদ্ধ।\n৪. পেমেন্ট পদ্ধতি: প্রবেশ কাউন্টারে ক্যাশ (নগদ টাকা), বিকাশ ও নগদ মোবাইল ব্যাংকিং গ্রহণযোগ্য।',
      },
    ],
  },
];

const ZOO_BONOMAYA_QUESTIONS = [
  {
    id: 'zb_q1',
    promptEn: 'When was the Bangladesh National Zoo in Mirpur established, and what is its approximate land area?',
    promptBn: 'মিরপুরে অবস্থিত বাংলাদেশ জাতীয় চিড়িয়াখানা কত সালে প্রতিষ্ঠিত হয় এবং এর আনুমানিক আয়তন কত?',
    options: [
      { id: 'a', textEn: 'Established in 1974, spanning approx. 186.63 acres with two natural lakes', textBn: '১৯৭৪ সালে প্রতিষ্ঠিত, আয়তন প্রায় ১৮৬.৬৩ একর এবং রয়েছে দুটি প্রাকৃতিক লেক' },
      { id: 'b', textEn: 'Established in 2020, spanning only 2 acres', textBn: '২০২০ সালে প্রতিষ্ঠিত, মাত্র ২ একর' },
      { id: 'c', textEn: 'Established in 1800 with no animals', textBn: '১৮০০ সালে কোনো প্রাণী ছাড়াই প্রতিষ্ঠিত' },
      { id: 'd', textEn: 'Established in 2010 inside a shopping mall', textBn: '২০১০ সালে একটি শপিং মলের ভেতরে প্রতিষ্ঠিত' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The Bangladesh National Zoo was established in 1974 in Mirpur-1, covering 186.63 acres with two lakes hosting wildlife and migratory birds.',
    explanationBn: 'বাংলাদেশ জাতীয় চিড়িয়াখানা ১৯৭৪ সালে মিরপুর-১ এ ১৮৬.৬৩ একর জায়গাজুড়ে প্রতিষ্ঠিত হয়, যেখানে রয়েছে ৩০ একরের দুটি লেক।',
  },
  {
    id: 'zb_q2',
    promptEn: 'Which critically endangered reptile species has a successful captive breeding conservation program at the Bangladesh National Zoo?',
    promptBn: 'বাংলাদেশ জাতীয় চিড়িয়াখানায় কোন মহাবিপন্ন সরীসৃপ প্রজাতির সফল কৃত্রিম প্রজনন ও সংরক্ষণ প্রকল্প রয়েছে?',
    options: [
      { id: 'a', textEn: 'Freshwater Gharial (Gavialis gangeticus)', textBn: 'মিঠাপানির ঘড়িয়াল (গ্যাভিয়ালিস গ্যাঞ্জেটিকাস)' },
      { id: 'b', textEn: 'Komodo Dragon from Australia', textBn: 'অস্ট্রেলিয়ার কোমোডো ড্রাগন' },
      { id: 'c', textEn: 'Sea Turtle from Antarctica', textBn: 'অ্যান্টার্কটিকার সামুদ্রিক কচ্ছপ' },
      { id: 'd', textEn: 'Desert Chameleon', textBn: 'মরুভূমির গিরগিটি' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The National Zoo operates a globally recognized captive breeding initiative for the critically endangered Freshwater Gharial to restore wild populations.',
    explanationBn: 'চিড়িয়াখানায় মহাবিপন্ন দেশীয় মিঠাপানির ঘড়িয়ালের সফল কৃত্রিম প্রজনন প্রকল্প পরিচালিত হচ্ছে বিলুপ্তি ঠেকানোর লক্ষ্যে।',
  },
  {
    id: 'zb_q3',
    promptEn: 'According to Zoo visitor safety guidelines, why is feeding outside human snacks (chips, bread) to animals strictly forbidden?',
    promptBn: 'চিড়িয়াখানার নিয়ম অনুযায়ী প্রাণীদের বাইরের খাবার (চিপস, রুটি, চানাচুর) দেওয়া কেন সম্পূর্ণ নিষেধ?',
    options: [
      { id: 'a', textEn: 'It causes severe bacterial infection, digestive blockages, and fatal sickness in animals', textBn: 'এটি প্রাণীদের মারাত্মক পেটের অসুখ, ইনফেকশন ও মৃত্যুর কারণ হতে পারে' },
      { id: 'b', textEn: 'Because chips are too expensive', textBn: 'কারণ চিপসের দাম অনেক বেশি' },
      { id: 'c', textEn: 'Because animals prefer ice cream only', textBn: 'কারণ প্রাণীরা শুধু আইসক্রিম পছন্দ করে' },
      { id: 'd', textEn: 'Because animals do not have mouths', textBn: 'কারণ প্রাণীদের খাওয়ার মুখ নেই' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Feeding outside food violates veterinary diets, exposing wildlife to fatal toxicities, choking hazards, and intestinal infections.',
    explanationBn: 'বাইরের প্রক্রিয়াজাত খাবার বন্যপ্রাণীর পরিপাকতন্ত্রে মারাত্মক সংক্রমণ ও মৃত্যুর কারণ হয়, তাই খাবার দেওয়া সম্পূর্ণ নিষেধ।',
  },
  {
    id: 'zb_q4',
    promptEn: 'Where is Bonomaya eco-park located in relation to Daffodil Smart City, and what natural feature borders it?',
    promptBn: 'ড্যাফোডিল স্মার্ট সিটির তুলনায় বনমায়া ইকো-পার্ক কোথায় অবস্থিত এবং এর কোল ঘেঁষে কোন প্রাকৃতিক উপাদান রয়েছে?',
    options: [
      { id: 'a', textEn: 'In Birulia, Savar, situated right adjacent to DIU campus along the scenic water canal', textBn: 'বিরুলিয়া, সাভারে ডিআইইউ ক্যাম্পাসের কোল ঘেঁষে শান্ত খালের তীরে অবস্থিত' },
      { id: 'b', textEn: 'In the Sahara Desert', textBn: 'সাহারা মরুভূমির মাঝে' },
      { id: 'c', textEn: 'Inside Chittagong sea port', textBn: 'চট্টগ্রাম সমুদ্রবন্দরের ভেতর' },
      { id: 'd', textEn: 'On top of Mount Everest', textBn: 'মাউন্ট এভারেস্টের চূড়ায়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Bonomaya is located along the Birulia water canal right adjacent to Daffodil Smart City, offering a lush natural retreat for students.',
    explanationBn: 'বনমায়া ড্যাফোডিল স্মার্ট সিটির স্থায়ী ক্যাম্পাসের পাশে বিরুলিয়া খালের তীরে সবুজ প্রাকৃতিক পরিবেশে অবস্থিত।',
  },
  {
    id: 'zb_q5',
    promptEn: 'What vital water safety rule and accepted digital payment methods apply when exploring Bonomaya?',
    promptBn: 'বনমায়ায় প্যাডেল বোটিং করার ক্ষেত্রে কোন সুরক্ষাবিধি এবং কাউন্টারে কোন ডিজিটাল পেমেন্ট পদ্ধতি প্রযোজ্য?',
    options: [
      { id: 'a', textEn: 'Life jackets are strictly compulsory for boating; Cash, bKash, and Nagad are accepted', textBn: 'বোটিংয়ের জন্য লাইফ জ্যাকেট পরা বাধ্যতামূলক; ক্যাশ, বিকাশ ও নগদ গ্রহণযোগ্য' },
      { id: 'b', textEn: 'No life jackets allowed; Cryptocurrency only', textBn: 'লাইফ জ্যাকেট পরা নিষেধ; শুধু ক্রিপ্টোকারেন্সি চলে' },
      { id: 'c', textEn: 'Boating is done with eyes closed; Gold coins only', textBn: 'চোখ বন্ধ করে বোট চালাতে হয়; শুধু স্বর্ণমুদ্রা চলে' },
      { id: 'd', textEn: 'Swimming without life jacket is encouraged', textBn: 'লাইফ জ্যাকেট ছাড়া সাঁতার কাটতে উৎসাহিত করা হয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Safety regulations mandate life jackets on all pedal boats, and transactions are supported via Cash, bKash, and Nagad.',
    explanationBn: 'প্যাডেল বোটে লাইফ জ্যাকেট পরা বাধ্যতামূলক এবং প্রবেশ ও সুবিধার বিল নগদ টাকা, বিকাশ বা নগদে পরিশোধ করা যায়।',
  },
];

export const SubLevelZooBonomaya: React.FC<SubLevelZooBonomayaProps> = ({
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

  const totalCards = ZOO_BONOMAYA_CARDS.length;
  const currentCard = ZOO_BONOMAYA_CARDS[currentCardIndex];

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

  const currentQ = ZOO_BONOMAYA_QUESTIONS[currentQIndex];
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
    if (currentQIndex < ZOO_BONOMAYA_QUESTIONS.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {!inQuiz ? (
        /* =================================================================== */
        /* 8 SEQUENTIAL ZOO & BONOMAYA EXPLORATION CARDS                       */
        /* =================================================================== */
        <div className="space-y-4">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-lime-400">
              <span className="text-base">{currentCard.icon}</span>
              <span>
                {lang === 'bn'
                  ? `চিড়িয়াখানা ও বনমায়া • কার্ড ${currentCardIndex + 1} / ${totalCards}`
                  : `Zoo & Bonomaya Hub • Card ${currentCardIndex + 1} of ${totalCards}`}
              </span>
            </span>
            <div className="flex items-center gap-1">
              {ZOO_BONOMAYA_CARDS.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    currentCardIndex === idx
                      ? 'w-5 bg-lime-400'
                      : idx < currentCardIndex
                      ? 'w-2 bg-slate-600'
                      : 'w-2 bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Sequential Card with Authentic Background Image & High Contrast Overlay */}
          <div className="relative rounded-game-2xl bg-[#0E1A2C] border-2 border-lime-500/40 shadow-2xl overflow-hidden animate-fadeIn">
            {/* Background Image Container */}
            <div className="relative h-48 sm:h-56 bg-slate-900 overflow-hidden">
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
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-lime-500/25 text-lime-300 border border-lime-500/50 backdrop-blur-md">
                  Card {currentCard.cardNum} of {totalCards}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-lg sm:text-xl font-black text-white drop-shadow-md">
                  {lang === 'bn' ? currentCard.titleBn : currentCard.title}
                </h3>
                <p className="text-xs text-lime-200 mt-0.5 font-medium drop-shadow">
                  {lang === 'bn' ? currentCard.subtitleBn : currentCard.subtitle}
                </p>
              </div>
            </div>

            {/* Card Content Details */}
            <div className="p-4 sm:p-5 space-y-3.5 bg-[#0E1A2C]/95 text-xs text-slate-200">
              {currentCard.content.map((sec, idx) => (
                <div key={idx} className="p-3.5 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1.5">
                  <h4 className="font-extrabold text-lime-400 text-xs flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-questLime shrink-0" />
                    <span>{lang === 'bn' ? sec.headingBn : sec.heading}</span>
                  </h4>
                  <p className="text-slate-300 leading-relaxed whitespace-pre-line text-xs font-sans">
                    {lang === 'bn' ? sec.descBn : sec.desc}
                  </p>
                </div>
              ))}

              {/* Official Source Provenance */}
              <div className="pt-2 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] text-lime-400">
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                <a
                  href="https://daffodilvarsity.edu.bd"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:underline truncate"
                >
                  Verified Official DIU Reference: https://daffodilvarsity.edu.bd/green-campus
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
                    ? 'কুইজ শুরু করুন'
                    : 'Start Quiz'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* =================================================================== */
        /* ZOO & BONOMAYA QUIZ: 5 QUESTIONS WITH IMMEDIATE FEEDBACK & POINTS   */
        /* =================================================================== */
        <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 space-y-4 animate-fadeIn">
          {/* Quiz Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-lime-500/20 text-lime-400 border border-lime-500/40">
                {lang === 'bn' ? 'চিড়িয়াখানা ও বনমায়া জ্ঞান কুইজ' : 'Zoo & Bonomaya Knowledge Quiz'}
              </span>
              <h4 className="text-sm font-black text-slate-100 mt-1">
                {lang === 'bn'
                  ? `প্রশ্ন ${currentQIndex + 1} / ${ZOO_BONOMAYA_QUESTIONS.length}`
                  : `Question ${currentQIndex + 1} of ${ZOO_BONOMAYA_QUESTIONS.length}`}
              </h4>
            </div>
            <div className="flex items-center gap-1">
              {ZOO_BONOMAYA_QUESTIONS.map((q, idx) => (
                <div
                  key={idx}
                  className={`w-3 h-3 rounded-full ${
                    selectedOptions[q.id]
                      ? selectedOptions[q.id] === q.correctOptionId
                        ? 'bg-questLime'
                        : 'bg-red-400'
                      : currentQIndex === idx
                      ? 'bg-lime-400 animate-pulse'
                      : 'bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Question Prompt */}
          <div className="p-3.5 rounded-game-lg bg-[#0E1A2C] border border-slate-800">
            <p className="text-xs sm:text-sm font-bold text-slate-100 leading-relaxed font-sans">
              {lang === 'bn' ? currentQ.promptBn : currentQ.promptEn}
            </p>
          </div>

          {/* Multiple Choice Options */}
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
              className={`p-3.5 rounded-game-lg border text-xs leading-relaxed animate-fadeIn ${
                isCorrect
                  ? 'bg-[#142E28]/80 border-questLime/50 text-emerald-200'
                  : 'bg-[#2A1515]/80 border-red-500/50 text-red-200'
              }`}
            >
              <div className="font-extrabold flex items-center gap-1.5 mb-1">
                <span>{isCorrect ? '✅' : '💡'}</span>
                <span>
                  {isCorrect
                    ? lang === 'bn'
                      ? 'সঠিক উত্তর!'
                      : 'Correct Answer!'
                    : lang === 'bn'
                    ? 'সঠিক উত্তর ও ব্যাখ্যা:'
                    : 'Explanation:'}
                </span>
              </div>
              <p>{lang === 'bn' ? currentQ.explanationBn : currentQ.explanationEn}</p>
            </div>
          )}

          {/* Next / Completion Button */}
          {userSelected && (
            <div className="pt-2 flex justify-end">
              <button
                onClick={handleNextQuestion}
                className="px-5 py-2.5 rounded-game bg-questLime hover:bg-questLime-hover text-midnight text-xs font-black shadow-lime-glow flex items-center space-x-1.5 transition-transform active:scale-95"
              >
                <span>
                  {currentQIndex < ZOO_BONOMAYA_QUESTIONS.length - 1
                    ? lang === 'bn'
                      ? 'পরবর্তী প্রশ্ন'
                      : 'Next Question'
                    : lang === 'bn'
                    ? 'সাব-লেভেল সম্পন্ন করুন ও পয়েন্ট নিন'
                    : 'Complete Sub-Level & Claim Points'}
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
