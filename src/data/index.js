/* ═══════════════════════════════════════════════════════════════════════
   GREEN HARVEST — Bilingual Data Store
   Every translatable string is { en: '...', bn: '...' }
   Fixed English strings are plain strings (not objects)
═══════════════════════════════════════════════════════════════════════ */

/* ── Navigation (FIXED in English on both languages) ─────────────────── */
export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

/* Logo is also fixed English — see Navbar.jsx */

/* ── Language Toggle labels ──────────────────────────────────────────── */
export const LANG_LABELS = { en: 'EN', bn: 'বাং' }

/* ── Shared UI ───────────────────────────────────────────────────────── */
export const UI = {
  getInvolved: { en: 'Get Involved', bn: 'Get Involved' },
  learnMore: { en: 'Learn More', bn: 'আরও জানুন' },
  exploreSolution: { en: 'Explore Our Solution', bn: 'আমাদের সমাধান দেখুন' },
  learnMoreBtn: { en: 'Learn More', bn: 'আরও জানুন' },
  backHome: { en: 'Back to Home', bn: 'হোমে ফিরে যান' },
  sendMessage: { en: 'Send Message', bn: 'বার্তা পাঠান' },
  askSomething: { en: 'Ask something…', bn: 'কিছু জিজ্ঞেস করুন…' },
  online: { en: '● Online — ready to help', bn: '● অনলাইন — সাহায্যের জন্য প্রস্তুত' },
}

/* ── Hero Section ────────────────────────────────────────────────────── */
export const HERO = {
  badge: { en: 'Science Fair 2026 — Organic Innovation', bn: 'বিজ্ঞান মেলা ২০২৬ — জৈব উদ্ভাবন' },
  titleLine1: { en: 'Green', bn: 'গ্রিন' },
  titleLine2: { en: 'Harvest', bn: 'হার্ভেস্ট' },
  subtitle: { en: 'FARM TO HOME', bn: 'খামার থেকে ঘরে' },
  heading: { en: 'From Organic Farm to Your Family Table', bn: 'জৈব খামার থেকে আপনার পরিবারের খাবার টেবিলে' },
  desc: { en: 'Safe food, healthy life, fair price for farmers. Connecting organic farms directly with families — no middlemen, no chemicals, no compromises.', bn: 'নিরাপদ খাবার, সুস্থ জীবন, কৃষকের ন্যায্য মূল্য। মধ্যস্বত্বভোগী ও রাসায়নিক ছাড়াই জৈব খামারকে সরাসরি পরিবারের সাথে যুক্ত করছে গ্রিন হার্ভেস্ট।' },
}

export const HERO_STATS = [
  { value: { en: '5,000+', bn: '৫,০০০+' }, label: { en: 'Families Served', bn: 'পরিবার উপকৃত' } },
  { value: { en: '200+', bn: '২০০+' }, label: { en: 'Partner Farms', bn: 'অংশীদার খামার' } },
  { value: { en: '100%', bn: '১০০%' }, label: { en: 'Organic Certified', bn: 'জৈব সার্টিফাইড' } },
]

export const HERO_BADGES = [
  { icon: 'Leaf', label: { en: '100% Organic', bn: '১০০% জৈব' }, color: '#2E7D32', delay: 0, pos: 'top-[8%] -left-4 md:-left-8' },
  { icon: 'Truck', label: { en: 'Same-Day Delivery', bn: 'একই দিনে ডেলিভারি' }, color: '#FF9800', delay: 0.4, pos: 'top-[50%] -right-4 md:-right-8' },
  { icon: 'ShieldCheck', label: { en: 'Quality Verified', bn: 'গুণমান যাচাইকৃত' }, color: '#5C6BC0', delay: 0.8, pos: 'bottom-[10%] left-[4%]' },
]

/* ── Problems Section ────────────────────────────────────────────────── */
export const PROBLEMS_SECTION = {
  label: { en: 'The Challenge', bn: 'সমস্যা' },
  title: { en: 'Problems We Are Solving', bn: 'আমরা যে সমস্যাগুলো সমাধান করছি' },
  sub: { en: 'The current food system is broken in four critical ways. Green Harvest directly addresses every one of them.', bn: 'বর্তমান খাদ্য ব্যবস্থায় চারটি গুরুত্বপূর্ণ সমস্যা রয়েছে। গ্রিন হার্ভেস্ট প্রতিটির সরাসরি সমাধান করছে।' },
}

export const PROBLEMS = [
  {
    icon: 'ShieldAlert', color: '#EF5350', bg: '#FFF5F5',
    title: { en: 'Unsafe Food', bn: 'অনিরাপদ খাবার' },
    desc: { en: 'Over 70% of produce in traditional markets contains harmful pesticide residues that endanger family health.', bn: 'বাজারে ৭০% এরও বেশি পণ্যে ক্ষতিকর কীটনাশকের অবশিষ্টাংশ পাওয়া যায়, যা পরিবারের স্বাস্থ্যকে বিপদে ফেলছে।' },
  },
  {
    icon: 'BadgeDollarSign', color: '#FF9100', bg: '#FFF8F0',
    title: { en: "Farmers Don't Get Fair Price", bn: 'কৃষকরা ন্যায্য মূল্য পান না' },
    desc: { en: 'Exploitative middlemen capture most of the value, leaving farmers with a fraction of what their labour deserves.', bn: 'মধ্যস্বত্বভোগীরা বেশিরভাগ মুনাফা নিয়ে নেয়, কৃষকরা তাদের পরিশ্রমের সামান্য অংশই পান।' },
  },
  {
    icon: 'TrendingUp', color: '#7C4DFF', bg: '#F5F2FF',
    title: { en: 'High Consumer Prices', bn: 'ভোক্তাদের বেশি দাম দিতে হয়' },
    desc: { en: 'Multiple intermediaries add layers of cost, making healthy food unaffordable for ordinary families.', bn: 'একাধিক মধ্যস্থতাকারী খরচ বাড়িয়ে দেয়, সাধারণ পরিবারের জন্য স্বাস্থ্যকর খাবার অসাধ্য হয়ে পড়ে।' },
  },
  {
    icon: 'SearchX', color: '#00BCD4', bg: '#F0FAFC',
    title: { en: 'Unknown Food Sources', bn: 'খাবারের উৎস অজানা' },
    desc: { en: 'Consumers have zero visibility into where their food comes from, how it was grown, or who grew it.', bn: 'ভোক্তারা জানতে পারেন না তাদের খাবার কোথা থেকে আসে, কীভাবে উৎপাদিত হয়েছে বা কে উৎপাদন করেছে।' },
  },
]

