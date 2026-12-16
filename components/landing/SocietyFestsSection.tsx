'use client';

import { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';

interface SocietyFest {
  code: string;
  society: string;
  badge: string;
  accent: string;
  festName: string;
  festTagline: string;
  description: string;
  logo: string;
  flagships: {
    name: string;
    type: string;
    desc: string;
  }[];
  stats: { label: string; val: string }[];
  bgGradient: string;
}

const SOCIETY_FESTS: SocietyFest[] = [
  {
    code: 'NISB',
    society: 'NIE IEEE Student Branch',
    badge: 'NISB • ANKURA & ADROIT',
    accent: '#38bdf8',
    festName: 'NISB • ANKURA & ADROIT',
    festTagline: 'Odd & Even Semester Signature Fests',
    logo: '/nisb-logo-white.png',
    description:
      'The flagship celebrations of NISB. Ankura and Adroit bring together students through technical learning, competitions, innovation, and a shared enthusiasm for technology. They represent the branch’s spirit of curiosity, collaboration, and building experiences beyond the classroom.',
    flagships: [
      {
        name: 'ANKURA',
        type: 'Odd Semester Flagship Fest',
        desc: 'One of NISB’s signature fests, bringing together students through a blend of technical and engaging activities!',
      },
      {
        name: 'ADROIT',
        type: 'Even Semester Flagship Fest',
        desc: 'One of NISB’s signature fests, creating a platform for students to explore technology, compete, learn, and connect!',
      },
    ],
    stats: [
      { label: 'Legacy', val: '25+ Years' },
      { label: 'Signature Fests', val: '2' },
      { label: 'Student Community', val: 'NISB' },
    ],
    bgGradient: 'from-sky-500/10 via-sky-500/5 to-transparent',
  },

  {
    code: 'CS',
    society: 'Computer Society',
    badge: 'COMPUTER SOCIETY',
    accent: '#06b6d4',
    festName: 'RUBIX',
    festTagline: 'Code. Compete. Create.',
    logo: 'https://raw.githubusercontent.com/nisbweb/nisbweb.github.io/master/assets/images/cs.png',
    description:
      'The Computer Society brings together students passionate about computing through hands-on workshops, weekly meetups, hackathons, coding competitions, technical talks, and project-driven learning. Its flagship fest, Rubix, brings that energy together in one place.',
    flagships: [
      {
        name: 'RUBIX',
        type: 'Flagship Tech Fest',
        desc: 'CS’s flagship event spanning multiple days of workshops, talks, hackathons, and technical activities.',
      },
      {
        name: 'CODEGEEKS',
        type: 'Coding Competition',
        desc: 'A coding competition designed to challenge programmers through problem-solving and competitive programming.',
      },
      {
        name: 'CODELABS',
        type: 'Workshop Series',
        desc: 'A dedicated workshop series exploring core technologies through focused sessions including C++, Python, and Java!',
      },
      {
        name: 'WEEKLY MEETUPS',
        type: 'Peer Learning',
        desc: 'Regular technical meetups where members strengthen their knowledge around focused topics and learn together!',
      },
    ],
    stats: [
      { label: 'Events', val: '80+' },
      { label: 'Workshops', val: '17' },
      { label: 'Weekly Meetups', val: '15' },
    ],
    bgGradient: 'from-cyan-500/10 via-cyan-500/5 to-transparent',
  },

  {
    code: 'CASS',
    society: 'Circuits & Systems Society',
    badge: 'CIRCUITS & SYSTEMS',
    accent: '#f59e0b',
    festName: 'ILLUME',
    festTagline: 'Where Circuits Meet Creativity!',
    logo: 'https://raw.githubusercontent.com/nisbweb/nisbweb.github.io/master/assets/images/cas.png',
    description:
      'CASS is where curiosity meets core electronics. Through workshops, technical events, and industry-oriented initiatives, the society gives students opportunities to explore circuits and systems beyond the textbook. Its flagship event, Illume, brings that spirit to life.',
    flagships: [
      {
        name: 'ILLUME',
        type: 'Flagship Electronics Fest',
        desc: 'CASS’s flagship event featuring workshops, competitions, and hands-on exploration of circuits and electronics.',
      },
      {
        name: 'I2I',
        type: 'Industry Interaction Forum',
        desc: 'A CASS initiative connecting students with industry experts through discussions around RTL design, Design Verification, DFT, STA, and analog design.',
      },
      {
        name: 'ELECTRONICS ESSENTIALS',
        type: 'Hands-on Workshop',
        desc: 'A practical electronics workshop covering analog and digital concepts, from resistor colour codes to building logic gates using universal gates.',
      },
    ],
    stats: [
      { label: 'CASS Events', val: '8' },
      { label: 'CASS Legacy', val: '5 Years' },
      { label: 'Funded Collaborations', val: '2' },
    ],
    bgGradient: 'from-amber-500/10 via-amber-500/5 to-transparent',
  },

  {
    code: 'RAS',
    society: 'Robotics & Automation Society',
    badge: 'ROBOTICS & AUTOMATION',
    accent: '#10b981',
    festName: 'RAS',
    festTagline: 'Robotics, Automation & Innovation in Motion',
    logo: 'https://raw.githubusercontent.com/nisbweb/nisbweb.github.io/master/assets/images/ras.png',
    description:
      'RAS brings robotics and automation to life through learning, experimentation, and hands-on experiences. From exploring robotics to building confidence through technical activities, the society gives students a space to turn curiosity about machines into practical knowledge.',
    flagships: [
      {
        name: 'HANDS-ON ROBOTICS & AUTOMATION',
        type: 'Technical Workshops',
        desc: 'Comprehensive multi-session activities designed to enhance students’ knowledge of robotics, hardware prototyping, and autonomous systems.',
      },
      {
        name: 'RAS TECHNICAL ACTIVITIES',
        type: 'Hands-on Learning',
        desc: 'Activities and learning experiences that encourage students to explore robotics, automation, and emerging technologies.',
      },
      {
        name: 'RAS INDUSTRIAL EXPOSURE',
        type: 'Technical Exposure',
        desc: 'Opportunities for students to connect classroom concepts with real-world engineering and technology.',
      },
    ],
    stats: [
      { label: 'Event Duration', val: '4 Days' },
      { label: 'Focus', val: 'Robotics' },
      { label: 'Chapter Support', val: 'RAS Bangalore' },
    ],
    bgGradient: 'from-emerald-500/10 via-emerald-500/5 to-transparent',
  },

  {
    code: 'WIE',
    society: 'Women in Engineering',
    badge: 'WOMEN IN ENGINEERING',
    accent: '#ec4899',
    festName: 'INSPIRO',
    festTagline: 'Inspiring Ideas. Empowering Futures.',
    logo: 'https://raw.githubusercontent.com/nisbweb/nisbweb.github.io/master/assets/images/wie.png',
    description:
      'WIE creates a space where technology, leadership, creativity, and representation come together. Through technical sessions, non-technical initiatives, humanitarian projects, and outreach, WIE encourages students to explore STEM while creating meaningful impact beyond campus.',
    flagships: [
      {
        name: 'INSPIRO',
        type: 'Annual Flagship Fest',
        desc: 'WIE’s annual fest bringing together technical, non-technical, and inspiring initiatives under one platform.',
      },
      {
        name: 'VIGYAAN',
        type: 'Rural Outreach STEM Initiative',
        desc: 'An outreach initiative engaging students from rural areas with STEM, encouraging curiosity and helping them explore possibilities in science and technology.',
      },
    ],
    stats: [
      { label: 'Core Focus', val: 'STEM' },
      { label: 'Outreach', val: 'Vigyaan' },
      { label: 'Flagship Fest', val: 'Inspiro' },
    ],
    bgGradient: 'from-pink-500/10 via-pink-500/5 to-transparent',
  },

  {
    code: 'GRSS',
    society: 'Geoscience & Remote Sensing Society',
    badge: 'GEOSCIENCE & REMOTE SENSING • 2026',
    accent: '#a855f7',
    festName: 'GRSS',
    festTagline: 'Exploring Earth From Above',
    logo: 'https://raw.githubusercontent.com/nisbweb/nisbweb.github.io/master/assets/images/grss.png',
    description:
      'GRSS opens the door to Earth observation, remote sensing, satellite telemetry, and spatial technologies. In 2026, the chapter hosted GRSS School, the NISAR workshop, National Space Day, and research visits to IIST, VSSC, KSRSAC, and KSNDMC.',
    flagships: [
      {
        name: 'GRSS SCHOOL',
        type: 'Nov 3, 2026 • NIE Admin',
        desc: 'Flagship 2026 GRSS school program introducing students to remote sensing, geospatial analytics, and Earth observation.',
      },
      {
        name: 'WORKSHOP ON NISAR',
        type: 'Sep 18, 2026 • NIE Admin',
        desc: 'Technical workshop exploring the NASA–ISRO Synthetic Aperture Radar (NISAR) mission, SAR imagery, and climate monitoring.',
      },
      {
        name: 'NATIONAL SPACE DAY CELEBRATION',
        type: 'Aug 25, 2026 • NIE GJB',
        desc: 'Celebrating breakthroughs in satellite remote sensing, space exploration, and aerospace engineering under IEEE GRSS.',
      },
      {
        name: 'IIST & VSSC TECHNICAL VISIT',
        type: 'May 11, 2026 • Technical Visit',
        desc: 'Research exposure visit to the Indian Institute of Space Science and Technology (IIST) and Vikram Sarabhai Space Centre (VSSC).',
      },
      {
        name: 'KSRSAC & KSNDMC INDUSTRIAL VISIT',
        type: 'Apr 7, 2026 • Industrial Visit',
        desc: 'Industrial visit to Karnataka State Remote Sensing Applications Centre and KSNDMC for real-world geospatial monitoring.',
      },
      {
        name: 'SCHOOL TO SATELLITES',
        type: 'Jan 20, 2026 • NIE Admin',
        desc: 'Outreach initiative introducing school students to space science, orbital systems, and satellite technologies.',
      },
    ],
    stats: [
      { label: '2026 Events', val: '6' },
      { label: 'GRSS Members', val: '93+' },
      { label: 'Chapter Awards', val: '2' },
    ],
    bgGradient: 'from-purple-500/10 via-purple-500/5 to-transparent',
  },

  {
    code: 'CEDA',
    society: 'Council on Electronic Design Automation',
    badge: 'ELECTRONIC DESIGN AUTOMATION',
    accent: '#3b82f6',
    festName: 'CEDA',
    festTagline: 'A New Chapter in Design Automation',
    logo: 'https://ieee-ceda.org/files/ieeeceda/IEEE%20CEDA%20Logo.png',
    description:
      'CEDA is the newest addition to the NISB community. Introduced as a newly formed council, it adds a fresh layer of structure and support to the branch’s growing technical ecosystem and ongoing initiatives.',
    flagships: [
      {
        name: 'CEDA',
        type: 'Newly Formed Council',
        desc: 'NISB’s newly formed Council on Electronic Design Automation, adding a new dimension to the branch’s technical community.',
      },
      {
        name: 'EMERGING INITIATIVES',
        type: 'Technical Community',
        desc: 'A growing space for students interested in electronic design automation and related areas to explore and build together.',
      },
    ],
    stats: [
      { label: 'Status', val: 'New Council' },
      { label: 'Community', val: 'NISB' },
      { label: 'Focus', val: 'EDA' },
    ],
    bgGradient: 'from-blue-500/10 via-blue-500/5 to-transparent',
  },
];

const festCardVariants: Variants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir * 80,
    scale: 0.94,
    rotateY: dir * -7,
    filter: 'blur(8px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotateY: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: -dir * 80,
    scale: 0.94,
    rotateY: dir * 7,
    filter: 'blur(8px)',
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function SocietyFestsSection() {
  const [activeCode, setActiveCode] = useState('NISB');
  const [direction, setDirection] = useState(1);

  const handleSelectCode = (newCode: string) => {
    if (newCode === activeCode) return;
    const oldIdx = SOCIETY_FESTS.findIndex((s) => s.code === activeCode);
    const newIdx = SOCIETY_FESTS.findIndex((s) => s.code === newCode);
    setDirection(newIdx > oldIdx ? 1 : -1);
    setActiveCode(newCode);
  };

  const current = SOCIETY_FESTS.find((s) => s.code === activeCode) || SOCIETY_FESTS[0];

  return (
    <section
      id="fests"
      className="premium-section py-20 bg-[var(--void)] text-[var(--star-white)] relative overflow-hidden border-b border-[var(--border-main)]"
    >
      {/* Dynamic Ambient Society Glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full blur-[140px] pointer-events-none opacity-25 transition-all duration-700"
        style={{ backgroundColor: current.accent }}
      />

      <div className="max-w-[88rem] mx-auto space-y-12 px-4 md:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-[var(--border-main)]">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase font-display tracking-tight text-[var(--star-white)] leading-tight">
              SOCIETY <span className="text-[var(--accent)]">FLAGSHIPS</span>
            </h2>
          </div>
          <p className="text-xs font-mono text-[var(--text-muted)] max-w-sm">
            Explore the signature annual technical fests, championships, and flagship hosted across NISB societies.
          </p>
        </div>

        {/* Society Selector Pills with Refined Architectural Radius */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          {SOCIETY_FESTS.map((soc) => (
            <button
              key={soc.code}
              onClick={() => handleSelectCode(soc.code)}
              className={`relative px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-colors duration-300 border ${
                activeCode === soc.code
                  ? 'text-[var(--void)] border-transparent'
                  : 'text-white/70 hover:text-white border-white/10 bg-white/5 hover:bg-white/10'
              }`}
            >
              {activeCode === soc.code && (
                <motion.div
                  layoutId="activeSocietyPill"
                  className="absolute inset-0 bg-[var(--star-white)] rounded-xl -z-10 shadow-[0_0_24px_rgba(255,255,255,0.45)]"
                  transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                />
              )}
              {soc.code === 'NISB'
                ? 'NISB • ANKURA & ADROIT'
                : soc.code === 'RAS' || soc.code === 'GRSS' || soc.code === 'CEDA' || soc.festName === soc.code
                  ? soc.code
                  : `${soc.code} • ${soc.festName}`}
            </button>
          ))}
        </div>

        {/* Active Fest Spotlight Showcase Card with Refined Radius & Transparent Background Logo */}
        <div style={{ perspective: 1200 }}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.code}
              custom={direction}
              variants={festCardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{ transformStyle: 'preserve-3d' }}
              className={`rounded-xl sm:rounded-2xl border border-white/15 bg-gradient-to-br ${current.bgGradient} backdrop-blur-xl p-6 sm:p-8 md:p-12 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] space-y-10 relative overflow-hidden`}
            >
              {/* Transparent Society Watermark Logo in Background */}
              {current.logo && (
                <img
                  src={current.logo}
                  alt=""
                  aria-hidden="true"
                  className="absolute -right-8 -bottom-10 sm:right-6 sm:bottom-0 w-64 sm:w-80 md:w-96 max-h-[80%] opacity-[0.07] pointer-events-none select-none object-contain filter brightness-200 contrast-125 transition-all duration-700 -rotate-3"
                />
              )}

              {/* Top Bar: Society name + Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6 relative z-10">
                <div>
                  <span
                    className="inline-block text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.3em] px-3 py-1 rounded-md border mb-2"
                    style={{
                      borderColor: `${current.accent}50`,
                      color: current.accent,
                      backgroundColor: `${current.accent}15`,
                    }}
                  >
                    {current.badge}
                  </span>
                  <h3 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase font-display text-white tracking-tight">
                    {current.festName}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-[var(--accent)] font-semibold mt-1">
                    {current.festTagline}
                  </p>
                </div>
              </div>

              {/* Middle: Description */}
              <p className="text-sm sm:text-base leading-relaxed text-white/80 max-w-4xl font-sans relative z-10">
                {current.description}
              </p>

              {/* Bottom 3-Column Flagship Tracks with Sleek Architectural Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 relative z-10">
                {current.flagships.map((f, idx) => (
                  <motion.div
                    key={f.name}
                    initial={{ opacity: 0, y: 24, rotateX: 12 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      rotateX: 0,
                      transition: {
                        delay: 0.1 + idx * 0.08,
                        duration: 0.45,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    }}
                    whileHover={{
                      y: -6,
                      scale: 1.02,
                      transition: { duration: 0.2 },
                    }}
                    className="p-5 rounded-xl bg-black/40 border border-white/10 hover:border-white/30 transition-all duration-300 flex flex-col justify-between gap-4 group"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-white/50 block mb-1">
                        {f.type}
                      </span>
                      <h4 className="text-lg font-bold text-white uppercase font-display tracking-tight group-hover:text-[var(--accent)] transition-colors">
                        {f.name}
                      </h4>
                      <p className="text-xs font-sans text-white/70 mt-2 leading-relaxed">
                        {f.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
