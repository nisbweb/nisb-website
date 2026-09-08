'use client';

import React, { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';

export interface AwardItem {
  id: string;
  year: string;
  category: string;
  title: string;
  issuer: string;
  description: string;
  highlight?: boolean;
  type: 'global' | 'branch' | 'chapter' | 'individual';
  accent: string;
  metal: 'gold' | 'platinum' | 'emerald' | 'sapphire' | 'bronze';
  honourees?: string[];
}

export const AWARDS_DATA: AwardItem[] = [
  // ─────────────────────────────────────────────
  // GLOBAL & MAJOR DISTINCTIONS
  // ─────────────────────────────────────────────
  {
    id: 'merwin',
    year: '2018–2026',
    category: 'GLOBAL PREMIER SCHOLARSHIP',
    title: 'Richard E. Merwin Global Scholarship (REM)',
    issuer: 'IEEE Computer Society (Global HQ)',
    description:
      'The highest worldwide student honor bestowed by IEEE Computer Society. Recognizes peerless academic standing, branch stewardship, and technical contribution across international boundaries.',
    honourees: [
      'Sriharsha M — CS Chairperson (2018–19)',
      'Varun Bheemiah — CS Chairperson (2019–20)',
      'Pranav B — CS Chairperson (2020–21)',
      'Shreesh Kulkarni — CS Chairperson (2021–22)',
      'Prerika P — CS Secretary (2025–26)',
    ],
    highlight: true,
    type: 'global',
    accent: '#f59e0b',
    metal: 'gold',
  },
  {
    id: 'bangalore-scholarship',
    year: '2021–22',
    category: 'STUDENT SCHOLARSHIP',
    title: 'IEEE Bangalore Section Student Scholarship',
    issuer: 'IEEE Bangalore Section',
    description:
      'Conferred upon Madhusudan Joshi in recognition of academic brilliance, visionary student branch leadership, and high-impact volunteer contribution across the region.',
    honourees: ['Madhusudan Joshi — Chairperson (2021–22)'],
    highlight: true,
    type: 'individual',
    accent: '#38bdf8',
    metal: 'sapphire',
  },
  {
    id: 'top25',
    year: '2025',
    category: 'SECTION DISTINCTION',
    title: 'Top 25 Student Branch Recognition',
    issuer: 'IEEE Bangalore Section',
    description:
      'NISB was awarded the Certificate of Achievement celebrating its rank among the Top 25 Student Branches across the entire Bangalore Section for stellar campus vitality.',
    highlight: true,
    type: 'global',
    accent: '#38bdf8',
    metal: 'platinum',
  },
  {
    id: 'mem-top3',
    year: '2018',
    category: 'MEMBERSHIP EXCELLENCE',
    title: 'Top 3 in Student Membership Count',
    issuer: 'IEEE Bangalore Section',
    description:
      'Distinguished with a Top 3 regional ranking with a record active membership strength of 316 dedicated student engineers.',
    highlight: true,
    type: 'global',
    accent: '#c084fc',
    metal: 'platinum',
  },

  // ─────────────────────────────────────────────
  // STUDENT BRANCH EXCELLENCE
  // ─────────────────────────────────────────────
  {
    id: 'mysuru-sb-2025',
    year: '2025',
    category: 'BRANCH EXCELLENCE',
    title: 'Outstanding Large Student Branch Award',
    issuer: 'IEEE Mysuru Subsection AGM',
    description:
      'Honoured at the 2025 AGM for continuous regional mentorship, pioneering technical bootcamps, and exemplary volunteer mobilization across Mysuru.',
    highlight: true,
    type: 'branch',
    accent: '#eab308',
    metal: 'gold',
  },
  {
    id: 'large-sb-2023-24',
    year: '2023–24',
    category: 'BRANCH EXCELLENCE',
    title: 'Outstanding Large Student Branch Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'Felicitated with the Outstanding Large Student Branch trophy at the annual section awards banquet in recognition of record-setting activity and community impact.',
    highlight: true,
    type: 'branch',
    accent: '#60a5fa',
    metal: 'sapphire',
  },
  {
    id: 'large-sb-2018-19',
    year: '2018–19',
    category: 'BRANCH EXCELLENCE',
    title: 'Best Large Outstanding Student Branch',
    issuer: 'IEEE Bangalore Section',
    description:
      'Recognized for exceptional branch vitality, multi-society collaborative symposia, and transformative student leadership empowerment.',
    highlight: true,
    type: 'branch',
    accent: '#f87171',
    metal: 'bronze',
  },
  {
    id: 'large-sb-2015',
    year: '2015',
    category: 'BRANCH EXCELLENCE',
    title: 'Best Large Student Branch Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'Awarded to NISB for expansive research projects, humanitarian technology outreach, and premier inter-collegiate engineering fests.',
    highlight: true,
    type: 'branch',
    accent: '#ec4899',
    metal: 'bronze',
  },
  {
    id: 'out-sb-2013',
    year: '2013',
    category: 'BRANCH EXCELLENCE',
    title: 'Outstanding Student Branch Award',
    issuer: 'IEEE',
    description:
      'Honoured for sustained technical excellence, high-caliber symposium organization, and nurturing future engineering leaders.',
    highlight: true,
    type: 'branch',
    accent: '#2dd4bf',
    metal: 'platinum',
  },
  {
    id: 'best-sb-2011',
    year: '2011',
    category: 'BRANCH EXCELLENCE',
    title: 'Best Student Branch Award',
    issuer: 'IEEE',
    description:
      'Recognized for stellar operational vitality, high-impact student engagement, and pioneering technical workshops that set benchmark standards.',
    highlight: true,
    type: 'branch',
    accent: '#34d399',
    metal: 'platinum',
  },

  // ─────────────────────────────────────────────
  // DIGITAL & CHAPTER EXCELLENCE
  // ─────────────────────────────────────────────
  {
    id: 'digital-2024',
    year: '2024',
    category: 'DIGITAL INNOVATION',
    title: 'Outstanding Digital Presence Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'Awarded for our state-of-the-art web portals, technical publications, Substack blogs, and the Tech & Tales podcast ecosystem.',
    highlight: true,
    type: 'chapter',
    accent: '#38bdf8',
    metal: 'sapphire',
  },
  {
    id: 'cs-out-2025',
    year: '2025',
    category: 'CHAPTER EXCELLENCE',
    title: 'Outstanding Student Branch Chapter — CS',
    issuer: 'IEEE CS Bangalore Chapter',
    description:
      'Honoured for pioneering MLOps bootcamps, open-source development leagues, and national-level competitive algorithmic hackathons.',
    highlight: true,
    type: 'chapter',
    accent: '#06b6d4',
    metal: 'sapphire',
  },
  {
    id: 'cass-best-2024',
    year: '2024',
    category: 'CHAPTER EXCELLENCE',
    title: 'Best Student Branch Chapter — CASS',
    issuer: 'IEEE CASS Bangalore Chapter',
    description:
      'CASS NISB won Best Chapter distinction for premier circuit design bootcamps, hands-on VLSI workshops, and hardware innovation labs.',
    highlight: true,
    type: 'chapter',
    accent: '#fbbf24',
    metal: 'gold',
  },
  {
    id: 'grss-best-2024',
    year: '2024',
    category: 'CHAPTER EXCELLENCE',
    title: 'Best Student Branch Chapter — GRSS',
    issuer: 'IEEE GRSS Bangalore Chapter',
    description:
      'Awarded Best Chapter distinction for pioneering satellite remote sensing datathons, space-science seminars, and ISRO technical visits.',
    highlight: true,
    type: 'chapter',
    accent: '#c084fc',
    metal: 'emerald',
  },
  {
    id: 'grss-large-2024',
    year: '2024',
    category: 'CHAPTER EXCELLENCE',
    title: 'Largest Student Branch Chapter — GRSS',
    issuer: 'IEEE GRSS Bangalore Chapter',
    description:
      'Recognized for cultivating the largest active student chapter focused on earth observation, satellite telemetry, and climate analytics.',
    type: 'chapter',
    accent: '#4ade80',
    metal: 'emerald',
  },

  // ─────────────────────────────────────────────
  // INDIVIDUAL & LEADERSHIP RECOGNITION
  // ─────────────────────────────────────────────
  {
    id: 'lead-faculty-2025',
    year: '2025',
    category: 'FACULTY EXCELLENCE',
    title: 'Best Faculty Advisor Award',
    issuer: 'IEEE CAS Bangalore Chapter',
    description:
      'Dr. Shashidhara H R was honoured for extraordinary academic guidance, research mentorship, and continuous student branch empowerment.',
    highlight: true,
    type: 'individual',
    accent: '#facc15',
    metal: 'gold',
  },
  {
    id: 'lead-mahima-2025',
    year: '2025',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Outstanding Student Volunteer Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'Mahima Shripad Hegde was recognized for exemplary student leadership and dedicated service to the IEEE engineering community.',
    highlight: true,
    type: 'individual',
    accent: '#f472b6',
    metal: 'bronze',
  },
  {
    id: 'lead-deepashree-2024',
    year: '2024',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Best Student Volunteer Award',
    issuer: 'IEEE Bangalore CASS Chapter',
    description:
      'Deepashree was felicitated for outstanding dedication, technical leadership, and hardware project coordination.',
    type: 'individual',
    accent: '#fbbf24',
    metal: 'gold',
  },
  {
    id: 'lead-namratha-2024',
    year: '2024',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Outstanding Student Volunteer Award',
    issuer: 'IEEE WIE Bangalore Section',
    description:
      'Namratha Gopinath was honoured for impactful leadership as WIE Chairperson and driving technical literacy in rural schools.',
    type: 'individual',
    accent: '#fb7185',
    metal: 'bronze',
  },
  {
    id: 'lead-susha-2025',
    year: '2025',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Outstanding Student Volunteer Award',
    issuer: 'IEEE Mysuru Subsection',
    description:
      'Susha Hegde was recognized for valuable contributions and high-energy volunteer coordination across regional events.',
    type: 'individual',
    accent: '#38bdf8',
    metal: 'sapphire',
  },
  {
    id: 'lead-shraddha-2025',
    year: '2025',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Best Student Volunteer Award',
    issuer: 'IEEE CEDA Bangalore Chapter',
    description:
      'Shraddha Satish Amalkar was honoured for leadership and driving electronic design automation initiatives.',
    type: 'individual',
    accent: '#60a5fa',
    metal: 'sapphire',
  },
];

const YEAR_FILTERS = [
  { id: 'ALL', label: 'All Honours' },
  { id: 'Scholarships', label: '⭐ Scholarships' },
  { id: '2025', label: '2025' },
  { id: '2024', label: '2024' },
  { id: '2023–24', label: '2023–24' },
  { id: '2018–22', label: '2018–22' },
  { id: 'Legacy', label: 'Legacy (2011–15)' },
];

const metalGradients = {
  gold: 'from-amber-400/20 via-yellow-500/5 to-transparent border-amber-400/35 hover:border-amber-300/70',
  platinum: 'from-slate-200/15 via-white/5 to-transparent border-white/20 hover:border-white/50',
  sapphire: 'from-sky-500/20 via-blue-500/5 to-transparent border-sky-400/35 hover:border-sky-300/70',
  emerald: 'from-emerald-500/20 via-teal-500/5 to-transparent border-emerald-400/35 hover:border-emerald-300/70',
  bronze: 'from-rose-500/15 via-orange-500/5 to-transparent border-rose-400/30 hover:border-rose-300/60',
};

const metalTagColors = {
  gold: 'text-amber-300 bg-amber-400/15 border-amber-400/40',
  platinum: 'text-slate-200 bg-white/10 border-white/25',
  sapphire: 'text-sky-300 bg-sky-400/15 border-sky-400/40',
  emerald: 'text-emerald-300 bg-emerald-400/15 border-emerald-400/40',
  bronze: 'text-rose-300 bg-rose-400/15 border-rose-400/40',
};

// ─────────────────────────────────────────────────────────────
// FEATURED HERO BENTO CARD: RICHARD E. MERWIN GLOBAL SCHOLARSHIP
// ─────────────────────────────────────────────────────────────
function FeaturedMerwinCard({ award }: { award: AwardItem }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['5deg', '-5deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-5deg', '5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className="col-span-1 md:col-span-2 lg:col-span-3 rounded-[32px] bg-gradient-to-br from-[#121624] via-[#0a0d17] to-[#04060c] border border-amber-400/40 p-7 sm:p-9 md:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.9)] relative overflow-hidden group transition-all duration-300"
    >
      {/* Ambient background light pool */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Citation & Accolade Info */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-[10px] font-mono text-amber-300 font-bold uppercase tracking-widest flex items-center gap-1.5">
              <span>👑</span>
              <span>Global Premier Distinction</span>
            </span>
            <span className="text-xs font-mono text-white/50">{award.year}</span>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black font-display uppercase tracking-tight text-white leading-tight">
              {award.title}
            </h3>
            <p className="text-xs font-mono text-amber-300/80 mt-1 font-semibold">
              {award.issuer}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed">
            {award.description}
          </p>

          <div className="pt-3 flex items-center gap-3">
            <span className="text-[11px] font-mono font-bold text-amber-300 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-amber-400/20">
              5 International Laureates
            </span>
            <span className="text-xs font-mono text-white/40">NISB Chapter Record</span>
          </div>
        </div>

        {/* Right Column: 5 Laureates Displayed in Full Dignity */}
        <div className="lg:col-span-7 space-y-3">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 font-bold block">
            NISB Laureates Roster
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {award.honourees?.map((laureate, idx) => {
              const [name, tenure] = laureate.split(' — ');
              return (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-amber-400/40 transition-all group/chip"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-amber-400 text-xs">★</span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/10 text-white/70">
                      {idx === 4 ? 'Current Laureate' : `Laureate #${idx + 1}`}
                    </span>
                  </div>

                  <h5 className="text-sm font-bold text-white mt-1.5 font-display group-hover/chip:text-amber-200 transition-colors">
                    {name}
                  </h5>

                  <p className="text-[10px] font-mono text-white/50 mt-0.5">
                    {tenure}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// REGULAR TACTILE VAULT CARD WITH REAL-TIME 3D PARALLAX
// ─────────────────────────────────────────────────────────────
function RegularAwardCard({ award, index }: { award: AwardItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 220, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 220, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7deg', '7deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      className={`group relative rounded-[26px] bg-gradient-to-br from-[#0c0f18] to-[#06080e] border ${metalGradients[award.metal]} p-6 md:p-7 flex flex-col justify-between overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.7)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.9)] transition-all duration-300`}
    >
      {/* Architectural Index Watermark */}
      <span className="absolute -top-3 -right-1 text-[70px] font-display font-black text-white/[0.03] select-none pointer-events-none group-hover:text-white/[0.06] transition-colors leading-none">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="space-y-4 relative z-10">
        {/* Card Header: Year Pill & Category */}
        <div className="flex items-center justify-between gap-3">
          <span className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase border backdrop-blur-md ${metalTagColors[award.metal]}`}>
            {award.year}
          </span>

          <span className="text-[9px] font-mono tracking-[0.2em] text-white/40 uppercase font-semibold truncate">
            {award.category}
          </span>
        </div>

        {/* Title & Issuer */}
        <div>
          <h4 className="text-lg sm:text-xl font-black font-display uppercase tracking-tight text-white group-hover:text-white transition-colors leading-snug">
            {award.title}
          </h4>
          <p className="text-xs font-mono text-white/50 mt-1 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            <span>{award.issuer}</span>
          </p>
        </div>

        {/* Narrative Description */}
        <p className="text-xs text-white/70 font-sans leading-relaxed">
          {award.description}
        </p>

        {/* Honourees / Individual Citations */}
        {award.honourees && award.honourees.length > 0 && (
          <div className="pt-3 border-t border-white/10">
            <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-amber-300/80 font-bold block mb-1">
              Recipient Citation:
            </span>
            <div className="text-[11px] font-mono text-white/90 bg-white/[0.04] border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-2">
              <span className="text-amber-400">★</span>
              <span>{award.honourees.join(', ')}</span>
            </div>
          </div>
        )}
      </div>

      {/* Card Footer: Formal Seal */}
      <div className="pt-4 mt-6 border-t border-white/[0.08] flex items-center justify-between text-[10px] font-mono text-white/40 relative z-10">
        <span className="uppercase tracking-widest font-medium">NISB • IEEE Distinction</span>
        <span className="group-hover:translate-x-1 transition-transform text-white/70">✦</span>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN UNIFIED AWARDS SECTION (ONE SINGLE COHESIVE SECTION)
// ─────────────────────────────────────────────────────────────
export default function AwardsSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL');

  const filteredAwards = useMemo(() => {
    return AWARDS_DATA.filter((award) => {
      if (selectedFilter === 'ALL') return true;
      if (selectedFilter === 'Scholarships') {
        return (
          award.category.includes('SCHOLARSHIP') ||
          award.id === 'merwin' ||
          award.id === 'bangalore-scholarship'
        );
      }
      if (selectedFilter === '2025') return award.year.includes('2025');
      if (selectedFilter === '2024') return award.year.includes('2024');
      if (selectedFilter === '2023–24') {
        return award.year.includes('2023') || award.year.includes('2024');
      }
      if (selectedFilter === '2018–22') {
        return (
          award.year.includes('2018') ||
          award.year.includes('2019') ||
          award.year.includes('2020') ||
          award.year.includes('2021') ||
          award.year.includes('2022')
        );
      }
      if (selectedFilter === 'Legacy') {
        return (
          award.year.includes('2011') ||
          award.year.includes('2013') ||
          award.year.includes('2015')
        );
      }
      return true;
    });
  }, [selectedFilter]);

  return (
    <section
      id="awards"
      className="premium-section py-20 md:py-28 bg-[#05070c] text-[#f4f4f7] relative overflow-hidden border-b border-white/[0.08]"
    >
      {/* Restrained Subtle Atmosphere */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[350px] bg-amber-500/[0.04] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[350px] bg-sky-500/[0.03] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[88rem] mx-auto px-4 md:px-10 relative z-10 space-y-10">
        {/* ── UNIFIED EDITORIAL HEADER ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-[11px] font-mono font-bold tracking-[0.25em] uppercase text-amber-300">
                Hall of Distinction • 1999–2026
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase font-display tracking-tight text-white leading-none">
              Awards &amp; Honours
            </h2>
            <p className="text-xs sm:text-sm text-white/60 font-sans leading-relaxed max-w-2xl">
              Celebrating over a quarter-century of recognized engineering excellence, leadership distinctions, and international student branch achievements.
            </p>
          </div>

          {/* Quick Stat Counter */}
          <div className="flex items-center gap-3 self-start lg:self-end">
            <div className="px-4 py-2.5 rounded-2xl bg-white/[0.03] border border-white/10 font-mono text-xs text-white/70">
              <span className="text-amber-300 font-bold text-sm mr-1">5</span> Merwin Scholars
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-white/[0.03] border border-white/10 font-mono text-xs text-white/70">
              <span className="text-white font-bold text-sm mr-1">21+</span> Accolades
            </div>
          </div>
        </div>

        {/* ── UNIFIED FILTER CONTROLS ── */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 mr-1 font-bold">
              Filter:
            </span>
            {YEAR_FILTERS.map((f) => {
              const isActive = selectedFilter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setSelectedFilter(f.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 border ${
                    isActive
                      ? 'bg-white text-black font-extrabold border-white shadow-md scale-105'
                      : 'bg-white/[0.03] text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <span className="text-[11px] font-mono text-white/40">
            Showing {filteredAwards.length} of {AWARDS_DATA.length} distinctions
          </span>
        </div>

        {/* ── ONE SINGLE COHESIVE GRID (NO DUPLICATION, NO SEPARATE TOP SECTION) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredAwards.map((award, idx) => {
              // Merwin Scholarship is rendered as the premier Featured Bento Card inside the unified grid
              if (award.id === 'merwin') {
                return <FeaturedMerwinCard key={award.id} award={award} />;
              }

              // All other awards rendered as standard 3D tactile vault cards
              return <RegularAwardCard key={award.id} award={award} index={idx} />;
            })}
          </AnimatePresence>
        </div>

        {/* ── BASE MARQUEE TICKER ── */}
        <div className="relative overflow-hidden py-4 border-y border-white/[0.08] bg-white/[0.01] rounded-2xl">
          <div className="flex items-center gap-8 whitespace-nowrap animate-[marquee_28s_linear_infinite]">
            {[
              'RICHARD E. MERWIN GLOBAL SCHOLARSHIP RECIPIENTS',
              '•',
              'OUTSTANDING LARGE STUDENT BRANCH BANGALORE SECTION',
              '•',
              'BEST STUDENT BRANCH CHAPTER CASS 2024',
              '•',
              'BEST STUDENT BRANCH CHAPTER GRSS 2024',
              '•',
              'OUTSTANDING STUDENT BRANCH CHAPTER CS 2025',
              '•',
              'TOP 25 STUDENT BRANCH BANGALORE SECTION',
              '•',
              '25+ YEARS OF CONTINUOUS RECOGNIZED ENGINEERING DISTINCTION',
              '•',
            ].map((text, idx) => (
              <span
                key={idx}
                className="text-[11px] font-mono font-medium tracking-[0.2em] text-white/40 uppercase"
              >
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
