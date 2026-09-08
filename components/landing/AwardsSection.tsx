'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring, useVelocity } from 'framer-motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export interface AwardItem {
  id: string;
  year: string;
  specNo: string;
  category: string;
  title: string;
  issuer: string;
  description: string;
  type: 'global' | 'branch' | 'chapter' | 'individual';
  metal: 'gold' | 'platinum' | 'sapphire' | 'emerald' | 'bronze';
  honourees?: string[];
}

export const AWARDS_DATA: AwardItem[] = [
  // 1. PREMIER GLOBAL DISTINCTION
  {
    id: 'merwin',
    year: '2018–2026',
    specNo: 'SPEC-01 / GLOBAL',
    category: 'HIGHEST GLOBAL SCHOLARSHIP',
    title: 'Richard E. Merwin Global Scholarship',
    issuer: 'IEEE Computer Society (Global HQ, Washington DC)',
    description:
      'The highest worldwide student distinction awarded by the IEEE Computer Society. Recognizes peerless academic standing, branch stewardship, and technical contribution across international boundaries.',
    honourees: [
      'Sriharsha M — CS Chairperson (2018–19)',
      'Varun Bheemiah — CS Chairperson (2019–20)',
      'Pranav B — CS Chairperson (2020–21)',
      'Shreesh Kulkarni — CS Chairperson (2021–22)',
      'Prerika P — CS Secretary (2025–26)',
    ],
    type: 'global',
    metal: 'gold',
  },
  // 2. REGIONAL STUDENT SCHOLARSHIP
  {
    id: 'bangalore-scholarship',
    year: '2021–22',
    specNo: 'SPEC-02 / SCHOLAR',
    category: 'STUDENT SCHOLARSHIP',
    title: 'IEEE Bangalore Section Student Scholarship',
    issuer: 'IEEE Bangalore Section',
    description:
      'Conferred upon Madhusudan Joshi in recognition of academic brilliance, visionary student branch leadership, and high-impact volunteer contribution across the region.',
    honourees: ['Madhusudan Joshi — Chairperson (2021–22)'],
    type: 'individual',
    metal: 'sapphire',
  },
  // 3. TOP 25 SB
  {
    id: 'top25',
    year: '2025',
    specNo: 'SPEC-03 / RANKING',
    category: 'SECTION DISTINCTION',
    title: 'Top 25 Student Branch Recognition',
    issuer: 'IEEE Bangalore Section',
    description:
      'Certificate of Achievement celebrating ranking among the Top 25 Student Branches across the entire Bangalore Section for stellar campus vitality.',
    type: 'global',
    metal: 'platinum',
  },
  // 4. MYSURU AGM 2025
  {
    id: 'mysuru-sb-2025',
    year: '2025',
    specNo: 'SPEC-04 / BRANCH',
    category: 'BRANCH EXCELLENCE',
    title: 'Outstanding Large Student Branch Award',
    issuer: 'IEEE Mysuru Subsection AGM',
    description:
      'Honoured at the 2025 AGM for continuous regional mentorship, pioneering technical bootcamps, and exemplary volunteer mobilization across Mysuru.',
    type: 'branch',
    metal: 'gold',
  },
  // 5. BANGALORE SECTION 2023-24
  {
    id: 'large-sb-2023-24',
    year: '2023–24',
    specNo: 'SPEC-05 / BRANCH',
    category: 'BRANCH EXCELLENCE',
    title: 'Outstanding Large Student Branch Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'Felicitated with the Outstanding Large Student Branch trophy at the annual section awards banquet in recognition of record-setting activity and community impact.',
    type: 'branch',
    metal: 'sapphire',
  },
  // 6. CS CHAPTER 2025
  {
    id: 'cs-out-2025',
    year: '2025',
    specNo: 'SPEC-06 / CHAPTER',
    category: 'CHAPTER EXCELLENCE',
    title: 'Outstanding Student Branch Chapter — CS',
    issuer: 'IEEE CS Bangalore Chapter',
    description:
      'Honoured for pioneering MLOps bootcamps, open-source development leagues, and national-level competitive algorithmic hackathons.',
    type: 'chapter',
    metal: 'sapphire',
  },
  // 7. CASS CHAPTER 2024
  {
    id: 'cass-best-2024',
    year: '2024',
    specNo: 'SPEC-07 / CHAPTER',
    category: 'CHAPTER EXCELLENCE',
    title: 'Best Student Branch Chapter — CASS',
    issuer: 'IEEE CASS Bangalore Chapter',
    description:
      'CASS NISB won Best Chapter distinction for premier circuit design bootcamps, hands-on VLSI workshops, and hardware innovation labs.',
    type: 'chapter',
    metal: 'gold',
  },
  // 8. GRSS CHAPTER 2024
  {
    id: 'grss-best-2024',
    year: '2024',
    specNo: 'SPEC-08 / CHAPTER',
    category: 'CHAPTER EXCELLENCE',
    title: 'Best Student Branch Chapter — GRSS',
    issuer: 'IEEE GRSS Bangalore Chapter',
    description:
      'Awarded Best Chapter distinction for pioneering satellite remote sensing datathons, space-science seminars, and ISRO technical visits.',
    type: 'chapter',
    metal: 'emerald',
  },
  // 9. FACULTY ADVISOR
  {
    id: 'lead-faculty-2025',
    year: '2025',
    specNo: 'SPEC-09 / FACULTY',
    category: 'FACULTY EXCELLENCE',
    title: 'Best Faculty Advisor Award',
    issuer: 'IEEE CAS Bangalore Chapter',
    description:
      'Dr. Shashidhara H R was honoured for extraordinary academic guidance, research mentorship, and continuous student branch empowerment.',
    honourees: ['Dr. Shashidhara H R — Branch Counselor'],
    type: 'individual',
    metal: 'gold',
  },
  // 10. DIGITAL PRESENCE
  {
    id: 'digital-2024',
    year: '2024',
    specNo: 'SPEC-10 / DIGITAL',
    category: 'DIGITAL INNOVATION',
    title: 'Outstanding Digital Presence Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'Awarded for our state-of-the-art web portals, technical publications, Substack blogs, and the Tech & Tales podcast ecosystem.',
    type: 'chapter',
    metal: 'sapphire',
  },
  // 11. LEADERSHIP - MAHIMA
  {
    id: 'lead-mahima-2025',
    year: '2025',
    specNo: 'SPEC-11 / LEAD',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Outstanding Student Volunteer Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'Mahima Shripad Hegde was recognized for exemplary student leadership and dedicated service to the IEEE engineering community.',
    honourees: ['Mahima Shripad Hegde — Student Leader'],
    type: 'individual',
    metal: 'bronze',
  },
  // 12. LEADERSHIP - DEEPASHREE
  {
    id: 'lead-deepashree-2024',
    year: '2024',
    specNo: 'SPEC-12 / LEAD',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Best Student Volunteer Award',
    issuer: 'IEEE Bangalore CASS Chapter',
    description:
      'Deepashree was felicitated for outstanding dedication, technical leadership, and hardware project coordination.',
    honourees: ['Deepashree — CASS Volunteer'],
    type: 'individual',
    metal: 'gold',
  },
  // 13. LEADERSHIP - NAMRATHA
  {
    id: 'lead-namratha-2024',
    year: '2024',
    specNo: 'SPEC-13 / LEAD',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Outstanding Student Volunteer Award',
    issuer: 'IEEE WIE Bangalore Section',
    description:
      'Namratha Gopinath was honoured for impactful leadership as WIE Chairperson and driving technical literacy in rural schools.',
    honourees: ['Namratha Gopinath — WIE Chairperson'],
    type: 'individual',
    metal: 'bronze',
  },
  // 14. LEADERSHIP - SUSHA
  {
    id: 'lead-susha-2025',
    year: '2025',
    specNo: 'SPEC-14 / LEAD',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Outstanding Student Volunteer Award',
    issuer: 'IEEE Mysuru Subsection',
    description:
      'Susha Hegde was recognized for valuable contributions and high-energy volunteer coordination across regional events.',
    honourees: ['Susha Hegde — Subsection Volunteer'],
    type: 'individual',
    metal: 'sapphire',
  },
  // 15. LEADERSHIP - SHRADDHA
  {
    id: 'lead-shraddha-2025',
    year: '2025',
    specNo: 'SPEC-15 / LEAD',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Best Student Volunteer Award',
    issuer: 'IEEE CEDA Bangalore Chapter',
    description:
      'Shraddha Satish Amalkar was honoured for leadership and driving electronic design automation initiatives.',
    honourees: ['Shraddha Satish Amalkar — CEDA Leader'],
    type: 'individual',
    metal: 'sapphire',
  },
  // 16. GRSS LARGEST
  {
    id: 'grss-large-2024',
    year: '2024',
    specNo: 'SPEC-16 / CHAPTER',
    category: 'CHAPTER EXCELLENCE',
    title: 'Largest Student Branch Chapter — GRSS',
    issuer: 'IEEE GRSS Bangalore Chapter',
    description:
      'Recognized for cultivating the largest active student chapter focused on earth observation, satellite telemetry, and climate analytics.',
    type: 'chapter',
    metal: 'emerald',
  },
  // 17. MEMBERSHIP TOP 3
  {
    id: 'mem-top3',
    year: '2018',
    specNo: 'SPEC-17 / MEMBERS',
    category: 'MEMBERSHIP EXCELLENCE',
    title: 'Top 3 in Student Membership Count',
    issuer: 'IEEE Bangalore Section',
    description:
      'Distinguished with a Top 3 regional ranking with a record active membership strength of 316 dedicated student engineers.',
    type: 'global',
    metal: 'platinum',
  },
  // 18. LARGE SB 2018-19
  {
    id: 'large-sb-2018-19',
    year: '2018–19',
    specNo: 'SPEC-18 / BRANCH',
    category: 'BRANCH EXCELLENCE',
    title: 'Best Large Outstanding Student Branch',
    issuer: 'IEEE Bangalore Section',
    description:
      'Recognized for exceptional branch vitality, multi-society collaborative symposia, and transformative student leadership empowerment.',
    type: 'branch',
    metal: 'bronze',
  },
  // 19. LARGE SB 2015
  {
    id: 'large-sb-2015',
    year: '2015',
    specNo: 'SPEC-19 / BRANCH',
    category: 'BRANCH EXCELLENCE',
    title: 'Best Large Student Branch Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'Awarded to NISB for expansive research projects, humanitarian technology outreach, and premier inter-collegiate engineering fests.',
    type: 'branch',
    metal: 'bronze',
  },
  // 20. OUTSTANDING SB 2013
  {
    id: 'out-sb-2013',
    year: '2013',
    specNo: 'SPEC-20 / BRANCH',
    category: 'BRANCH EXCELLENCE',
    title: 'Outstanding Student Branch Award',
    issuer: 'IEEE',
    description:
      'Honoured for sustained technical excellence, high-caliber symposium organization, and nurturing future engineering leaders.',
    type: 'branch',
    metal: 'platinum',
  },
  // 21. BEST SB 2011
  {
    id: 'best-sb-2011',
    year: '2011',
    specNo: 'SPEC-21 / BRANCH',
    category: 'BRANCH EXCELLENCE',
    title: 'Best Student Branch Award',
    issuer: 'IEEE',
    description:
      'Recognized for stellar operational vitality, high-impact student engagement, and pioneering technical workshops that set benchmark standards.',
    type: 'branch',
    metal: 'platinum',
  },
];