/* ── Workflow Section — TITLES FIXED IN ENGLISH ──────────────────────── */
export const WORKFLOW_SECTION = {
  label: { en: 'Our Solution', bn: 'আমাদের সমাধান' },
  title: { en: 'How Green Harvest Works', bn: 'গ্রিন হার্ভেস্ট কীভাবে কাজ করে' },
  sub: { en: 'A fully transparent, direct-to-home supply chain — six steps from soil to your table.', bn: 'মাটি থেকে খাবার টেবিল পর্যন্ত একটি সম্পূর্ণ স্বচ্ছ, সরাসরি সরবরাহ শৃঙ্খল।' },
}

export const WORKFLOW_STEPS = [
  {
    emoji: '🌾',
    title: 'Organic Farm',          /* FIXED ENGLISH */
    desc: { en: 'Certified partner farmers grow crops using only natural methods — zero synthetic pesticides or fertilisers.', bn: 'সার্টিফাইড অংশীদার কৃষকরা সম্পূর্ণ প্রাকৃতিক পদ্ধতিতে ফসল উৎপাদন করেন — কোনো সিনথেটিক কীটনাশক বা সার নেই।' },
    bg: '#E8F5E9',
  },
  {
    emoji: '🏭',
    title: 'Collection Centre',     /* FIXED ENGLISH */
    desc: { en: 'Fresh produce is collected directly from farmers within hours of harvest to preserve maximum nutritional value.', bn: 'ফসল কাটার কয়েক ঘণ্টার মধ্যেই সরাসরি কৃষকদের কাছ থেকে তাজা পণ্য সংগ্রহ করা হয়।' },
    bg: '#E3F2FD',
  },
  {
    emoji: '🔬',
    title: 'Quality Check',         /* FIXED ENGLISH */
    desc: { en: 'Every batch passes a multi-point inspection: visual grading, freshness testing, and lab residue screening.', bn: 'প্রতিটি ব্যাচ বহুস্তরীয় মান নিয়ন্ত্রণ পরীক্ষার মধ্য দিয়ে যায়: গ্রেডিং, তাজা পরীক্ষা এবং ল্যাব পরীক্ষা।' },
    bg: '#FFF8E1',
  },
  {
    emoji: '📦',
    title: 'Packaging Unit',        /* FIXED ENGLISH */
    desc: { en: 'Produce is packed in fully compostable, eco-friendly materials that lock in freshness without plastic waste.', bn: 'পণ্যগুলো সম্পূর্ণ পরিবেশবান্ধব উপকরণে প্যাক করা হয় যা প্লাস্টিক ছাড়াই তাজা ভাব বজায় রাখে।' },
    bg: '#FCE4EC',
  },
  {
    emoji: '🚛',
    title: 'Delivery Vehicle',      /* FIXED ENGLISH */
    desc: { en: 'Temperature-controlled vehicles transport orders on the same day, ensuring cold-chain integrity end-to-end.', bn: 'তাপমাত্রা নিয়ন্ত্রিত যানবাহনে একই দিনে অর্ডার ডেলিভারি দেওয়া হয়, কোল্ড চেইন অক্ষুণ্ণ রেখে।' },
    bg: '#F3E5F5',
  },
  {
    emoji: '🏠',
    title: 'Customer Home',         /* FIXED ENGLISH */
    desc: { en: 'Safe, certified organic food arrives at your family table — fresh, traceable, and priced fairly.', bn: 'নিরাপদ, সার্টিফাইড জৈব খাবার আপনার পরিবারের খাবার টেবিলে পৌঁছায় — তাজা, ট্রেসযোগ্য এবং সাশ্রয়ী মূল্যে।' },
    bg: '#E8F5E9',
  },
]

/* ── Innovations ─────────────────────────────────────────────────────── */
export const INNOVATIONS_SECTION = {
  label: { en: 'Innovation', bn: 'উদ্ভাবন' },
  title: { en: 'Our Innovations', bn: 'আমাদের উদ্ভাবনসমূহ' },
  sub: { en: 'Smart products that make organic food accessible, personalised, and AI-powered.', bn: 'স্মার্ট পণ্য যা জৈব খাবারকে সহজলভ্য, ব্যক্তিগতকৃত এবং কৃত্রিম বুদ্ধিমত্তাচালিত করে তোলে।' },
}

