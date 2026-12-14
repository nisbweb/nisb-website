'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';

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
// BESPOKE ARTWORK: GOLDEN FIBER TREE OVER PLANET HORIZON (MERWIN)
// ─────────────────────────────────────────────────────────────
function MerwinTreeArtwork() {
  return (
    <div className="absolute right-0 top-10 bottom-8 w-[240px] sm:w-[300px] md:w-[320px] pointer-events-none overflow-hidden select-none opacity-95">
      {/* Top Tag */}
      <div className="absolute top-2 right-6 text-right font-mono text-[8px] sm:text-[9px] tracking-[0.2em] text-[#f59e0b] font-medium leading-tight z-10">
        TALENT<br />CONNECTS<br />BORDERS
      </div>

      {/* SVG Canvas for Golden Fiber Tree & Glowing Horizon */}
      <svg
        viewBox="0 0 320 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="treeGold" x1="160" y1="360" x2="260" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
            <stop offset="35%" stopColor="#f59e0b" stopOpacity="0.9" />
            <stop offset="80%" stopColor="#d97706" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#b45309" stopOpacity="0.5" />
          </linearGradient>
          <radialGradient id="horizonGlow" cx="270" cy="390" r="190" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.65" />
            <stop offset="30%" stopColor="#f59e0b" stopOpacity="0.3" />
            <stop offset="70%" stopColor="#b45309" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Glowing Horizon Radial Fill */}
        <ellipse cx="270" cy="390" rx="190" ry="130" fill="url(#horizonGlow)" />

        {/* Planet Horizon Arc */}
        <path
          d="M 40 420 Q 200 300 320 250"
          stroke="url(#treeGold)"
          strokeWidth="1.6"
          opacity="0.85"
        />

        {/* Fiber Optic Tree Trunk & Neural Branches */}
        <path
          d="M 250 280 C 248 240, 244 195, 240 150"
          stroke="url(#treeGold)"
          strokeWidth="2.5"
          filter="url(#goldGlow)"
        />
        <path
          d="M 250 280 C 242 230, 225 180, 208 125"
          stroke="url(#treeGold)"
          strokeWidth="1.8"
          filter="url(#goldGlow)"
        />
        <path
          d="M 245 250 C 228 215, 192 195, 175 160"
          stroke="url(#treeGold)"
          strokeWidth="1.5"
        />
        <path
          d="M 250 280 C 260 230, 274 175, 280 110"
          stroke="url(#treeGold)"
          strokeWidth="2.2"
          filter="url(#goldGlow)"
        />
        <path
          d="M 252 265 C 268 238, 290 205, 302 170"
          stroke="url(#treeGold)"
          strokeWidth="1.5"
        />

        {/* Sub-branches */}
        <path
          d="M 240 150 C 238 115, 246 80, 248 55"
          stroke="url(#treeGold)"
          strokeWidth="1.5"
        />
        <path
          d="M 240 150 C 232 120, 218 95, 210 70"
          stroke="url(#treeGold)"
          strokeWidth="1.2"
        />
        <path
          d="M 208 125 C 196 100, 184 85, 172 70"
          stroke="url(#treeGold)"
          strokeWidth="1.2"
        />
        <path
          d="M 280 110 C 286 85, 298 60, 304 40"
          stroke="url(#treeGold)"
          strokeWidth="1.5"
        />
        <path
          d="M 280 110 C 272 88, 265 72, 262 55"
          stroke="url(#treeGold)"
          strokeWidth="1.2"
        />
        <path
          d="M 302 170 C 310 145, 316 118, 312 90"
          stroke="url(#treeGold)"
          strokeWidth="1.2"
        />
        <path
          d="M 175 160 C 158 145, 142 135, 130 120"
          stroke="url(#treeGold)"
          strokeWidth="1"
        />

        {/* Gold Square Data Nodes at branch tips */}
        <rect x="246" y="52" width="5.5" height="5.5" fill="#fef08a" filter="url(#goldGlow)" />
        <rect x="207" y="66" width="5" height="5" fill="#fef08a" filter="url(#goldGlow)" />
        <rect x="170" y="67" width="4.5" height="4.5" fill="#fef08a" />
        <rect x="301" y="36" width="5.5" height="5.5" fill="#fef08a" filter="url(#goldGlow)" />
        <rect x="259" y="52" width="4" height="4" fill="#fef08a" />
        <rect x="310" y="87" width="4.5" height="4.5" fill="#fef08a" />
        <rect x="127" y="117" width="4" height="4" fill="#fef08a" />
        <rect x="172" y="157" width="3.5" height="3.5" fill="#fef08a" />
        <rect x="300" y="167" width="3.5" height="3.5" fill="#fef08a" />
      </svg>

      {/* Bottom Tag */}
      <div className="absolute bottom-4 right-6 text-right font-mono text-[7.5px] sm:text-[8px] tracking-[0.2em] text-white/40 leading-tight z-10">
        IDEAS<br />PEOPLE<br />IMPACT<br />GLOBALLY
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// BESPOKE ARTWORK: ORBITAL GRAVITATIONAL ARCS (OTHER CARDS)
// ─────────────────────────────────────────────────────────────
function OrbitalArcsArtwork() {
  return (
    <div className="absolute right-0 bottom-0 top-12 w-[240px] sm:w-[290px] pointer-events-none overflow-hidden select-none opacity-90">
      {/* Top Tag */}
      <div className="absolute top-2 right-6 text-right font-mono text-[8px] sm:text-[9px] tracking-[0.2em] text-white/45 leading-tight z-10">
        STUDENTS<br />IDEAS<br />IMPACT<br />COMMUNITY
      </div>

      <svg
        viewBox="0 0 320 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="orbitGold" x1="40" y1="420" x2="300" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id="orbitGlow" cx="270" cy="380" r="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.25" />
            <stop offset="60%" stopColor="#0284c7" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <filter id="arcGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <ellipse cx="270" cy="390" rx="180" ry="120" fill="url(#orbitGlow)" />

        {/* Concentric sweeping orbital curve arcs */}
        <path
          d="M 10 420 C 120 400, 220 330, 280 140"
          stroke="url(#orbitGold)"
          strokeWidth="1.8"
          filter="url(#arcGlow)"
        />
        <path
          d="M 45 420 C 145 390, 235 315, 292 170"
          stroke="url(#orbitGold)"
          strokeWidth="1.3"
          opacity="0.75"
        />
        <path
          d="M 0 395 C 105 365, 200 295, 268 110"
          stroke="url(#orbitGold)"
          strokeWidth="1.5"
          opacity="0.85"
        />
        <path
          d="M 80 420 C 170 375, 250 295, 305 200"
          stroke="url(#orbitGold)"
          strokeWidth="1"
          opacity="0.5"
        />

        {/* Floating Data Cubes */}
        <rect x="265" y="105" width="5.5" height="5.5" fill="#fef08a" filter="url(#arcGlow)" />
        <rect x="278" y="136" width="4.5" height="4.5" fill="#fef08a" />
        <rect x="290" y="166" width="4" height="4" fill="#38bdf8" />
        <rect x="222" y="280" width="5" height="5" fill="#f59e0b" filter="url(#arcGlow)" />
        <rect x="190" y="332" width="4.5" height="4.5" fill="#fef08a" />
        <rect x="140" y="365" width="4" height="4" fill="#f59e0b" />
      </svg>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// IEEE CS PHI LOGO SEAL (CARD 1)
// ─────────────────────────────────────────────────────────────
function IeeeCsSeal() {
  return (
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-full border border-white/20 bg-white/[0.04] flex items-center justify-center text-white/80 font-serif font-bold text-lg shadow-sm shrink-0">
        Φ
      </div>
      <div className="font-mono text-[8.5px] sm:text-[9.5px] text-white/50 uppercase tracking-wider leading-tight">
        <div className="text-white/85 font-bold">IEEE</div>
        <div>COMPUTER SOCIETY</div>
        <div className="text-[7.5px] text-white/40">GLOBAL HQ, WASHINGTON DC</div>
      </div>
    </div>
  );
}

export default function AwardsSection() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const percentTextRef = useRef<HTMLSpanElement>(null);
  const activeCardTextRef = useRef<HTMLSpanElement>(null);

  const [isDraggingThumb, setIsDraggingThumb] = useState(false);
  const thumbWidthPercent = 14;
  const isTicking = useRef(false);

  // 1 ── ULTRA-PERFORMANT DIRECT DOM PROGRESS SYNC (0 CARD RE-RENDERS ON SCROLL)
  const updateProgress = useCallback(() => {
    if (!runwayRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = runwayRef.current;
    const maxScroll = scrollWidth - clientWidth;
    const ratio = maxScroll > 0 ? Math.max(0, Math.min(1, scrollLeft / maxScroll)) : 0;

    if (thumbRef.current) {
      thumbRef.current.style.left = `${ratio * (100 - thumbWidthPercent)}%`;
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.width = `${ratio * 100}%`;
    }
    if (percentTextRef.current) {
      percentTextRef.current.textContent = `${Math.round(ratio * 100)}%`;
    }

    // Estimate active card index (1-based)
    const cardElement = runwayRef.current.firstElementChild as HTMLElement | null;
    const cardStep = cardElement ? cardElement.offsetWidth + 28 : 560;
    const currentCard = Math.min(AWARDS_DATA.length, Math.max(1, Math.round(scrollLeft / cardStep) + 1));
    if (activeCardTextRef.current) {
      activeCardTextRef.current.textContent = String(currentCard).padStart(2, '0');
    }
  }, [thumbWidthPercent]);

  const handleScroll = useCallback(() => {
    if (!isTicking.current) {
      isTicking.current = true;
      requestAnimationFrame(() => {
        updateProgress();
        isTicking.current = false;
      });
    }
  }, [updateProgress]);

  useEffect(() => {
    const el = runwayRef.current;
    if (!el) return;

    updateProgress();
    el.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [handleScroll, updateProgress]);

  // 2 ── ONE-CLICK SMOOTH ARROW CONTROLS (◄ / ►)
  const scrollRunway = (direction: 'left' | 'right') => {
    if (!runwayRef.current) return;
    const cardElement = runwayRef.current.firstElementChild as HTMLElement | null;
    const cardWidth = cardElement ? cardElement.offsetWidth + 28 : 560;
    runwayRef.current.scrollBy({
      left: direction === 'left' ? -cardWidth : cardWidth,
      behavior: 'smooth',
    });
  };

  // 3 ── FLUID 1:1 DRAG-TO-SLIDE ON CARDS (DESKTOP MOUSE)
  const isMouseDown = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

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
    const walk = (x - startX.current) * 1.3;
    runwayRef.current.scrollLeft = scrollLeftStart.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    isMouseDown.current = false;
  };

  // 4 ── INTERACTIVE HORIZONTAL SCROLLER BAR (SCRUBBER)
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
    } catch { }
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
    } catch { }
  };

  // Helper to format titles with gold distinction highlights
  const renderCardTitle = (title: string, isMerwin: boolean) => {
    if (isMerwin) {
      return (
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display tracking-tight text-white uppercase leading-[1.08]">
          RICHARD E. MERWIN<br />GLOBAL<br />SCHOLARSHIP
        </h3>
      );
    }

    // Specific highlight rules for key phrases
    const keywords = ['SCHOLARSHIP', 'AWARD', 'RECOGNITION', 'DISTINCTION', 'BEST', 'OUTSTANDING', 'LARGEST'];
    const words = title.split(' ');

    return (
      <h3 className="text-xl sm:text-2xl md:text-3xl font-black font-display tracking-tight text-white uppercase leading-snug">
        {words.map((word, wIdx) => {
          const cleanWord = word.replace(/[^a-zA-Z]/g, '').toUpperCase();
          const isHighlight = keywords.includes(cleanWord) || (wIdx >= words.length - 2 && words.length > 2);
          return (
            <span
              key={wIdx}
              className={isHighlight ? 'text-[#f59e0b]' : 'text-white'}
            >
              {word}{' '}
            </span>
          );
        })}
      </h3>
    );
  };

  // ── RENDER CARD HELPER ──
  const renderCard = (award: AwardItem, idx: number) => {
    const isMerwin = award.id === 'merwin';

    // ═════════════════════════════════════════════════════════════
    // CARD 1: RICHARD E. MERWIN GLOBAL SCHOLARSHIP
    // ═════════════════════════════════════════════════════════════
    if (isMerwin) {
      return (
        <div
          key={award.id}
          style={{ willChange: 'transform' }}
          className="w-[90vw] sm:w-[540px] md:w-[600px] lg:w-[640px] min-h-[640px] shrink-0 rounded-[30px] sm:rounded-[36px] bg-[#06080e] border border-white/10 hover:border-amber-400/40 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 shadow-[0_20px_60px_rgba(0,0,0,0.85)] group select-none"
        >
          {/* Inner subtle glow ring */}
          <div className="absolute inset-0 rounded-[30px] sm:rounded-[36px] border border-amber-400/[0.08] pointer-events-none" />

          {/* Top Bar Header */}


          {/* Hero Section */}
          <div className="relative z-10 mt-5 space-y-4">
            {/* Year & Tagline */}
            <div className="flex items-center gap-4">
              <span className="text-2xl sm:text-3xl md:text-4xl font-black font-display text-[#f59e0b] tracking-tight">
                {award.year}
              </span>
              <div className="h-6 w-[1px] bg-white/15" />
              <div className="text-[8px] sm:text-[9px] font-mono uppercase tracking-wider text-white/50 leading-tight">
                A GLOBAL<br />PLATFORM<br />FOR A BRIGHTER<br />TOMORROW
              </div>
            </div>

            {/* Title & Issuer */}
            <div className="space-y-1 max-w-[420px]">
              {renderCardTitle(award.title, true)}
              <div className="pt-1.5">
                <p className="text-sm sm:text-base font-semibold text-white/90">
                  {award.issuer.split(' (')[0]}
                </p>
                <p className="text-xs sm:text-sm text-white/50 font-mono">
                  {award.issuer.includes('(') ? `(${award.issuer.split('(')[1]}` : ''}
                </p>
              </div>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed pt-1.5 font-sans">
                {award.description}
              </p>
            </div>
          </div>

          {/* Golden Fiber Tree Artwork */}
          <MerwinTreeArtwork />

          {/* Laureates Divider & Header */}
          <div className="relative z-10 mt-6 pt-4 pb-2 border-b border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-[9.5px] font-mono uppercase tracking-[0.2em] text-amber-400/90 font-bold">
                OFFICIAL LAUREATES
              </span>
              <div className="w-12 h-[1px] bg-amber-400/40 hidden sm:block" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-black text-[#f59e0b] font-display">5</span>
              <span className="text-[8px] sm:text-[8.5px] font-mono uppercase tracking-wider text-white/50">
                OFFICIAL LAUREATES
              </span>
            </div>
          </div>

          {/* Official Laureates Vertical Timeline + Seal & Archive Watermark */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end mt-2">
            {/* Left 7 Columns: Vertical Timeline */}
            <div className="sm:col-span-7 relative pl-1 space-y-0">
              {/* Continuous vertical glowing golden track line */}
              <div className="absolute left-[64px] sm:left-[72px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#fef08a] via-[#f59e0b] to-[#b45309] shadow-[0_0_8px_rgba(245,158,11,0.5)]" />

              {award.honourees?.map((item, lIdx) => {
                const [name, roleWithYear] = item.split(' — ');
                const match = roleWithYear?.match(/\((.*?)\)/);
                const yearSpan = match ? match[1] : `201${8 + lIdx}–${19 + lIdx}`;
                return (
                  <div
                    key={lIdx}
                    className="flex items-center justify-between py-2 sm:py-2.5 border-b border-white/[0.06] group/row hover:bg-white/[0.02] transition-colors"
                  >
                    {/* Year */}
                    <span className="w-[54px] sm:w-[62px] text-[11px] sm:text-xs font-mono text-white/50 tracking-wider shrink-0">
                      {yearSpan}
                    </span>

                    {/* Golden glowing node on the line */}
                    <div className="relative z-10 w-2.5 h-2.5 rounded-full bg-[#fef08a] border-2 border-[#f59e0b] shadow-[0_0_8px_#f59e0b] shrink-0 mx-2" />

                    {/* Name */}
                    <span className="flex-1 pl-2 text-xs sm:text-sm font-semibold text-white tracking-tight group-hover/row:text-amber-200 transition-colors truncate">
                      {name}
                    </span>

                    {/* Arrow */}
                    <span className="text-white/30 text-xs sm:text-sm pl-2 group-hover/row:translate-x-1 group-hover/row:text-amber-400 transition-all shrink-0">
                      →
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Right 5 Columns: IEEE CS Seal & Watermark 01 */}
            <div className="sm:col-span-5 flex flex-col justify-between items-end gap-5 pt-2">
              <IeeeCsSeal />

              {/* Watermark 01 */}
              <div className="flex items-baseline gap-3 select-none pointer-events-none">
                <span className="text-6xl sm:text-7xl md:text-8xl font-black font-display text-white/[0.08] leading-none">
                  01
                </span>

              </div>
            </div>
          </div>

          {/* Card Bottom Footer */}

        </div>
      );
    }

    // ═════════════════════════════════════════════════════════════
    // CARDS 2 TO 21: BESPOKE SECTION MONOLITHS
    // ═════════════════════════════════════════════════════════════
    const isBangalore = award.id === 'bangalore-scholarship';
    const hasRecipient = award.honourees && award.honourees.length > 0;
    const recipient = hasRecipient ? award.honourees![0] : null;
    const [recipientName, recipientRole] = recipient ? recipient.split(' — ') : ['', ''];

    return (
      <div
        key={award.id}
        style={{ willChange: 'transform' }}
        className="w-[90vw] sm:w-[500px] md:w-[560px] lg:w-[600px] min-h-[640px] shrink-0 rounded-[30px] sm:rounded-[36px] bg-[#06080e] border border-white/10 hover:border-amber-400/40 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 shadow-[0_20px_60px_rgba(0,0,0,0.85)] group select-none"
      >
        {/* Inner subtle glow ring */}
        <div className="absolute inset-0 rounded-[30px] sm:rounded-[36px] border border-white/[0.04] pointer-events-none" />

        {/* Top Bar Header */}


        {/* Hero Section */}
        <div className="relative z-10 mt-5 space-y-4">
          {/* Year */}
          <div className="flex items-center justify-between">
            <span className="text-2xl sm:text-3xl md:text-4xl font-black font-display text-[#f59e0b] tracking-tight">
              {award.year}
            </span>
          </div>

          {/* Title & Issuer */}
          <div className="space-y-1 max-w-[440px]">
            {renderCardTitle(award.title, false)}
            <p className="text-xs sm:text-sm font-mono text-white/60 tracking-wide pt-1">
              {award.issuer}
            </p>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed pt-1.5 font-sans">
              {award.description}
            </p>
          </div>
        </div>

        {/* Orbital Arcs Cosmic Background Artwork */}
        <OrbitalArcsArtwork />

        {/* Recipient Card or Distinction Scope Badge */}
        <div className="relative z-10 mt-6">
          {hasRecipient ? (
            <div>
              <span className="text-[9px] font-mono text-[#f59e0b] tracking-[0.22em] uppercase font-bold block mb-2">
                RECIPIENT
              </span>
              <div className="bg-[#090e1b]/95 hover:bg-[#0e1628] border border-white/10 hover:border-amber-400/40 rounded-2xl p-3 sm:p-3.5 flex items-center justify-between gap-3 max-w-[360px] transition-all group/recip shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-black/60 border border-amber-400/40 flex items-center justify-center text-amber-400 text-xs shadow-[0_0_10px_rgba(245,158,11,0.25)] shrink-0">
                    ★
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white tracking-tight group-hover/recip:text-amber-200 transition-colors">
                      {recipientName}
                    </div>
                    <div className="text-[11px] text-white/50 font-mono">
                      {recipientRole || 'Honouree'}
                    </div>
                  </div>
                </div>
                <span className="text-white/40 group-hover/recip:translate-x-1 group-hover/recip:text-amber-400 transition-all text-sm pr-1">
                  →
                </span>
              </div>
            </div>
          ) : (
            <div>
              <span className="text-[9px] font-mono text-white/45 tracking-[0.22em] uppercase font-bold block mb-2">
                RECOGNITION SCOPE
              </span>
              <div className="bg-[#090e1b]/95 hover:bg-[#0e1628] border border-white/10 hover:border-white/20 rounded-2xl p-3 sm:p-3.5 flex items-center justify-between gap-3 max-w-[360px] transition-all group/recip shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-amber-400/90 text-xs shrink-0">
                    ❖
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white tracking-tight group-hover/recip:text-amber-100 transition-colors">
                      IEEE Student Branch Distinction
                    </div>
                    <div className="text-[11px] text-white/50 font-mono">
                      {award.category}
                    </div>
                  </div>
                </div>
                <span className="text-white/40 group-hover/recip:translate-x-1 group-hover/recip:text-amber-400 transition-all text-sm pr-1">
                  →
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Lower Graphic Stack & Large Watermark Archive Index */}
        <div className="relative z-10 flex items-end justify-between gap-4 mt-6 pt-2">
          {/* Left Vertical Brand Motto */}


          {/* Right Watermark & Archive Details */}
          <div className="flex flex-col items-end gap-1">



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
          display: none;
        }
        .awards-full-runway {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Static ambient optical spotlights */}
      <div className="absolute top-1/3 left-1/3 -translate-y-1/2 w-[650px] h-[450px] bg-amber-500/[0.035] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[350px] bg-sky-500/[0.025] rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full space-y-6 relative z-10">
        {/* ── FULL-WIDTH HEADER ── */}
        <div className="px-6 sm:px-12 md:px-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-white/[0.08]">
          <div className="space-y-1.5">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase font-display tracking-tight text-white leading-none">
              Awards &amp; Honours
            </h2>
            <p className="text-xs sm:text-sm text-white/60 font-sans leading-relaxed max-w-2xl">
              Glide through 25 years of recognized IEEE engineering achievements, global scholarships, and branch leadership excellence.
            </p>
          </div>
        </div>

        {/* ── FULL-SCREEN HORIZONTAL RUNWAY (1:1 DRAG & NATIVE MOMENTUM) ── */}
        <div
          ref={runwayRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className="awards-full-runway flex items-stretch gap-6 sm:gap-8 overflow-x-auto overflow-y-hidden pt-2 pb-6 px-6 sm:px-12 md:px-16 select-none w-full cursor-grab active:cursor-grabbing"
        >
          {AWARDS_DATA.map((award, idx) => renderCard(award, idx))}
        </div>

        {/* ── BESPOKE TELEMETRY CONTROLS MATCHING SCREENSHOT SPEC ── */}
        <div className="px-6 sm:px-12 md:px-16 pt-2 pb-2 w-full flex items-center justify-between gap-4 sm:gap-6 z-20 select-none">
          {/* Left: Active Index Indicator (● 02 / AWARDS) */}
          <div className="flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#f59e0b] shadow-[0_0_8px_#f59e0b]" />
            <span ref={activeCardTextRef} className="text-white text-sm font-display font-extrabold">
              01
            </span>
            <span className="text-white/40 uppercase tracking-widest text-[11px]">
              / AWARDS
            </span>
          </div>

          {/* Quick Arrow Controls (← →) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollRunway('left')}
              className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/10 hover:border-white/25 flex items-center justify-center text-white/80 hover:text-white transition-all active:scale-95 cursor-pointer text-sm shadow-sm"
              title="Previous awards"
              aria-label="Previous awards"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollRunway('right')}
              className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/10 hover:border-white/25 flex items-center justify-center text-white/80 hover:text-white transition-all active:scale-95 cursor-pointer text-sm shadow-sm"
              title="Next awards"
              aria-label="Next awards"
            >
              →
            </button>
          </div>

          {/* Draggable Scrubber Progress Bar Track */}
          <div
            ref={scrollbarTrackRef}
            onClick={handleTrackClick}
            className="relative flex-1 max-w-[280px] sm:max-w-md h-2 rounded-full bg-white/10 hover:bg-white/15 transition-colors cursor-pointer border border-white/10 overflow-hidden shadow-inner"
            title="Drag or click to explore awards"
          >
            <div
              ref={thumbRef}
              onPointerDown={handleThumbPointerDown}
              onPointerMove={handleThumbPointerMove}
              onPointerUp={handleThumbPointerUp}
              style={{
                width: `${thumbWidthPercent}%`,
                left: '0%',
              }}
              className={`absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-200 shadow-[0_0_12px_rgba(245,158,11,0.7)] cursor-grab active:cursor-grabbing transition-all ${isDraggingThumb ? 'brightness-125' : ''
                }`}
            />
          </div>

          {/* Right: Live Percentage */}

        </div>
      </div>
    </section>
  );
}

