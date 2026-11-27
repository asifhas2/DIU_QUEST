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

interface SubLevelFoodCourtProps {
  node: RoadmapNodeItem;
  user?: UserProfile | null;
  onComplete: () => void;
  onClose: () => void;
  lang: 'en' | 'bn';
}

const FOOD_COURT_CARDS = [
  {
    cardNum: 1,
    title: 'Card 1: Introduction and Location',
    titleBn: 'কার্ড ১: ফুড কোর্ট ও গ্রিন গার্ডেন পরিচিতি ও অবস্থান',
    icon: '🍱',
    bgImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Lakeside dining pavilion and vibrant social crossroads at Daffodil Smart City',
    subtitleBn: 'ড্যাফোডিল স্মার্ট সিটির লেকভিউ ডাইনিং ও সবুজ উদ্যান',
    content: [
      {
        heading: 'Campus Crossroads & Social Hub',
        headingBn: 'ক্যাম্পাসের প্রাণকেন্দ্র ও সামাজিক মিলনমেলা',
        desc: 'Located adjacent to the scenic artificial lake and central pedestrian walkway of Daffodil Smart City (Birulia, Ashulia), the DIU Food Court and Green Garden Pavilion serves thousands of students, faculty, and university guests daily.',
        descBn: 'ড্যাফোডিল স্মার্ট সিটির লেক ও প্রধান ওয়াকওয়ের পাশেই অবস্থিত বিশাল এই ফুড কোর্ট ও গ্রিন গার্ডেন, যেখানে প্রতিদিন হাজার হাজার শিক্ষার্থী, শিক্ষক ও কর্মকর্তা পুষ্টিকর খাবার উপভোগ করেন।',
      },
      {
        heading: 'Purpose & Student Significance',
        headingBn: 'ফুড কোর্টের লক্ষ্য ও গুরুত্ব',
        desc: 'Designed to promote physical health and campus community life, it provides hygienic, balanced, and subsidized meals from 8:00 AM to 9:00 PM, alongside open-air timber pergolas for study groups, peer discussions, and club meetings.',
        descBn: 'শিক্ষার্থীদের স্বাস্থ্যসম্মত ও স্বল্পমূল্যে পুষ্টিকর খাদ্য সরবরাহ এবং ক্লাসের অবসরে বন্ধুদের সাথে সময় কাটানোর জন্য সকাল ৮টা থেকে রাত ৯টা পর্যন্ত এটি উন্মুক্ত থাকে।',
      },
    ],
  },
  {
    cardNum: 2,
    title: 'Card 2: Food Court Rules and Guidelines',
    titleBn: 'কার্ড ২: ফুড কোর্টের শৃঙ্খলা ও স্বাস্থ্যবিধি নির্দেশিকা',
    icon: '📋',
    bgImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Standards of hygiene, cleanliness, and respectful student behavior',
    subtitleBn: 'পরিচ্ছন্নতা, বর্জ্য ব্যবস্থাপনা ও সুশৃঙ্খল পরিবেশের নিয়মাবলি',
    content: [
      {
        heading: 'Cleanliness & Waste Segregation',
        headingBn: 'পরিচ্ছন্নতা ও সঠিক বর্জ্য নিষ্কাশন',
        desc: 'Students must practice self-service clean-up: return used trays to the cleaning collection station after eating. Dispose of food scraps in green organic bins and beverage bottles/cans in blue recycling bins.',
        descBn: 'খাওয়ার পর নিজস্ব ট্রে নির্দিষ্ট কালেকশন পয়েন্টে জমা দেওয়া বাধ্যতামূলক। উচ্ছিষ্ট খাবার সবুজ বিনে এবং প্লাস্টিকের বোতল বা ক্যান নীল বিনে ফেলতে হবে।',
      },
      {
        heading: 'Queueing & Space Sharing Ethics',
        headingBn: 'লাইনে দাঁড়ানো ও টেবিল শেয়ারিংয়ের শিষ্টাচার',
        desc: '1. Always queue up patiently at food order counters.\n2. During peak lunch rush (1:00 PM – 2:30 PM), table reservation or prolonged idle sitting is strictly discouraged so fellow classmates may dine.\n3. Maintain moderate vocal volume and respect cafeteria staff.\n4. Smoking, vaping, and unauthorized commercial sales are strictly prohibited across all pavilion zones.',
        descBn: '১. ফুড কাউন্টারে সুশৃঙ্খলভাবে লাইনে দাঁড়িয়ে খাবার সংগ্রহ করুন।\n২. দুপুর ১:০০ থেকে ২:৩০ পর্যন্ত পিক আওয়ারে টেবিল দখল বা অযথা বসে থাকা নিষেধ, যাতে অন্য সহপাঠীরা বসার সুযোগ পান।\n৩. শালীনতা বজায় রাখুন এবং ক্যাফেটেরিয়া কর্মীদের সাথে শ্রদ্ধাশীল আচরণ করুন।\n৪. ফুড কোর্ট চত্বরে ধূমপান বা যে কোনো ধরনের অননুমোদিত প্রচারণা সম্পূর্ণ নিষিদ্ধ।',
      },
    ],
  },
  {
    cardNum: 3,
    title: 'Card 3: Available Food Items & Menus',
    titleBn: 'কার্ড ৩: খাবার তালিকা ও ক্যাটাগরিসমূহ',
    icon: '🍲',
    bgImage: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Diverse multi-cuisine offerings from traditional staples to quick snacks',
    subtitleBn: 'সকালের নাস্তা থেকে শুরু করে দুপুরের ভরপেট খাবার ও সান্ধ্যকালীন স্নাক্স',
    content: [
      {
        heading: 'Breakfast & Traditional Lunch Stations',
        headingBn: 'সকালের নাস্তা ও দুপুরের দেশীয় মেন্যু',
        desc: 'Breakfast (8:00 AM – 11:00 AM): Fresh hot Paratha, Egg Omelet, Daal, Vegetable Sabji, Bhuna Khichuri, and Halwa.\nLunch (12:00 PM – 3:30 PM): Steamed Basmati/Atash Rice with Chicken Curry, Rui/Pabda Fish Curry, Beef Rezala, Seasonal Bhorta platter, Daal, and Chicken Khichuri.',
        descBn: 'সকালের নাস্তা: তাজা পরোটা, ডিম ভাজি, ডাল, সবজি, ভুনা খিচুড়ি ও সুজির হালুয়া।\nদুপুরের খাবার: সাদা ভাত, মুরগির মাংস, রুই/পাবদা মাছের ঝোল, গরুর মাংস, ৫ পদের স্পেশাল ভর্তা, পাতলা ডাল ও চিকেন খিচুড়ি।',
      },
      {
        heading: 'Snacks, Fast Food & Fresh Beverages',
        headingBn: 'ফাস্টফুড, বিকেলের নাস্তা ও তাজা জুস',
        desc: 'Hot Snacks: Crispy Singara, Samucha, Egg Chops, Chicken Rolls, Sandwiches, Burgers, and Chowmein.\nBeverages & Desserts: Fresh papaya/orange juices, cold cold sweet lassi, milk tea, lemon green tea, and seasonal ice creams.',
        descBn: 'বিকেলের নাস্তা: গরম সিঙ্গাড়া, সমুচা, ডিম চপ, চিকেন রোল, বার্গার ও চাউমিন।\nপানীয়: তাজা পেঁপে ও মাল্টার জুস, মিষ্টি লাচ্ছি, স্পেশাল দুধ চা, গ্রিন টি ও আইসক্রিম।',
      },
    ],
  },
  {
    cardNum: 4,
    title: 'Card 4: Food Prices & Cost Information',
    titleBn: 'কার্ড ৪: খাবারের মূল্যতালিকা ও বাজেট তথ্য',
    icon: '💵',
    bgImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Subsidized, transparent, and affordable student pricing',
    subtitleBn: 'শিক্ষার্থীবান্ধব ভর্তুকিপ্রাপ্ত মূল্যতালিকা',
    content: [
      {
        heading: 'Verified Student Pricing Breakdown',
        headingBn: 'খাবারের সুনির্দিষ্ট মূল্যতালিকা',
        desc: '• Breakfast: Paratha (৳10), Dim Bhaji (৳15), Daal/Vegetable (৳10), Khichuri (৳35-৳50).\n• Lunch Sets: Plain Rice with Chicken & Daal (৳90-৳110), Fish Set (৳80-৳100), Beef Set (৳120-৳140), Pure Veg Set (৳50-৳60).\n• Snacks: Singara/Samucha (৳10 each), Chicken Roll (৳40), Burger (৳50-৳70), Milk Tea (৳10-৳15).\n• Fresh Juices: Papaya Juice (৳30), Lemonade (৳20), Lassi (৳40).',
        descBn: '• সকালের নাস্তা: পরোটা (৳১০), ডিম ভাজি (৳১৫), সবজি/ডাল (৳১০), ভুনা খিচুড়ি (৳৩৫-৳৫০)।\n• দুপুরের লাঞ্চ: ভাত+মুরগি+ডাল (৳৯০-৳১১০), ভাত+মাছ (৳৮০-৳১০০), ভাত+গরুর মাংস (৳১২০-৳১৪০), সবজি ও ভর্তা সেট (৳৫০-৳৬০)।\n• স্নাক্স: সিঙ্গাড়া/সমুচা (৳১০), চিকেন রোল (৳৪০), বার্গার (৳৫০-৳৭০), স্পেশাল চা (৳১০-৳১৫)।\n• জুস: পেঁপে জুস (৳৩০), লেবুর শরবত (৳২০), লাচ্ছি (৳৪০)।',
      },
      {
        heading: 'Monthly Student Meal Budget Guidance',
        headingBn: 'মাসিক খাদ্য খরচের আনুমানিক হিসাব',
        desc: 'A regular student dining at the campus food court on class days typically spends between ৳2,500 and ৳3,500 per month for daily lunch and healthy afternoon refreshments.',
        descBn: 'নিয়মিত ক্লাসের দিনে ফুড কোর্টে মধ্যাহ্নভোজ ও হালকা নাস্তা বাবদ একজন শিক্ষার্থীর মাসে গড়ে মাত্র ২,৫০০ থেকে ৩,৫০০ টাকা ব্যয় হয়।',
      },
    ],
  },
  {
    cardNum: 5,
    title: 'Card 5: Payment Methods and Other Facilities',
    titleBn: 'কার্ড ৫: পেমেন্ট পদ্ধতি ও অন্যান্য সুবিধাসমূহ',
    icon: '💳',
    bgImage: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1200&q=80',
    subtitle: 'Cashless transactions, hygienic wash zones, and garden relaxation',
    subtitleBn: 'ক্যাশলেস মোবাইল পেমেন্ট, বিশুদ্ধ খাবার পানি ও সবুজ উন্মুক্ত বসার স্থান',
    content: [
      {
        heading: 'Accepted Payment Methods',
        headingBn: 'গ্রহণযোগ্য পেমেন্ট মাধ্যম',
        desc: '1. Cash: Direct cash notes accepted at all cashier counters.\n2. Digital Mobile Financial Services (MFS): Instant QR code scan payments via bKash, Nagad, and Rocket are officially supported across food vendors for frictionless transactions.',
        descBn: '১. নগদ ক্যাশ: প্রতিটি ফুড কাউন্টারে নগদ টাকা গ্রহণ করা হয়।\n২. ডিজিটাল এমএফএস (MFS): দ্রুত ও ক্যাশলেস পেমেন্টের জন্য বিকাশ (bKash) ও নগদ (Nagad) কিউআর কোড স্ক্যান সুবিধা প্রতিটি দোকানে বিদ্যমান।',
      },
      {
        heading: 'Complimentary Amenities & Green Garden Access',
        headingBn: 'ফ্রি সুবিধাসমূহ ও গ্রিন গার্ডেন প্যাভিলিয়ন',
        desc: '• Pure Drinking Water: Free chilled RO-filtered water dispensers located in the central pavilion.\n• Hygiene: Multi-tap stainless steel handwash stations with antibacterial liquid soap.\n• Campus Wi-Fi: High-speed DIU fiber Wi-Fi covers the entire food court and pergola garden.\n• Green Garden: Stone walkways, manicured flowerbeds, and lakeside shaded timber benches.',
        descBn: '• বিশুদ্ধ খাবার পানি: রিভার্স অসমোসিস (RO) ফিল্টারের বিশুদ্ধ ঠান্ডা খাবার পানির ফ্রি ডিসপেনসার।\n• হাত ধোয়ার স্থান: অ্যান্টিব্যাকটেরিয়াল লিকুইড সোপসহ আধুনিক ওয়াশব্যাসিন।\n• ফ্রি ওয়াইফাই: পুরো ফুড কোর্ট ও গার্ডেনে উচ্চগতির ডিআইইউ ক্যাম্পাস ওয়াইফাই নেটওয়ার্ক।\n• গ্রিন গার্ডেন: লেকের পাড়ে গাছের ছায়ায় বসার কাঠের বেঞ্চ ও প্রাকৃতিক মনোরম পরিবেশ।',
      },
    ],
  },
];