// ─────────────────────────────────────────────────────────────
// BESPOKE ARCHITECTURAL METALLIC THEMES
// ─────────────────────────────────────────────────────────────
const PLAQUE_THEMES = {
  gold: {
    border: 'border-[#d4af37]/35 hover:border-[#f59e0b]/80',
    topBand: 'bg-gradient-to-r from-[#d4af37]/25 via-[#f59e0b]/15 to-transparent text-[#fef08a]',
    medallionBg: 'bg-gradient-to-br from-[#d4af37]/30 to-[#78350f]/60 text-[#fef08a] border-[#d4af37]/50',
    accentDot: 'bg-[#f59e0b]',
    specPill: 'text-[#fef08a] border-[#d4af37]/40 bg-[#d4af37]/10',
  },
  platinum: {
    border: 'border-slate-300/25 hover:border-white/60',
    topBand: 'bg-gradient-to-r from-slate-200/20 via-white/10 to-transparent text-slate-100',
    medallionBg: 'bg-gradient-to-br from-slate-200/25 to-slate-800/80 text-white border-white/40',
    accentDot: 'bg-slate-200',
    specPill: 'text-white border-white/30 bg-white/10',
  },
  sapphire: {
    border: 'border-sky-400/30 hover:border-sky-300/75',
    topBand: 'bg-gradient-to-r from-sky-400/20 via-blue-500/10 to-transparent text-sky-200',
    medallionBg: 'bg-gradient-to-br from-sky-400/25 to-blue-900/70 text-sky-300 border-sky-400/40',
    accentDot: 'bg-sky-400',
    specPill: 'text-sky-300 border-sky-400/40 bg-sky-400/10',
  },
  emerald: {
    border: 'border-emerald-400/30 hover:border-emerald-300/75',
    topBand: 'bg-gradient-to-r from-emerald-400/20 via-teal-500/10 to-transparent text-emerald-200',
    medallionBg: 'bg-gradient-to-br from-emerald-400/25 to-emerald-950/70 text-emerald-300 border-emerald-400/40',
    accentDot: 'bg-emerald-400',
    specPill: 'text-emerald-300 border-emerald-400/40 bg-emerald-400/10',
  },
  bronze: {
    border: 'border-rose-400/25 hover:border-rose-300/65',
    topBand: 'bg-gradient-to-r from-rose-400/20 via-orange-500/10 to-transparent text-rose-200',
    medallionBg: 'bg-gradient-to-br from-rose-400/25 to-stone-900/80 text-rose-300 border-rose-400/35',
    accentDot: 'bg-rose-400',
    specPill: 'text-rose-300 border-rose-400/35 bg-rose-400/10',
  },
};

