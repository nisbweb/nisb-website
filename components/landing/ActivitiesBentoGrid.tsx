'use client';

import { motion } from 'framer-motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 50, damping: 20 } },
};

const ACTIVITIES = [
  {
    id: 'focus-groups',
    number: '01',
    category: 'INITIATIVE',
    title: 'Focus Groups',
    desc: 'Hands-on technical incubation where curiosity meets code and circuits. Turning ideas into real-world software applications, AI models, and embedded hardware prototypes.',
    image: '/assets/opt/activity-focus.webp',
    aspectRatio: '16 / 10',
  },
  {
    id: 'industrial-visits',
    number: '02',
    category: 'VISITS',
    title: 'Industrial Visits',
    desc: 'Connecting students directly with premier national research facilities, space launch centers, and advanced manufacturing plants including ISRO, IIST, and IISc.',
    image: '/assets/opt/activity-visits.webp',
    aspectRatio: '16 / 10',
  },
  {
    id: 'weekly-meetups',
    number: '03',
    category: 'WORKSHOPS',
    title: 'Weekly Meetups',
    desc: 'Regular interactive sessions where students code together, build algorithmic confidence, and explore Machine Learning, DSA, and modern developer workflows.',
    image: '/assets/opt/activity-meetups.webp',
    aspectRatio: '1600 / 764',
  },
  {
    id: 'social-initiatives',
    number: '04',
    category: 'IMPACT',
    title: 'Social Initiatives',
    desc: 'Stepping beyond engineering to create real community impact — from rural school STEM outreach (Vigyaan) and elder-care companionship to campus blood donation drives.',
    image: '/assets/opt/activity-social.webp',
    aspectRatio: '1600 / 764',
  },
];

export default function ActivitiesBentoGrid() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <motion.section
      id="activities"
      className="premium-section py-20 sm:py-28 bg-[var(--void)] text-[var(--star-white)] relative overflow-hidden border-b border-[var(--border-main)]"
      initial={isMobile ? false : 'hidden'}
      animate={isMobile ? 'show' : undefined}
      whileInView={isMobile ? undefined : 'show'}
      viewport={{ once: true, margin: '250px' }}
      variants={staggerContainer}
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-cyan-500/[0.03] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[88rem] mx-auto space-y-10 px-4 md:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="min-w-0 flex-1">
            <motion.span className="text-xs font-mono uppercase tracking-[0.4em] text-[var(--accent)] font-bold block mb-1" variants={fadeUp}>
              BEYOND THE CLASSROOM
            </motion.span>
            <motion.h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold uppercase font-display tracking-tight text-[var(--star-white)] leading-[1.05]" variants={fadeUp}>
              ALL-ROUND <span className="text-[var(--accent)]">DEVELOPMENT</span>
            </motion.h2>
          </div>
          <motion.p className="text-xs sm:text-sm font-mono text-[var(--text-muted)] max-w-md shrink-0 leading-relaxed" variants={fadeUp}>
            Empowering student engineers through peer learning, national R&amp;D exposure, real-world coding workshops, and community-first humanitarian initiatives.
          </motion.p>
        </div>

        {/* ── Minimal 2x2 Grid: Images with Text Overlay Only ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {ACTIVITIES.map((a) => (
            <motion.div
              key={a.id}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="group relative rounded-2xl overflow-hidden border border-white/15 hover:border-[var(--accent)] bg-[#02050c] shadow-2xl transition-all duration-500"
              style={{ aspectRatio: a.aspectRatio }}
            >
              {/* Translucent Dark Hero Image */}
              <img
                src={a.image}
                alt={a.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-35 group-hover:opacity-50 transition-all duration-700 ease-out filter brightness-[0.7] contrast-[1.05] group-hover:scale-105"
                style={{ aspectRatio: a.aspectRatio }}
              />

              {/* Deep Cinematic Dark Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#02050c] via-[#02050c]/80 to-transparent pointer-events-none transition-opacity duration-500 group-hover:opacity-85" />

              {/* Bottom Text Directly on Top of the Image */}
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 z-10 space-y-1.5 pointer-events-none">
                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white font-display tracking-tight group-hover:text-[var(--accent)] transition-colors">
                  {a.title}
                </h3>
                <p className="text-xs sm:text-sm font-sans text-white/80 leading-relaxed max-w-xl">
                  {a.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