export const INNOVATIONS = [
  {
    icon: 'PackageOpen', color: '#2E7D32',
    title: { en: 'Weekly Subscription Box', bn: 'সাপ্তাহিক সাবস্ক্রিপশন বক্স' },
    desc: { en: 'A handpicked selection of seasonal organic produce delivered every week — customisable to your household size.', bn: 'প্রতি সপ্তাহে আপনার দরজায় মৌসুমি জৈব পণ্যের বিশেষভাবে নির্বাচিত সংকলন।' },
  },
  {
    icon: 'Heart', color: '#E91E63',
    title: { en: 'Weekly Family Box', bn: 'সাপ্তাহিক পারিবারিক বক্স' },
    desc: { en: 'A balanced weekly package covering vegetables, fruits, and herbs tailored for a family of four.', bn: 'চারজনের পরিবারের জন্য সবজি, ফল ও ভেষজ উদ্ভিদের সুষম সাপ্তাহিক প্যাকেজ।' },
  },
  {
    icon: 'Star', color: '#FBC02D',
    title: { en: 'Monthly Healthy Box', bn: 'মাসিক স্বাস্থ্যকর বক্স' },
    desc: { en: 'A premium monthly box featuring superfoods, seasonal specialties, and a personalised nutrition guide.', bn: 'সুপারফুড, মৌসুমি বিশেষ পণ্য এবং ব্যক্তিগতকৃত পুষ্টি গাইড সহ প্রিমিয়াম মাসিক বক্স।' },
  },
  {
    icon: 'Bot', color: '#5C6BC0',
    title: { en: 'AI Food Assistant', bn: 'এআই খাদ্য সহকারী' },
    desc: { en: 'Our AI chatbot answers questions on food safety, recipes, farm traceability, and sustainability 24/7.', bn: 'আমাদের এআই চ্যাটবট খাদ্য সুরক্ষা, রেসিপি, খামারের তথ্য এবং টেকসই জীবনযাপন সম্পর্কে ২৪/৭ সাহায্য করে।' },
  },
]

/* ── FAQ ─────────────────────────────────────────────────────────────── */
export const FAQ_SECTION = {
  label: { en: 'FAQ', bn: 'সাধারণ জিজ্ঞাসা' },
  title: { en: 'Frequently Asked Questions', bn: 'প্রায়শই জিজ্ঞাসিত প্রশ্নসমূহ' },
  sub: { en: 'Everything you need to know about Green Harvest, organic food, and how we work.', bn: 'গ্রিন হার্ভেস্ট, জৈব খাবার এবং আমাদের কাজ সম্পর্কে যা জানা দরকার সব এখানে।' },
}

export const FAQ_ITEMS = [
  {
    q: { en: 'What is organic food?', bn: 'জৈব খাবার কী?' },
    a: { en: 'Organic food is produced using natural farming methods free from synthetic pesticides, herbicides, and chemical fertilisers. It is safer for your health, kinder to farmers, and better for the environment.', bn: 'জৈব খাবার সিনথেটিক কীটনাশক, আগাছানাশক এবং রাসায়নিক সার ছাড়া প্রাকৃতিক চাষ পদ্ধতিতে উৎপাদিত হয়। এটি আপনার স্বাস্থ্য, কৃষক এবং পরিবেশ তিনের জন্যই নিরাপদ।' },
  },
  {
    q: { en: 'How does Green Harvest ensure quality?', bn: 'গ্রিন হার্ভেস্ট কীভাবে গুণমান নিশ্চিত করে?' },
    a: { en: 'We run a four-stage quality process: visual grading at the farm, freshness testing at our collection centre, laboratory residue screening, and a final packaging check before every delivery.', bn: 'আমরা চার-ধাপের মান নিয়ন্ত্রণ প্রক্রিয়া পরিচালনা করি: খামারে দৃশ্যমান গ্রেডিং, সংগ্রহ কেন্দ্রে তাজা পরীক্ষা, ল্যাবরেটরি পরীক্ষা এবং প্রতিটি ডেলিভারির আগে চূড়ান্ত প্যাকেজিং যাচাই।' },
  },
  {
    q: { en: 'How does the subscription box work?', bn: 'সাবস্ক্রিপশন বক্স কীভাবে কাজ করে?' },
    a: { en: 'Choose a weekly or monthly plan, set your household size and any preferences, and we deliver a curated box of certified organic produce to your door on a fixed schedule. Pause or cancel any time.', bn: 'একটি সাপ্তাহিক বা মাসিক পরিকল্পনা বেছে নিন, আপনার পরিবারের আকার ও পছন্দ সেট করুন, এবং আমরা নির্ধারিত সময়সূচিতে জৈব পণ্যের বাক্স আপনার দরজায় পৌঁছে দেব।' },
  },
  {
    q: { en: 'How does this help farmers?', bn: 'এটি কৃষকদের কীভাবে সাহায্য করে?' },
    a: { en: 'By removing middlemen, we pay partner farmers 30–50% more than traditional market prices. Farmers receive direct contracts, guaranteed demand, and on-time payments.', bn: 'মধ্যস্বত্বভোগী সরিয়ে দিয়ে আমরা অংশীদার কৃষকদের ঐতিহ্যবাহী বাজার মূল্যের চেয়ে ৩০-৫০% বেশি দিই। কৃষকরা সরাসরি চুক্তি ও সময়মতো পেমেন্ট পান।' },
  },
  {
    q: { en: 'How does the delivery process work?', bn: 'ডেলিভারি প্রক্রিয়া কীভাবে কাজ করে?' },
    a: { en: 'After quality checks and eco-packaging, orders are loaded into refrigerated vehicles and dispatched within hours. Most customers receive their box within 24 hours of packing.', bn: 'গুণমান পরীক্ষা ও ইকো-প্যাকেজিংয়ের পরে, অর্ডারগুলো কয়েক ঘণ্টার মধ্যে শীতল বাহনে পাঠানো হয়। বেশিরভাগ গ্রাহক প্যাকেজিংয়ের ২৪ ঘণ্টার মধ্যে তাদের বক্স পান।' },
  },
]

/* ── Business Model ──────────────────────────────────────────────────── */
export const BUSINESS_SECTION = {
  label: { en: 'Sustainability', bn: 'টেকসই উন্নয়ন' },
  title: { en: 'Business Model', bn: 'ব্যবসায়িক মডেল' },
  sub: { en: 'Four revenue streams that keep Green Harvest financially sustainable and mission-aligned.', bn: 'চারটি আয়ের উৎস গ্রিন হার্ভেস্টকে আর্থিকভাবে টেকসই ও লক্ষ্যমুখী রাখে।' },
}