export default function AwardsSection() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [velocitySkew, setVelocitySkew] = useState(0);
  const [isDraggingThumb, setIsDraggingThumb] = useState(false);
  const thumbWidthPercent = 16;

  const lastScrollLeft = useRef(0);
  const lastScrollTime = useRef(Date.now());
  const skewTimeout = useRef<NodeJS.Timeout | null>(null);

  // Mouse drag-to-scroll on runway
  const isMouseDown = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  // 1 ── DUAL-SCROLL: VERTICAL MOUSE WHEEL CONVERTER (VERTICAL WHEEL SCROLLS RUNWAY HORIZONTALLY)
  useEffect(() => {
    const el = runwayRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      // If user is scrolling primarily vertically with their mouse wheel:
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll <= 0) return;

        const atStart = el.scrollLeft <= 2 && e.deltaY < 0;
        const atEnd = el.scrollLeft >= maxScroll - 4 && e.deltaY > 0;

        // While within bounds, smoothly glide the runway horizontally!
        if (!atStart && !atEnd) {
          e.preventDefault();
          el.scrollLeft += e.deltaY * 1.35;
        }
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
    };
  }, []);

  // 2 ── DUAL-SCROLL: NATIVE HORIZONTAL SCROLL & VELOCITY-DRIVEN KINETIC SKEW ANIMATION
  const handleScroll = useCallback(() => {
    if (!runwayRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = runwayRef.current;
    const maxScroll = scrollWidth - clientWidth;
    const now = Date.now();
    const dt = Math.max(16, now - lastScrollTime.current);
    const delta = scrollLeft - lastScrollLeft.current;
    const velocity = delta / dt;

    if (maxScroll > 0) {
      setScrollProgress(Math.max(0, Math.min(1, scrollLeft / maxScroll)));
    }

    // Crazy Aerodynamic Skew Physics: lean between -5.5deg and +5.5deg
    const targetSkew = Math.max(-5.5, Math.min(5.5, velocity * 2.4));
    setVelocitySkew(targetSkew);

    lastScrollLeft.current = scrollLeft;
    lastScrollTime.current = now;

    if (skewTimeout.current) clearTimeout(skewTimeout.current);
    // Snaps back upright smoothly when scroll motion pauses
    skewTimeout.current = setTimeout(() => {
      setVelocitySkew(0);
    }, 120);
  }, []);

  useEffect(() => {
    const el = runwayRef.current;
    if (!el) return;

    handleScroll();
    el.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [handleScroll]);

  // 3 ── DIRECT MOUSE DRAG-TO-SLIDE ON CARDS
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0 || !runwayRef.current) return;
    isMouseDown.current = true;
    startX.current = e.pageX - runwayRef.current.offsetLeft;
    scrollLeftStart.current = runwayRef.current.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown.current || !runwayRef.current) return;
    e.preventDefault();
    const x = e.pageX - runwayRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    runwayRef.current.scrollLeft = scrollLeftStart.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    isMouseDown.current = false;
  };

  // 4 ── INTERACTIVE HORIZONTAL SCRUBBER BAR
  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollbarTrackRef.current || !runwayRef.current) return;
    const rect = scrollbarTrackRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const maxScroll = runwayRef.current.scrollWidth - runwayRef.current.clientWidth;
    runwayRef.current.scrollTo({
      left: ratio * maxScroll,
      behavior: 'smooth',
    });
  };

  const handleThumbPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setIsDraggingThumb(true);
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {}
  };

  const handleThumbPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingThumb || !scrollbarTrackRef.current || !runwayRef.current) return;
    const rect = scrollbarTrackRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const maxScroll = runwayRef.current.scrollWidth - runwayRef.current.clientWidth;
    runwayRef.current.scrollLeft = ratio * maxScroll;
  };

  const handleThumbPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDraggingThumb(false);
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  // ── RENDER CARD HELPER (WITH VELOCITY SKEW & WATERMARK INDEX) ──
  const renderCard = (award: AwardItem, idx: number) => {
    const theme = PLAQUE_THEMES[award.metal];
    const isMerwin = award.id === 'merwin';

    // ═════════════════════════════════════════════════════════════
    // CARD 1: THE GRAND MERWIN SOVEREIGN MONOLITH (HERO ARTIFACT)
    // ═════════════════════════════════════════════════════════════
    if (isMerwin) {
      return (
        <div
          key={award.id}
          style={{
            transform: `skewX(${-velocitySkew}deg)`,
            transition: 'transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="w-[88vw] sm:w-[680px] md:w-[740px] shrink-0 rounded-[28px] bg-[#070913] border border-[#d4af37]/45 shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex flex-col justify-between relative overflow-hidden group select-none"
        >
          {/* Subtle Luminous Watermark Number */}
          <span className="absolute -top-4 -right-1 text-[95px] font-display font-black text-amber-400/[0.04] select-none pointer-events-none group-hover:text-amber-400/[0.08] transition-colors leading-none">
            01
          </span>

          <div className="p-7 sm:p-8 space-y-6 relative z-10 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="px-3 py-1 rounded-md text-[10px] font-mono font-black tracking-widest uppercase bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#fef08a]">
                  ★ {award.category}
                </span>

                <span className="text-2xl font-black font-display text-[#d4af37]/90 tracking-tighter">
                  {award.year}
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black font-display uppercase tracking-tight text-white leading-tight">
                  {award.title}
                </h3>
                <p className="text-xs font-mono text-[#fef08a]/80 mt-1 font-semibold">
                  {award.issuer}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed">
                {award.description}
              </p>

              {/* All 5 Merwin Laureates Stamped as Official Metal Nameplates */}
              <div className="pt-2 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-white/40 uppercase tracking-widest">
                  <span>Official Laureate Register</span>
                  <span className="text-[#fef08a] font-bold">5 Awardees</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {award.honourees?.map((laureate, lIdx) => {
                    const [name, role] = laureate.split(' — ');
                    return (
                      <div
                        key={lIdx}
                        className="px-3.5 py-2 rounded-xl bg-black/40 border border-[#d4af37]/25 hover:border-[#d4af37]/60 hover:bg-[#d4af37]/10 transition-all flex items-center justify-between gap-2"
                      >
                        <div className="truncate">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[#f59e0b] text-xs">★</span>
                            <span className="text-xs font-bold text-white tracking-tight">
                              {name}
                            </span>
                          </div>
                          <p className="text-[10px] font-mono text-white/50 pl-3.5 truncate">
                            {role}
                          </p>
                        </div>
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/10 text-white/70 shrink-0">
                          #{lIdx + 1}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Plaque Base Seal */}
            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-[10px] font-mono text-white/40">
              <span className="text-[#d4af37] font-bold tracking-widest uppercase">
                ✦ IEEE Computer Society International Sovereign Honour
              </span>
              <span>NISB ARCHIVE</span>
            </div>
          </div>
        </div>
      );
    }

    // ═════════════════════════════════════════════════════════════
    // CARDS 2 TO 21: ARCHITECTURAL MONOLITH PLAQUES
    // ═════════════════════════════════════════════════════════════
    return (
      <div
        key={award.id}
        style={{
          transform: `skewX(${-velocitySkew}deg)`,
          transition: 'transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={`w-[78vw] sm:w-[380px] md:w-[400px] shrink-0 rounded-[26px] bg-[#070912] border ${theme.border} shadow-[0_15px_40px_rgba(0,0,0,0.8)] flex flex-col justify-between relative overflow-hidden group hover:-translate-y-1.5 transition-all duration-300 select-none`}
      >
        {/* Subtle Luminous Watermark Number */}
        <span className="absolute -top-3 -right-1 text-[85px] font-display font-black text-white/[0.025] select-none pointer-events-none group-hover:text-white/[0.06] transition-colors leading-none">
          {String(idx + 1).padStart(2, '0')}
        </span>

        {/* Plaque Content */}
        <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between relative z-10">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className={`px-2.5 py-0.5 rounded text-[9px] font-mono font-bold tracking-widest uppercase border ${theme.specPill}`}>
                {award.category}
              </span>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-white/50">{award.year}</span>
                {/* Stamped Medallion Relief Icon */}
                <div className={`w-8 h-8 rounded-xl ${theme.medallionBg} border flex items-center justify-center shadow-sm`}>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2l2.4 4.86L20 7.64l-3.6 3.51.85 4.96L12 13.77l-4.25 2.34.85-4.96L5 7.64l5.6-.78L12 2z" />
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-black font-display uppercase tracking-tight text-white leading-tight group-hover:text-amber-100 transition-colors">
                {award.title}
              </h4>
              <p className="text-xs font-mono text-white/50 mt-1 flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-white/40" />
                <span>{award.issuer}</span>
              </p>
            </div>

            <p className="text-xs text-white/70 font-sans leading-relaxed">
              {award.description}
            </p>

            {/* Stamped Recipient Nameplate */}
            {award.honourees && award.honourees.length > 0 && (
              <div className="pt-2 border-t border-white/[0.08]">
                <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/40 font-bold block mb-1">
                  Stamped Recipient:
                </span>
                <div className="text-[11px] font-mono text-white/90 bg-black/40 border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-2">
                  <span className="text-amber-400">✦</span>
                  <span className="truncate">{award.honourees.join(', ')}</span>
                </div>
              </div>
            )}
          </div>

          {/* Plaque Base Seal */}
          <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[9px] font-mono text-white/40">
            <span className="uppercase tracking-widest font-medium">IEEE NISB // ARCHIVE</span>
            <span className="group-hover:translate-x-1 transition-transform text-white/70">➔</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="awards"
      className="w-full py-12 sm:py-16 bg-[#04060a] text-[#f4f4f7] relative overflow-hidden border-b border-white/[0.08]"
    >
      <style jsx global>{`
        .awards-full-runway::-webkit-scrollbar {
          height: 6px;
        }
        .awards-full-runway::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.06);
          border-radius: 9999px;
          margin: 0 24px;
        }
        .awards-full-runway::-webkit-scrollbar-thumb {
          background: linear-gradient(90deg, #d4af37, #f59e0b);
          border-radius: 9999px;
          cursor: grab;
        }
        .awards-full-runway::-webkit-scrollbar-thumb:hover {
          background: #fef08a;
        }
        .awards-full-runway {
          scrollbar-color: #f59e0b rgba(255, 255, 255, 0.06);
          scrollbar-width: thin;
        }
      `}</style>

      {/* Dynamic ambient optical spotlight tracking horizontal progress */}
      <div
        style={{
          left: `${15 + scrollProgress * 70}%`,
          transition: 'left 0.2s ease-out',
        }}
        className="absolute top-1/3 -translate-y-1/2 w-[650px] h-[450px] bg-amber-500/[0.035] rounded-full blur-[170px] pointer-events-none"
      />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[350px] bg-sky-500/[0.03] rounded-full blur-[160px] pointer-events-none" />

      <div className="w-full space-y-6 relative z-10">
        {/* ── CLEAN FULL-WIDTH HEADER WITH LIVE RUNWAY TELEMETRY ── */}
        <div className="px-6 sm:px-12 md:px-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-white/[0.08]">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[10px] font-mono font-bold tracking-[0.3em] uppercase text-amber-300">
                Hall of Distinction • 1999–2026
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase font-display tracking-tight text-white leading-none">
              Awards &amp; Honours
            </h2>
            <p className="text-xs sm:text-sm text-white/60 font-sans leading-relaxed max-w-2xl">
              Scroll down or swipe horizontally to glide through 25 years of recognized IEEE engineering achievements, global scholarships, and branch leadership excellence.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
              Live Runway • {Math.round(scrollProgress * 100)}%
            </span>
            <div className="w-32 sm:w-44 h-1 rounded-full bg-white/10 overflow-hidden">
              <div
                style={{ width: `${scrollProgress * 100}%` }}
                className="h-full bg-gradient-to-r from-amber-400 via-amber-300 to-sky-400 transition-all duration-75"
              />
            </div>
          </div>
        </div>

        {/* ── FULL-SCREEN DUAL-MODE HORIZONTAL RUNWAY ── */}
        <div
          ref={runwayRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className="awards-full-runway flex items-stretch gap-6 sm:gap-7 overflow-x-auto overflow-y-hidden pt-2 pb-6 px-6 sm:px-12 md:px-16 scroll-smooth select-none w-full cursor-grab active:cursor-grabbing"
          style={{ perspective: '1200px' }}
        >
          {AWARDS_DATA.map((award, idx) => renderCard(award, idx))}
        </div>

        {/* ── INTERACTIVE DUAL-SCROLL CONTROL BAR ── */}
        <div className="px-6 sm:px-12 md:px-16 pb-1 w-full flex items-center justify-between gap-6 z-20 select-none">
          <div className="flex items-center gap-2 text-[10px] font-mono text-white/40 uppercase tracking-widest shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="hidden sm:inline">DUAL-MODE RUNWAY</span>
            <span className="text-white/20">|</span>
            <span className="text-amber-300/80">SCROLL DOWN OR DRAG TO EXPLORE</span>
          </div>

          {/* Interactive Draggable Horizontal Scrollbar */}
          <div
            ref={scrollbarTrackRef}
            onClick={handleTrackClick}
            className="relative flex-1 max-w-xl h-2.5 rounded-full bg-white/10 hover:bg-white/15 transition-colors cursor-pointer border border-white/10 overflow-hidden"
            title="Click or drag to scrub horizontally across all 21 distinctions"
          >
            {/* Draggable Gold / Amber Scrubber Thumb */}
            <div
              onPointerDown={handleThumbPointerDown}
              onPointerMove={handleThumbPointerMove}
              onPointerUp={handleThumbPointerUp}
              style={{
                width: `${thumbWidthPercent}%`,
                left: `${scrollProgress * (100 - thumbWidthPercent)}%`,
              }}
              className={`absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-200 shadow-[0_0_14px_rgba(245,158,11,0.7)] cursor-grab active:cursor-grabbing transition-all ${
                isDraggingThumb ? 'brightness-125' : ''
              }`}
            />
          </div>

          <div className="text-[10px] font-mono text-white/50 tracking-widest shrink-0">
            <span className="text-amber-300 font-bold">{Math.round(scrollProgress * 100)}%</span>
            <span className="text-white/30 ml-1.5 hidden md:inline">// 21 DISTINCTIONS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