const FOOD_COURT_QUESTIONS = [
  {
    id: 'fc_q1',
    promptEn: 'Where should students dispose of food scraps and beverage containers after eating?',
    promptBn: 'খাবার গ্রহণ শেষে উচ্ছিষ্ট খাবার ও খালি পাত্র কোথায় ফেলতে হবে?',
    options: [
      { id: 'a', textEn: 'Separate into designated wet (organic) and dry (recyclable) waste bins', textBn: 'নির্দিষ্ট ভেজা (অর্গানিক) ও শুকনো (রিসাইকেল) বিনে আলাদাভাবে ফেলতে হবে' },
      { id: 'b', textEn: 'Leave everything on the table for birds', textBn: 'টেবিলে ফেলে রেখে চলে যাওয়া' },
      { id: 'c', textEn: 'Throw into the lake', textBn: 'পাশের লেকে ফেলে দেওয়া' },
      { id: 'd', textEn: 'Hide under chairs', textBn: 'চেয়ারের নিচে লুকিয়ে রাখা' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Responsible campus waste management requires disposing of food waste into organic bins and plastic/cans into recycling bins, then returning the tray.',
    explanationBn: 'ক্যাম্পাসের পরিচ্ছন্নতার স্বার্থে উচ্ছিষ্ট খাবার ও প্লাস্টিকের পাত্র আলাদা বিনে ফেলা এবং ব্যবহৃত ট্রে ফেরত দেওয়া আবশ্যক।',
  },
  {
    id: 'fc_q2',
    promptEn: 'Which digital mobile payment methods are officially supported across DIU food stalls?',
    promptBn: 'ডিআইইউ ফুড কোর্টের দোকানগুলোতে নগদ টাকার পাশাপাশি কোন ডিজিটাল পেমেন্ট সুবিধা রয়েছে?',
    options: [
      { id: 'a', textEn: 'bKash and Nagad QR code scan payments', textBn: 'বিকাশ (bKash) ও নগদ (Nagad) কিউআর স্ক্যান পেমেন্ট' },
      { id: 'b', textEn: 'Barter trade only', textBn: 'পণ্যের বিনিময়ে পণ্য' },
      { id: 'c', textEn: 'Foreign gold coins only', textBn: 'শুধুমাত্র স্বর্ণমুদ্রা' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Every counter supports standard cashless payments via bKash and Nagad merchant QR codes alongside paper currency.',
    explanationBn: 'ডিআইইউ ফুড কোর্টের সকল দোকানে ক্যাশের পাশাপাশি বিকাশ ও নগদের মাধ্যমে ক্যাশলেস পেমেন্ট করা যায়।',
  },
  {
    id: 'fc_q3',
    promptEn: 'What is the estimated subsidized cost of a standard chicken lunch set with rice and dal at the DIU Food Court?',
    promptBn: 'ডিআইইউ ফুড কোর্টে ভাত, মুরগির মাংস ও ডালসহ একটি স্ট্যান্ডার্ড লাঞ্চ সেটের আনুমানিক মূল্য কত?',
    options: [
      { id: 'a', textEn: '৳90 to ৳110', textBn: '৳৯০ থেকে ৳১১০' },
      { id: 'b', textEn: '৳1,500', textBn: '৳১,৫০০' },
      { id: 'c', textEn: '৳5,000', textBn: '৳৫,০০০' },
      { id: 'd', textEn: 'Free for everyone', textBn: 'সম্পূর্ণ ফ্রি' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Thanks to university campus subsidies, a wholesome chicken lunch set is available for students at approximately ৳90 - ৳110.',
    explanationBn: 'শিক্ষার্থীবান্ধব ভর্তুকি থাকায় মাত্র ৯০ থেকে ১১০ টাকার মধ্যে পুষ্টিকর চিকেন লাঞ্চ প্যাকেজ পাওয়া যায়।',
  },
  {
    id: 'fc_q4',
    promptEn: 'What ethical guideline applies to food court tables during the peak lunch rush (1:00 PM – 2:30 PM)?',
    promptBn: 'দুপুর ১:০০ থেকে ২:৩০ পর্যন্ত পিক লাঞ্চ আওয়ারে ফুড কোর্টের টেবিল ব্যবহারের নিয়ম কী?',
    options: [
      { id: 'a', textEn: 'Do not reserve tables or sit idle after eating; share seating with fellow students', textBn: 'টেবিল দখল বা খাওয়ার পর অযথা বসে না থেকে অন্য সহপাঠীদের বসার সুযোগ দেওয়া' },
      { id: 'b', textEn: 'Put bags on all 6 chairs to block them', textBn: 'সব চেয়ারে ব্যাগ রেখে আটকে রাখা' },
      { id: 'c', textEn: 'Sleep on the table for 2 hours', textBn: 'টেবিলে ঘুমিয়ে থাকা' },
      { id: 'd', textEn: 'Sell chairs to newcomers', textBn: 'চেয়ার বিক্রি করা' },
    ],
    correctOptionId: 'a',
    explanationEn: 'During peak lunch hours, students should be considerate and vacate tables promptly after eating so incoming classmates can sit.',
    explanationBn: 'লাঞ্চের ব্যস্ত সময়ে খাওয়া শেষ করে দ্রুত জায়গা ছেড়ে দেওয়া বা টেবিল শেয়ার করা সুশিক্ষিত আচরণের পরিচয়।',
  },
  {
    id: 'fc_q5',
    promptEn: 'Which essential hygienic facility is provided free of charge for students inside the food pavilion?',
    promptBn: 'ফুড কোর্টের শিক্ষার্থীদের জন্য কোন স্বাস্থ্যসম্মত সুবিধাটি সম্পূর্ণ বিনামূল্যে সরবরাহ করা হয়?',
    options: [
      { id: 'a', textEn: 'Pure RO-filtered chilled drinking water dispensers and handwash basins', textBn: 'বিশুদ্ধ ফিল্টার করা খাবার পানির ডিসপেনসার ও হ্যান্ডওয়াশ ওয়াশব্যাসিন' },
      { id: 'b', textEn: 'Paid swimming pools', textBn: 'পেইড সুইমিং পুল' },
      { id: 'c', textEn: 'Gold jewelry polish', textBn: 'স্বর্ণ পলিশ' },
      { id: 'd', textEn: 'None', textBn: 'কোনোটিই নয়' },
    ],
    correctOptionId: 'a',
    explanationEn: 'The university provides stainless steel handwash stations with liquid soap and pure cold RO drinking water dispensers free of cost.',
    explanationBn: 'শিক্ষার্থীদের স্বাস্থ্য সুরক্ষায় বিনামূল্যে বিশুদ্ধ ঠান্ডা খাবার পানির ডিসপেনসার ও হাত ধোয়ার ওয়াশব্যাসিন রয়েছে।',
  },
];

export const SubLevelFoodCourt: React.FC<SubLevelFoodCourtProps> = ({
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

  const totalCards = FOOD_COURT_CARDS.length; // 5 cards
  const currentCard = FOOD_COURT_CARDS[currentCardIndex];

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

  const currentQ = FOOD_COURT_QUESTIONS[currentQIndex];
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
    if (currentQIndex < FOOD_COURT_QUESTIONS.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {!inQuiz ? (
        /* =================================================================== */
        /* 5 SEQUENTIAL FOOD COURT & GREEN GARDEN CARDS                        */
        /* =================================================================== */
        <div className="space-y-4">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-rose-400">
              <span className="text-base">🍱</span>
              <span>
                {lang === 'bn'
                  ? `ফুড কোর্ট ও গার্ডেন • কার্ড ${currentCardIndex + 1} / ${totalCards}`
                  : `Food Court & Garden Hub • Card ${currentCardIndex + 1} of ${totalCards}`}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {FOOD_COURT_CARDS.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    currentCardIndex === idx ? 'w-6 bg-rose-400 shadow-lg' : 'w-2 bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Sequential Card with Authentic Background Image & High Contrast Overlay */}
          <div className="relative rounded-game-2xl bg-[#0E1A2C] border-2 border-rose-500/40 shadow-2xl overflow-hidden animate-fadeIn">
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
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-500/25 text-rose-300 border border-rose-500/50 backdrop-blur-md">
                  Card {currentCard.cardNum} of 5
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-lg sm:text-xl font-black text-white drop-shadow-md">
                  {lang === 'bn' ? currentCard.titleBn : currentCard.title}
                </h3>
                <p className="text-xs text-rose-200 mt-0.5 font-medium drop-shadow">
                  {lang === 'bn' ? currentCard.subtitleBn : currentCard.subtitle}
                </p>
              </div>
            </div>

            {/* Card Content Details */}
            <div className="p-4 sm:p-5 space-y-3.5 bg-[#0E1A2C]/95 text-xs text-slate-200">
              {currentCard.content.map((sec, idx) => (
                <div key={idx} className="p-3.5 rounded-game-xl bg-[#142336] border border-slate-700/80 space-y-1.5">
                  <h4 className="font-extrabold text-rose-300 text-xs flex items-center gap-1.5">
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
                  href={node.sourceUrl || 'https://studentshub.daffodilvarsity.edu.bd'}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:underline truncate"
                >
                  Verified Official DIU Source: https://studentshub.daffodilvarsity.edu.bd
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
                    ? 'ফুড কোর্ট কুইজ শুরু করুন'
                    : 'Start Food Court Quiz'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* =================================================================== */
        /* FOOD COURT QUIZ: 5 QUESTIONS WITH IMMEDIATE FEEDBACK & POINTS       */
        /* =================================================================== */
        <div className="p-4 sm:p-5 rounded-game-xl bg-[#132238] border border-slate-700 space-y-4 animate-fadeIn">
          {/* Quiz Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/40">
                {lang === 'bn' ? 'ফুড কোর্ট ও শিষ্টাচার কুইজ' : 'Food Court & Hygiene Quiz'}
              </span>
              <h4 className="text-sm font-black text-slate-100 mt-1">
                {lang === 'bn'
                  ? `প্রশ্ন ${currentQIndex + 1} / ${FOOD_COURT_QUESTIONS.length}`
                  : `Question ${currentQIndex + 1} of ${FOOD_COURT_QUESTIONS.length}`}
              </h4>
            </div>
            <div className="flex items-center gap-1">
              {FOOD_COURT_QUESTIONS.map((q, idx) => (
                <div
                  key={idx}
                  className={`w-3 h-3 rounded-full ${
                    selectedOptions[q.id]
                      ? selectedOptions[q.id] === q.correctOptionId
                        ? 'bg-questLime'
                        : 'bg-red-400'
                      : currentQIndex === idx
                      ? 'bg-rose-400 animate-pulse'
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
                  : lang === 'bn' ? '✗ ভুল উত্তর — ফুড কোর্টের সঠিক তথ্য:' : '✗ Incorrect — Official Food Court Info:'}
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
                  {currentQIndex < FOOD_COURT_QUESTIONS.length - 1
                    ? lang === 'bn'
                      ? 'পরবর্তী প্রশ্ন'
                      : 'Next Question'
                    : lang === 'bn'
                    ? 'ফুড কোর্ট সম্পন্ন করুন ও পয়েন্ট নিন'
                    : 'Complete Food Court & Claim Points'}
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