export const BUSINESS_MODEL = [
  {
    icon: 'ShoppingCart', gradient: 'from-emerald-50 to-white', accent: '#2E7D32',
    title: { en: 'Direct Product Sales', bn: 'সরাসরি পণ্য বিক্রয়' },
    desc: { en: 'Farm-to-home organic produce sold without intermediaries at fair prices.', bn: 'মধ্যস্বত্বভোগী ছাড়াই সরাসরি খামার থেকে ঘরে জৈব পণ্য বিক্রয়।' },
  },
  {
    icon: 'RefreshCw', gradient: 'from-amber-50 to-white', accent: '#FBC02D',
    title: { en: 'Monthly Subscription', bn: 'মাসিক সাবস্ক্রিপশন' },
    desc: { en: 'Recurring subscription boxes providing predictable revenue and loyal customers.', bn: 'পুনরাবৃত্ত সাবস্ক্রিপশন বক্স যা স্থির আয় এবং বিশ্বস্ত গ্রাহক নিশ্চিত করে।' },
  },
  {
    icon: 'Building2', gradient: 'from-blue-50 to-white', accent: '#1565C0',
    title: { en: 'Corporate Supply', bn: 'কর্পোরেট সরবরাহ' },
    desc: { en: 'Bulk organic produce supplied to offices, hospitals, and institutional cafeterias.', bn: 'অফিস, হাসপাতাল এবং প্রাতিষ্ঠানিক ক্যাফেটেরিয়ায় বাল্ক জৈব পণ্য সরবরাহ।' },
  },
  {
    icon: 'UtensilsCrossed', gradient: 'from-rose-50 to-white', accent: '#C62828',
    title: { en: 'Restaurant Wholesale', bn: 'রেস্টুরেন্ট পাইকারি' },
    desc: { en: 'Premium wholesale partnerships with restaurants committed to organic menus.', bn: 'জৈব মেনুতে প্রতিশ্রুতিবদ্ধ রেস্টুরেন্টের সাথে প্রিমিয়াম পাইকারি অংশীদারিত্ব।' },
  },
]

/* ── Social Impact ───────────────────────────────────────────────────── */
export const IMPACT_SECTION = {
  label: { en: 'Impact', bn: 'প্রভাব' },
  title: { en: 'Social Impact', bn: 'সামাজিক প্রভাব' },
  sub: { en: 'Measuring what truly matters — people, planet, and prosperity for all.', bn: 'যা সত্যিই গুরুত্বপূর্ণ তা পরিমাপ করছি — মানুষ, পৃথিবী ও সবার সমৃদ্ধি।' },
}

// export const IMPACT_STATS = [
//   {
//     icon: 'Users',      color: '#2E7D32', value: 5000, suffix: '+',
//     title: { en: 'Families Reached',       bn: 'উপকৃত পরিবার'         },
//     desc:  { en: 'Safe organic food delivered', bn: 'নিরাপদ জৈব খাবার পেয়েছেন' },
//   },
//   {
//     icon: 'TrendingUp', color: '#FF9800', value: 40, suffix: '%',
//     title: { en: 'Farmer Income Growth',   bn: 'কৃষকের আয় বৃদ্ধি'     },
//     desc:  { en: 'Average income increase', bn: 'গড় আয় বৃদ্ধির হার'   },
//   },
//   {
//     icon: 'Leaf',       color: '#9C27B0', value: 90, suffix: '%',
//     title: { en: 'Chemical-Free Produce', bn: 'রাসায়নিকমুক্ত পণ্য'    },
//     desc:  { en: 'Zero synthetic pesticide batches', bn: 'শূন্য কীটনাশক ব্যাচ' },
//   },
//   {
//     icon: 'Sprout',     color: '#66BB6A', value: 200, suffix: '+',
//     title: { en: 'Partner Farms',          bn: 'অংশীদার খামার'         },
//     desc:  { en: 'Certified organic farmers', bn: 'সার্টিফাইড জৈব কৃষক' },
//   },
// ]

export const IMPACT_STATS = [
  {
    icon: 'ShieldCheck',
    color: '#2E7D32',
    title: {
      en: 'Safe Food Access',
      bn: 'নিরাপদ খাদ্য নিশ্চিত',
    },
    desc: {
      en: 'Providing safe and organic food to consumers',
      bn: 'ভোক্তাদের জন্য নিরাপদ ও জৈব খাদ্য নিশ্চিত করা',
    },
  },

  {
    icon: 'TrendingUp',
    color: '#FF9800',
    title: {
      en: 'Farmer Income Growth',
      bn: 'কৃষকদের আয় বৃদ্ধি',
    },
    desc: {
      en: 'Ensuring fair prices for farmers',
      bn: 'কৃষকদের ন্যায্যমূল্য নিশ্চিত করা যা তাদের প্রাপ্য',
    },
  },

  {
    icon: 'Leaf',
    color: '#9C27B0',
    title: {
      en: 'Reduced Chemical Usage',
      bn: 'রাসায়নিক ব্যবহার কমানো',
    },
    desc: {
      en: 'Promoting organic farming methods',
      bn: 'জৈব কৃষি পদ্ধতির প্রসার',
    },
  },

  {
    icon: 'Sprout',
    color: '#66BB6A',
    title: {
      en: 'Eco-Friendly Agriculture',
      bn: 'পরিবেশবান্ধব কৃষিতে উৎসাহ',
    },
    desc: {
      en: 'Encouraging sustainable agriculture',
      bn: 'টেকসই কৃষি ব্যবস্থায় উৎসাহ প্রদান',
    },
  },
]

/* ── Future Vision ───────────────────────────────────────────────────── */
export const FUTURE_SECTION = {
  label: { en: 'Roadmap', bn: 'ভবিষ্যৎ পরিকল্পনা' },
  title: { en: 'Future Vision', bn: 'ভবিষ্যৎ দৃষ্টিভঙ্গি' },
  sub: { en: 'Our phased plan to transform organic food access across Bangladesh and beyond.', bn: 'সারা বাংলাদেশে জৈব খাদ্য সুবিধা রূপান্তর করার আমাদের ধাপে ধাপে পরিকল্পনা।' },
}

export const FUTURE_TIMELINE = [
  {
    year: { en: '2026', bn: '২০২৬' }, color: '#2E7D32', side: 'left',
    title: { en: 'School Prototype', bn: 'স্কুল প্রোটোটাইপ' },
    desc: { en: 'Launch a working pilot with 20 partner farms and 200 subscriber families at school level.', bn: '২০টি অংশীদার খামার ও ২০০ সাবস্ক্রাইবার পরিবার নিয়ে স্কুল পর্যায়ে পাইলট প্রকল্প চালু।' },
  },
  {
    year: { en: '2027', bn: '২০২৭' }, color: '#FF9800', side: 'right',
    title: { en: 'Local Farmer Network', bn: 'স্থানীয় কৃষক নেটওয়ার্ক' },
    desc: { en: 'Build a digital network of 100+ local farmers with mobile app and route optimisation.', bn: 'মোবাইল অ্যাপ ও রুট অপটিমাইজেশন সহ ১০০+ স্থানীয় কৃষকের ডিজিটাল নেটওয়ার্ক।' },
  },
  {
    year: { en: '2028', bn: '২০২৮' }, color: '#9C27B0', side: 'left',
    title: { en: 'District Expansion', bn: 'জেলা সম্প্রসারণ' },
    desc: { en: 'Scale operations across multiple districts with dedicated collection hubs and cold-storage.', bn: 'কোল্ড-স্টোরেজ সুবিধা ও নিবেদিত সংগ্রহ হাব সহ একাধিক জেলায় কার্যক্রম বিস্তার।' },
  },
  {
    year: { en: '2030', bn: '২০৩০' }, color: '#F44336', side: 'right',
    title: { en: 'Nationwide Organic Distribution', bn: 'দেশব্যাপী জৈব বিতরণ' },
    desc: { en: 'Full-scale nationwide distribution covering all 64 districts of Bangladesh.', bn: 'বাংলাদেশের সকল ৬৪টি জেলায় পূর্ণ মাত্রায় জাতীয় জৈব বিতরণ।' },
  },
]

/* ── About Page ──────────────────────────────────────────────────────── */
export const ABOUT_HERO = {
  label: { en: 'Who We Are', bn: 'আমাদের পরিচয়' },
  title: { en: 'About Green Harvest', bn: 'গ্রিন হার্ভেস্ট সম্পর্কে' },
  desc: { en: 'A science fair project with a real-world mission: making organic food safe, accessible, and fair for every family in Bangladesh.', bn: 'একটি বিজ্ঞান মেলার প্রকল্প যার বাস্তব জীবনের মিশন রয়েছে: বাংলাদেশের প্রতিটি পরিবারের জন্য জৈব খাবারকে নিরাপদ, সহজলভ্য এবং ন্যায্য করে তোলা।' },
}

export const MISSION_VISION = [
  {
    icon: 'Heart', color: '#2E7D32', bg: '#E8F5E9',
    label: { en: 'Mission', bn: 'Mission' },
    title: { en: 'Our Mission', bn: 'আমাদের লক্ষ্য' },
    desc: { en: 'To build a transparent, technology-driven organic food supply chain that eliminates middlemen, ensures food safety, pays farmers fairly, and delivers fresh organic produce directly to family tables across Bangladesh.', bn: 'একটি স্বচ্ছ, প্রযুক্তিচালিত জৈব খাদ্য সরবরাহ শৃঙ্খল তৈরি করা যা মধ্যস্বত্বভোগীদের বাদ দেয়, খাদ্য নিরাপত্তা নিশ্চিত করে, কৃষকদের ন্যায্য মূল্য দেয় এবং সারা বাংলাদেশে পরিবারের টেবিলে তাজা জৈব পণ্য পৌঁছে দেয়।' },
  },
  {
    icon: 'Star', color: '#FBC02D', bg: '#FFF8E1',
    label: { en: 'Vision', bn: 'Vision' },
    title: { en: 'Our Vision', bn: 'আমাদের দৃষ্টিভঙ্গি' },
    desc: { en: 'A Bangladesh where every family has access to affordable, safe organic food — and every farmer is valued and fairly compensated. A nationwide network of certified organic farms connected digitally to consumers.', bn: 'এমন একটি বাংলাদেশ যেখানে প্রতিটি পরিবার সাশ্রয়ী মূল্যে নিরাপদ জৈব খাবার পাবে এবং প্রতিটি কৃষক ন্যায্য ক্ষতিপূরণ পাবেন — ডিজিটালভাবে সংযুক্ত সার্টিফাইড জৈব খামারের একটি জাতীয় নেটওয়ার্ক।' },
  },
]

export const WHY_ORGANIC = {
  label: { en: 'Why It Matters', bn: 'কেন গুরুত্বপূর্ণ' },
  title: { en: 'Why Organic Food Matters', bn: 'জৈব খাবার কেন গুরুত্বপূর্ণ' },
  desc: { en: 'In Bangladesh, over 70% of food available in traditional markets contains harmful pesticide residues. Children and the elderly are most vulnerable. Organic farming directly reverses this crisis.', bn: 'বাংলাদেশে ঐতিহ্যবাহী বাজারে পাওয়া ৭০% এরও বেশি খাবারে ক্ষতিকর কীটনাশকের অবশিষ্টাংশ থাকে। শিশু ও বৃদ্ধরা সবচেয়ে বেশি ঝুঁকিতে আছেন। জৈব চাষ এই সংকট সরাসরি মোকাবেলা করে।' },
  certified: { en: '100% Certified Organic', bn: '১০০% সার্টিফাইড জৈব' },
  verified: { en: 'All partner farms verified annually', bn: 'সকল অংশীদার খামার বার্ষিক যাচাইকৃত' },
  stats: [
    { v: { en: 'Zero', bn: 'শূন্য' }, l: { en: 'Chemicals', bn: 'রাসায়নিক' } },
    { v: { en: '24h', bn: '২৪ ঘণ্টা' }, l: { en: 'Farm Fresh', bn: 'তাজা' } },
    { v: { en: 'Direct', bn: 'সরাসরি' }, l: { en: 'Farm-to-Home', bn: 'খামার থেকে ঘর' } },
  ],
  points: [
    { en: 'Reduces toxic pesticide exposure by up to 90%', bn: 'বিষাক্ত কীটনাশকের সংস্পর্শ ৯০% পর্যন্ত কমায়' },
    { en: 'Higher nutritional density than conventionally grown produce', bn: 'প্রচলিত চাষের চেয়ে পুষ্টিমান অনেক বেশি' },
    { en: 'Protects farmers from daily chemical contact and illness', bn: 'কৃষকদের দৈনন্দিন রাসায়নিক সংস্পর্শ থেকে রক্ষা করে' },
    { en: 'Rebuilds soil microbiome for future agricultural productivity', bn: 'ভবিষ্যৎ কৃষি উৎপাদনশীলতার জন্য মাটির জীববৈচিত্র্য পুনরুদ্ধার' },
    { en: 'Reduces water table contamination and chemical runoff', bn: 'ভূগর্ভস্থ পানি দূষণ ও রাসায়নিক প্রবাহ উল্লেখযোগ্যভাবে হ্রাস করে' },
  ],
}

export const TEAM_SECTION = {
  label: { en: 'The People', bn: 'দলের পরিচয়' },
  title: { en: 'Science Fair Team', bn: 'বিজ্ঞান মেলা দল' },
  sub: { en: 'A group of passionate students committed to solving real-world food system challenges.', bn: 'বাস্তব জীবনের খাদ্য ব্যবস্থার সমস্যা সমাধানে নিবেদিত একদল উৎসাহী শিক্ষার্থী।' },
}

export const TEAM_MEMBERS = [
  {
    emoji: '👨‍🔬',
    name: { en: 'Team Leader', bn: 'দলনেতা' },
    role: { en: 'Project Director', bn: 'প্রকল্প পরিচালক' },
    desc: { en: 'Leads research, coordinates the team, and drives the overall Green Harvest concept forward.', bn: 'গবেষণা পরিচালনা, দল সমন্বয় এবং গ্রিন হার্ভেস্ট ধারণার সামগ্রিক উন্নয়নে নেতৃত্ব দেন।' },
  },
  {
    emoji: '👩‍🌾',
    name: { en: 'Co-Leader', bn: 'সহ-দলনেতা' },
    role: { en: 'Agricultural Science', bn: 'কৃষি বিজ্ঞান' },
    desc: { en: 'Specialises in organic farming methods, soil science, and farmer partnership frameworks.', bn: 'জৈব চাষ পদ্ধতি, মাটি বিজ্ঞান এবং কৃষক অংশীদারিত্ব কাঠামোয় বিশেষজ্ঞ।' },
  },
  {
    emoji: '👨‍💻',
    name: { en: 'Tech Lead', bn: 'প্রযুক্তি প্রধান' },
    role: { en: 'Website & AI Development', bn: 'Website & AI Development' },
    desc: { en: 'Building the AI Food Assistant prototype and digital platform architecture.', bn: 'এআই ফুড অ্যাসিস্ট্যান্ট প্রোটোটাইপ ও ডিজিটাল প্ল্যাটফর্ম আর্কিটেকচার তৈরি করছেন।' },
  },
  {
    emoji: '👩‍🎨',
    name: { en: 'Design Lead', bn: 'ডিজাইন প্রধান' },
    role: { en: 'UX & Brand Design', bn: 'ইউএক্স ও ব্র্যান্ড ডিজাইন' },
    desc: { en: 'Responsible for visual identity, user experience design, and science fair presentation.', bn: 'ভিজ্যুয়াল পরিচিতি, ব্যবহারকারী অভিজ্ঞতা ডিজাইন এবং বিজ্ঞান মেলা উপস্থাপনার দায়িত্বে আছেন।' },
  },
]

export const FUTURE_GOALS_SECTION = {
  label: { en: 'Looking Ahead', bn: 'ভবিষ্যতের দিকে তাকিয়ে' },
  title: { en: 'Future Goals', bn: 'ভবিষ্যৎ লক্ষ্যসমূহ' },
  sub: { en: "Green Harvest is more than a project — it's a blueprint for a sustainable food future in Bangladesh and beyond.", bn: 'গ্রিন হার্ভেস্ট শুধু একটি প্রকল্প নয় — এটি বাংলাদেশ ও তার বাইরে টেকসই খাদ্য ভবিষ্যতের একটি রোডম্যাপ।' },
}

export const FUTURE_GOALS = [
  {
    emoji: '📱',
    title: { en: 'Consumer Mobile App', bn: 'মোবাইল অ্যাপ' },
    desc: { en: 'Order tracking, farm origin maps, nutritional breakdowns, and direct farmer chat in one app.', bn: 'একটি অ্যাপেই অর্ডার ট্র্যাকিং, খামারের উৎস মানচিত্র, পুষ্টির বিশ্লেষণ এবং সরাসরি কৃষক চ্যাট।' },
  },
  {
    emoji: '🤖',
    title: { en: 'AI Crop Intelligence', bn: 'এআই ফসল বুদ্ধিমত্তা' },
    desc: { en: 'Smart demand forecasting, personalised nutrition, and climate-adaptive planting recommendations.', bn: 'স্মার্ট চাহিদা পূর্বাভাস, ব্যক্তিগতকৃত পুষ্টি পরামর্শ এবং জলবায়ু-অভিযোজিত রোপণ সুপারিশ।' },
  },
  {
    emoji: '🌏',
    title: { en: 'Regional Expansion', bn: 'আঞ্চলিক সম্প্রসারণ' },
    desc: { en: 'Replicating the model across South Asia, starting with India, Nepal, and Sri Lanka.', bn: 'ভারত, নেপাল ও শ্রীলঙ্কা থেকে শুরু করে দক্ষিণ এশিয়া জুড়ে মডেলটি প্রতিলিপি করা।' },
  },
]

/* ── Contact Page ────────────────────────────────────────────────────── */
export const CONTACT_HERO = {
  label: { en: 'Connect With Us', bn: 'সংযোগ করুন' },
  title: { en: 'Get In Touch', bn: 'যোগাযোগ করুন' },
  desc: { en: "Have questions about our project? Reach out — we'd love to connect with judges, mentors, teachers, and collaborators.", bn: 'আমাদের প্রকল্প সম্পর্কে প্রশ্ন আছে? আমাদের সাথে যোগাযোগ করুন — আমরা বিচারক, পরামর্শদাতা, শিক্ষক এবং সহযোগীদের সাথে সংযুক্ত হতে আগ্রহী।' },
}

export const CONTACT_FORM = {
  title: { en: 'Send a Message', bn: 'বার্তা পাঠান' },
  sub: { en: "We'll respond as soon as possible.", bn: 'আমরা যত তাড়াতাড়ি সম্ভব উত্তর দেব।' },
  success: { en: 'Message sent successfully! We\'ll be in touch soon.', bn: 'বার্তা সফলভাবে পাঠানো হয়েছে! আমরা শীঘ্রই যোগাযোগ করব।' },
  nameLabel: { en: 'Your Name', bn: 'আপনার নাম' },
  namePH: { en: 'Enter your full name', bn: 'আপনার পূর্ণ নাম লিখুন' },
  emailLabel: { en: 'Email Address', bn: 'ইমেইল ঠিকানা' },
  emailPH: { en: 'you@example.com', bn: 'you@example.com' },
  msgLabel: { en: 'Message', bn: 'বার্তা' },
  msgPH: { en: 'Tell us about your interest in Green Harvest…', bn: 'গ্রিন হার্ভেস্টে আপনার আগ্রহ সম্পর্কে বলুন…' },
}

export const CONTACT_INFO = [
  { icon: 'Phone', color: '#2E7D32', label: { en: 'Phone', bn: 'ফোন' }, value: '+8801878-588169' },
  { icon: 'Mail', color: '#E91E63', label: { en: 'Email', bn: 'ইমেইল' }, value: 'bahs104057@gmail.com' },
  { icon: 'MapPin', color: '#FF9800', label: { en: 'Location', bn: 'অবস্থান' }, value: { en: 'Bangladesh', bn: 'বাংলাদেশ' } },
  // { icon: 'Clock', color: '#5C6BC0', label: { en: 'Working Hours',bn: 'কার্যসময়'    }, value: { en: 'Mon–Fri, 9 AM – 5 PM', bn: 'সোম–শুক্র, সকাল ৯ – বিকাল ৫' } },
]

export const CONTACT_TEAM_CARD = {
  title: { en: 'Science Fair Team 2026', bn: 'বিজ্ঞান মেলা দল ২০২৬' },
  cat: { en: 'Category: Agricultural Innovation & Sustainability', bn: 'বিভাগ: কৃষি উদ্ভাবন ও টেকসই উন্নয়ন' },
  school: { en: 'School: Banskhali Adarsha High School', bn: 'স্কুল: বাঁশখালী আদর্শ উচ্চ বিদ্যালয়' },
  advisor: { en: 'Advisor: Shakhawat Hossain Sagar', bn: 'উপদেষ্টা: সাখাওয়াত হোছাইন সাগর' },
}

/* ── Footer ──────────────────────────────────────────────────────────── */
export const FOOTER = {
  tagline: { en: 'From Organic Farm to Your Family Table. Safe food, healthy life, fair price for farmers.', bn: 'জৈব খামার থেকে আপনার পরিবারের খাবার টেবিলে। নিরাপদ খাবার, সুস্থ জীবন, কৃষকের ন্যায্য মূল্য।' },
  quickLinks: { en: 'Quick Links', bn: 'Quick Links' },
  contact: { en: 'Contact', bn: 'যোগাযোগ' },
  team: { en: 'Science Fair Team', bn: 'বিজ্ঞান মেলা দল' },
  teamBody: { en: 'Science Fair 2026\nAgricultural Innovation\nSustainability Category\nBanskhali Adarsha High School', bn: 'বিজ্ঞান মেলা ২০২৬\nকৃষি উদ্ভাবন বিভাগ\nটেকসই কৃষি ক্যাটাগরি\nবাঁশখালী আদর্শ উচ্চ বিদ্যালয়' },
  badge: { en: '🏆 Science Fair Project 2026', bn: '🏆 বিজ্ঞান মেলা প্রকল্প ২০২৬' },
  copy: { en: '© 2026 Green Harvest — Farm to Home. All rights reserved.', bn: '© ২০২৬ গ্রিন হার্ভেস্ট — খামার থেকে ঘরে। সর্বস্বত্ব সংরক্ষিত।' },
  love: { en: '🌱 Made with passion for a greener, fairer world', bn: '🌱 একটি সবুজ ও ন্যায়সংগত পৃথিবীর জন্য ভালোবাসায় তৈরি' },
}

/* ── Chatbot ─────────────────────────────────────────────────────────── */
export const CHATBOT = {
  name: { en: 'Green Harvest AI', bn: 'গ্রিন হার্ভেস্ট এআই' },
  online: { en: '● Online — ready to help', bn: '● অনলাইন — সাহায্যের জন্য প্রস্তুত' },
  welcome: {
    en: "Hello! I'm Green Harvest AI 🌱\nAsk me anything about organic food, farming, sustainability, subscription boxes, or our project.",
    bn: 'আস-সালামু আলাইকুম! আমি গ্রিন হার্ভেস্ট এআই 🌱\nজৈব খাবার, চাষ, টেকসই জীবনযাপন, সাবস্ক্রিপশন বক্স বা আমাদের প্রকল্প সম্পর্কে যেকোনো প্রশ্ন করুন।',
  },
  chips: [
    { en: 'What is organic food?', bn: 'জৈব খাবার কী?' },
    { en: 'How is quality checked?', bn: 'গুণমান কীভাবে যাচাই হয়?' },
    { en: 'Tell me about subscriptions', bn: 'সাবস্ক্রিপশন সম্পর্কে বলুন' },
    { en: 'How do farmers benefit?', bn: 'কৃষকরা কীভাবে উপকৃত হন?' },
  ],
  responses: {
    organic: { en: '🌿 Organic food is grown without synthetic pesticides or fertilisers. It\'s safer for your health, better for farmers, and gentler on the planet!', bn: '🌿 জৈব খাবার সিনথেটিক কীটনাশক বা সার ছাড়াই উৎপাদিত হয়। এটি আপনার স্বাস্থ্য, কৃষক এবং পৃথিবীর জন্য অনেক ভালো!' },
    quality: { en: '✅ Green Harvest runs a four-stage quality process: visual grading, freshness testing, lab residue screening, and a final packaging check — every single batch.', bn: '✅ গ্রিন হার্ভেস্ট চার-ধাপের মান প্রক্রিয়া পরিচালনা করে: দৃশ্যমান গ্রেডিং, তাজা পরীক্ষা, ল্যাব অবশিষ্টাংশ স্ক্রিনিং এবং চূড়ান্ত প্যাকেজিং যাচাই।' },
    subscription: { en: '📦 Our subscription boxes (weekly and monthly) are delivered on a fixed schedule. You choose your household size and preferences — we handle the rest!', bn: '📦 আমাদের সাবস্ক্রিপশন বক্স (সাপ্তাহিক ও মাসিক) নির্ধারিত সময়সূচিতে ডেলিভারি হয়। আপনি পরিবারের আকার ও খাদ্যাভ্যাস বেছে নিন, বাকিটা আমরা করব!' },
    farmer: { en: '👩‍🌾 We cut out all middlemen and pay farmers directly — 30–50% more than traditional market prices. Guaranteed contracts give them real financial security.', bn: '👩‍🌾 আমরা সব মধ্যস্বত্বভোগী সরিয়ে কৃষকদের সরাসরি পেমেন্ট করি — ঐতিহ্যবাহী বাজার মূল্যের চেয়ে ৩০-৫০% বেশি। নিশ্চিত চুক্তি তাদের সত্যিকারের আর্থিক নিরাপত্তা দেয়।' },
    delivery: { en: '🚛 Orders are packed in eco-friendly materials and dispatched in refrigerated vehicles the same day. Most families receive their box within 24 hours!', bn: '🚛 অর্ডারগুলো ইকো-ফ্রেন্ডলি উপকরণে প্যাক করে একই দিনে শীতল বাহনে পাঠানো হয়। বেশিরভাগ পরিবার ২৪ ঘণ্টার মধ্যে বক্স পান!' },
    price: { en: '💰 No middlemen means farmers earn more AND consumers pay less than supermarket prices. Fair pricing is at the core of everything we do.', bn: '💰 মধ্যস্বত্বভোগী না থাকায় কৃষকরা বেশি পান এবং ভোক্তারা সুপারশপের চেয়ে কম দামে কেনেন। ন্যায্য মূল্য আমাদের মূল লক্ষ্য।' },
    hello: { en: "👋 Hello! I'm Green Harvest AI 🌱 Ask me about organic food, farming, subscriptions, delivery, or anything about our project!", bn: '👋 আস-সালামু আলাইকুম! আমি গ্রিন হার্ভেস্ট এআই 🌱 জৈব খাবার, চাষ, সাবস্ক্রিপশন, ডেলিভারি বা আমাদের প্রকল্প সম্পর্কে যেকোনো প্রশ্ন করুন!' },
    default: { en: '🌱 Great question! Green Harvest connects certified organic farmers directly with families — cutting out middlemen for safer food, fairer pay, and better prices. What would you like to know more about?', bn: '🌱 দারুণ প্রশ্ন! গ্রিন হার্ভেস্ট সার্টিফাইড জৈব কৃষকদের সরাসরি পরিবারের সাথে সংযুক্ত করে। আর কিছু জানতে চান?' },
  },
}

/* ── 404 Page ────────────────────────────────────────────────────────── */
export const NOT_FOUND = {
  title: { en: '404', bn: '৪০৪' },
  h2: { en: 'Page Not Found', bn: 'পৃষ্ঠা পাওয়া যায়নি' },
  desc: { en: "Looks like this page wandered off the farm. Let's get you back to the harvest.", bn: 'মনে হচ্ছে এই পৃষ্ঠাটি খামার থেকে হারিয়ে গেছে। চলুন ঘরে ফিরে যাই।' },
}
