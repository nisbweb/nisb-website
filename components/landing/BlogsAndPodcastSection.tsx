'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { NisbitShort } from '@/app/api/nisbits/route';

const NISBITS_PLAYLIST_URL = 'https://youtube.com/playlist?list=PLVDx7sfjQxUE&si=GvLNr1WOR9qF9mKk';

const INITIAL_NISBITS: NisbitShort[] = [
  {
    id: 'guveAlqzaWI',
    episode: 'BIT #10',
    title: 'Turns out, clicking "I\'m not a robot" isn\'t the test',
    description:
      'Why modern CAPTCHAs track cursor kinematics, browser signals, and interaction timing rather than just the checkbox click.',
    published: 'Aug 26, 2026',
    url: 'https://www.youtube.com/shorts/guveAlqzaWI',
    thumbnail: 'https://i.ytimg.com/vi/guveAlqzaWI/hqdefault.jpg',
  },
  {
    id: '1lLemI6Qmb0',
    episode: 'BIT #09',
    title: 'How exactly battery percentage is calculated',
    description:
      'Voltage curves, coulomb counting, and battery management algorithms behind that 1% to 100% readout on your device.',
    published: 'Aug 20, 2026',
    url: 'https://www.youtube.com/shorts/1lLemI6Qmb0',
    thumbnail: 'https://i.ytimg.com/vi/1lLemI6Qmb0/hqdefault.jpg',
  },
  {
    id: 'N_K-FtTkEPA',
    episode: 'BIT #08',
    title: 'How does 3D printing work?',
    description:
      'From CAD slicing and G-code toolpaths to layer-by-layer additive manufacturing turning digital models into physical hardware.',
    published: 'Aug 15, 2026',
    url: 'https://www.youtube.com/shorts/N_K-FtTkEPA',
    thumbnail: 'https://i.ytimg.com/vi/N_K-FtTkEPA/hqdefault.jpg',
  },
  {
    id: 'DcR2C6HULrI',
    episode: 'BIT #07',
    title: 'What if a tiny electrical signal could control something much bigger?',
    description:
      'How transistors switch billions of times per second to turn micro-level electrical signals into modern computing power.',
    published: 'Aug 10, 2026',
    url: 'https://www.youtube.com/shorts/DcR2C6HULrI',
    thumbnail: 'https://i.ytimg.com/vi/DcR2C6HULrI/hqdefault.jpg',
  },
  {
    id: 'wRzMmo0qSPA',
    episode: 'BIT #06',
    title: 'Blink — Swipe — Wow: How displays refresh',
    description:
      'Subpixels, refresh rates, and OLED emission timing working together behind every smooth scroll on your screen.',
    published: 'Aug 5, 2026',
    url: 'https://www.youtube.com/shorts/wRzMmo0qSPA',
    thumbnail: 'https://i.ytimg.com/vi/wRzMmo0qSPA/hqdefault.jpg',
  },
  {
    id: 'k_p13q9S6Sc',
    episode: 'BIT #05',
    title: 'The Internet runs under the ocean, not through satellites',
    description:
      'Submarine fiber-optic cables carry over 95% of global internet traffic across ocean floors at the speed of light in glass.',
    published: 'Jul 30, 2026',
    url: 'https://www.youtube.com/shorts/k_p13q9S6Sc',
    thumbnail: 'https://i.ytimg.com/vi/k_p13q9S6Sc/hqdefault.jpg',
  },
  {
    id: 'cjv9HTR6taQ',
    episode: 'BIT #04',
    title: '2021 Meta Outage: When BGP & DNS vanished',
    description:
      'How a single backbone BGP routing withdrawal disconnected billions of users in minutes and locked engineers out of their own tools.',
    published: 'Jul 25, 2026',
    url: 'https://www.youtube.com/shorts/cjv9HTR6taQ',
    thumbnail: 'https://i.ytimg.com/vi/cjv9HTR6taQ/hqdefault.jpg',
  },
  {
    id: 'NN-udganA6Q',
    episode: 'BIT #03',
    title: "Why don't birds get electrocuted on power lines?",
    description:
      'Electric potential difference, current paths, and why standing on a single high-voltage conductor keeps zero voltage drop across the bird.',
    published: 'Jul 20, 2026',
    url: 'https://www.youtube.com/shorts/NN-udganA6Q',
    thumbnail: 'https://i.ytimg.com/vi/NN-udganA6Q/hqdefault.jpg',
  },
  {
    id: 'Xtwz4ggBjjI',
    episode: 'BIT #02',
    title: 'What actually happens when you make a UPI payment?',
    description:
      'NPCI switching, PSP routing, cryptographic MPIN verification, and real-time settlement in under two seconds.',
    published: 'Jul 15, 2026',
    url: 'https://www.youtube.com/shorts/Xtwz4ggBjjI',
    thumbnail: 'https://i.ytimg.com/vi/Xtwz4ggBjjI/hqdefault.jpg',
  },
  {
    id: 'fzcbDRkwVFc',
    episode: 'BIT #01',
    title: 'How do QR codes actually work?',
    description:
      'Finder patterns, binary bit matrices, and Reed–Solomon error correction that let damaged QR codes still scan cleanly.',
    published: 'Jul 11, 2026',
    url: 'https://www.youtube.com/shorts/fzcbDRkwVFc',
    thumbnail: 'https://i.ytimg.com/vi/fzcbDRkwVFc/hqdefault.jpg',
  },
];

interface SubstackPost {
  title: string;
  summary: string;
  date: string;
  author: string;
  link: string;
  tag: string;
}

const REAL_SUBSTACK_POSTS: SubstackPost[] = [
  {
    title: 'The Cockroach Principle',
    summary: 'Discover how CockroachDB is rewriting the rules of distributed databases.',
    date: 'Jul 30, 2026',
    author: 'NIE IEEE STUDENT BRANCH',
    link: 'https://nisb.substack.com/p/the-cockroach-principle',
    tag: 'DISTRIBUTED SYSTEMS',
  },
  {
    title: 'The Trionda Story',
    summary: 'The Technology Inside the 2026 FIFA World Cup Ball',
    date: 'Jul 15, 2026',
    author: 'NIE IEEE STUDENT BRANCH',
    link: 'https://nisb.substack.com/p/the-trionda-story',
    tag: 'SPORTS TECH',
  },
  {
    title: 'You Pressed Play',
    summary: "YouTube delivered. Here's the Part You Never Saw.",
    date: 'Jun 30, 2026',
    author: 'NIE IEEE STUDENT BRANCH',
    link: 'https://nisb.substack.com/p/you-pressed-play',
    tag: 'SYSTEM ARCHITECTURE',
  },
  {
    title: 'Being a Permanent Beginner',
    summary: 'Why chasing expertise is a trap and how staying curious will future-proof your career.',
    date: 'May 31, 2026',
    author: 'NIE IEEE STUDENT BRANCH',
    link: 'https://nisb.substack.com/p/being-a-permanent-beginner',
    tag: 'CAREER & GROWTH',
  },
  {
    title: 'A (short) History of DevOps',
    summary: 'What began as a response to slow and unreliable deployments eventually became a defining culture of modern engineering.',
    date: 'May 16, 2026',
    author: 'NIE IEEE STUDENT BRANCH',
    link: 'https://nisb.substack.com/p/a-short-history-of-devops',
    tag: 'DEVOPS & INFRA',
  },
  {
    title: 'From Kirchhoff’s Laws to Cutting-Edge Chips',
    summary: 'Why the fundamentals we survived in first year still rule modern silicon.',
    date: 'Apr 30, 2026',
    author: 'NIE IEEE STUDENT BRANCH',
    link: 'https://nisb.substack.com/p/from-kirchhoffs-laws-to-cutting-edge-chips',
    tag: 'HARDWARE & VLSI',
  },
  {
    title: 'Wonders of Data: Where Numbers Tell Stories',
    summary: 'How raw numbers become revelations',
    date: 'Apr 17, 2026',
    author: 'NIE IEEE STUDENT BRANCH',
    link: 'https://nisb.substack.com/p/wonders-of-data-where-numbers-tell',
    tag: 'DATA SCIENCE',
  },
  {
    title: 'WIE Voices: Fei-Fei Li',
    summary: 'The woman who gave eyes to Artificial Intelligence.',
    date: 'Mar 31, 2026',
    author: 'NIE IEEE STUDENT BRANCH',
    link: 'https://nisb.substack.com/p/wie-voices-fei-fei-li',
    tag: 'WIE VOICES',
  },
  {
    title: 'WIE Voices: Ayyalasomayajula Lalitha',
    summary: 'The woman who lit the way for India’s women engineers.',
    date: 'Mar 15, 2026',
    author: 'NIE IEEE STUDENT BRANCH',
    link: 'https://nisb.substack.com/p/wie-voices-ayyalasomayajula-lalitha',
    tag: 'WIE VOICES',
  },
  {
    title: 'Robots with a Heart',
    summary: 'How electronics enable socially beneficial automation.',
    date: 'Feb 28, 2026',
    author: 'NIE IEEE STUDENT BRANCH',
    link: 'https://nisb.substack.com/p/robots-with-a-heart',
    tag: 'ROBOTICS & AI',
  },
  {
    title: 'When Code Talks Back',
    summary: 'Loneliness, mental health, and the rise of conversational AI',
    date: 'Feb 15, 2026',
    author: 'NIE IEEE STUDENT BRANCH',
    link: 'https://nisb.substack.com/p/when-code-talks-back',
    tag: 'AI & SOCIETY',
  },
  {
    title: 'The Confident Engineer',
    summary: 'Because not everything is about your technical skills.',
    date: 'Jan 30, 2026',
    author: 'NIE IEEE STUDENT BRANCH',
    link: 'https://nisb.substack.com/p/the-confident-engineer',
    tag: 'SOFT SKILLS',
  },
  {
    title: 'The Art of Encryption: How Computers Keep your Secrets',
    summary: 'Dive more into the techniques which keep your data safe and intact.',
    date: 'Jan 16, 2026',
    author: 'NIE IEEE STUDENT BRANCH',
    link: 'https://nisb.substack.com/p/the-art-of-encryption-how-computers',
    tag: 'CYBERSECURITY',
  },
  {
    title: 'Inception: NISBlogs',
    summary: 'Welcome to NISBlogs: The official home for technical insights and academic growth from the NIE IEEE Student Branch.',
    date: 'Jan 15, 2026',
    author: 'NIE IEEE STUDENT BRANCH',
    link: 'https://nisb.substack.com',
    tag: 'INAUGURAL POST',
  },
];

export default function BlogsAndPodcastSection() {
  const [posts, setPosts] = useState<SubstackPost[]>(REAL_SUBSTACK_POSTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedPost, setSelectedPost] = useState<SubstackPost | null>(null);
  const [shorts, setShorts] = useState<NisbitShort[]>(INITIAL_NISBITS);
  const [selectedShortIndex, setSelectedShortIndex] = useState<number | null>(null);

  // Auto-sync live RSS feed from nisb.substack.com + NISBits playlist RSS on mount
  useEffect(() => {
    fetch('/api/nisbits')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.success && Array.isArray(data.shorts) && data.shorts.length > 0) {
          setShorts(data.shorts);
        }
      })
      .catch(() => { });

    fetch('https://api.rss2json.com/v1/api.json?rss_url=https://nisb.substack.com/feed')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'ok' && data.items && data.items.length > 0) {
          const livePosts: SubstackPost[] = data.items.map((item: { title: string; description: string; pubDate: string; link: string }, i: number) => ({
            title: item.title,
            summary: item.description.replace(/<[^>]*>?/gm, '').slice(0, 160) + '...',
            date: new Date(item.pubDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            author: 'NIE IEEE STUDENT BRANCH',
            link: item.link,
            tag: i === 0 ? 'LATEST POST' : 'SUBSTACK ARTICLE',
          }));

          setPosts(prev => {
            const combined = [...livePosts];
            prev.forEach(p => {
              if (!combined.some(c => c.title.toLowerCase() === p.title.toLowerCase())) {
                combined.push(p);
              }
            });
            return combined;
          });
        }
      })
      .catch(() => { });
  }, []);

  const categories = ['ALL', 'DISTRIBUTED SYSTEMS', 'WIE VOICES', 'AI', 'DEVOPS', 'HARDWARE'];

  const filteredPosts = posts.filter(post => {
    const matchesCat = activeCategory === 'ALL' || post.tag.includes(activeCategory);
    const matchesSearch = searchQuery === '' ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="media" className="premium-section bg-[var(--void)] text-[var(--star-white)] py-16 relative overflow-hidden">
      {/* Ambient top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(6,182,212,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }} />

      <div className="max-w-[88rem] mx-auto space-y-8 sm:space-y-12">

        {/* ── SECTION HEADER ── */}
        <div className="flex flex-col gap-3 pb-5 border-b border-[var(--border-main)]">
          <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-[var(--accent)] font-bold">
            OFFICIAL NISB MEDIA • BLOGS, PODCAST &amp; SHORTS
          </span>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase font-display tracking-tight text-[var(--star-white)] leading-tight">
              MEDIA &amp; <span className="text-[var(--accent)]">PUBLICATIONS</span>
            </h2>
            <p className="text-[11px] font-mono text-[var(--text-muted)] max-w-xs">
              Read NISBlogs on Substack, watch Tech &amp; Tales, and explore 60-second NISBits explainers.
            </p>
          </div>
        </div>

        {/* ── MOBILE: PODCAST CARD (compact) + BLOG FEED ── */}
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-stretch">

          {/* ── PODCAST CARD (COMPACT HEIGHT & REFINED RADIUS) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 rounded-xl border border-[var(--border-main)] bg-[var(--card-bg)] overflow-hidden shadow-xl relative flex flex-col justify-between group hover:border-[var(--accent)]/50 transition-all duration-500"
          >
            {/* Ambient subtle glow */}
            <div className="absolute top-0 right-0 w-36 h-36 bg-sky-500/10 rounded-full blur-[50px] pointer-events-none" />

            <div>
              {/* Tech N Tales Logo & Media Banner (Compact Widescreen) */}
              <div className="relative h-36 sm:h-40 overflow-hidden bg-[#07132a] flex items-center justify-center border-b border-[var(--border-main)]">
                <img
                  src="/assets/opt/tech-n-tales.webp"
                  alt="Tech N Tales — Official NISB Podcast"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 flex items-center justify-center">
                  <a
                    href="https://youtu.be/_xdb0UZCQZc?si=aqc6PIgmdk4QuwfV"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center text-base shadow-[0_0_20px_rgba(239,68,68,0.7)] hover:scale-110 active:scale-95 transition-all"
                    title="Watch Episode on YouTube"
                  >
                    <span className="translate-x-0.5">▶</span>
                  </a>
                </div>
                <div className="absolute top-2.5 left-2.5">
                  <span className="px-2.5 py-0.5 rounded-md bg-red-600/90 backdrop-blur-md text-white text-[9px] font-mono font-bold uppercase tracking-widest shadow-md">
                    OFFICIAL PODCAST
                  </span>
                </div>
                <div className="absolute bottom-2.5 right-2.5">
                  <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-sky-200 border border-white/10 text-[9px] font-mono font-semibold">
                    EPISODE 01 LIVE ↗
                  </span>
                </div>
              </div>

              {/* Card content */}
              <div className="p-4 sm:p-5 space-y-2">
                <h3 className="text-xl sm:text-2xl font-black text-[var(--star-white)] tracking-tight uppercase leading-tight font-display">
                  TECH N <span className="text-[var(--accent)]">TALES</span>
                </h3>
                <p className="text-xs font-sans text-[var(--text-muted)] leading-relaxed line-clamp-2">
                  Tech-N-Tales is NISB’s official podcast series, where we explore the technologies we learn (and sometimes don’t), along with the stories that truly matter!
                </p>
              </div>
            </div>

            {/* Bottom CTAs: Tech N Tales & NISBits Playlist */}
            <div className="p-4 sm:p-5 pt-0 flex flex-col sm:flex-row gap-2.5">
              <a
                href="https://youtu.be/_xdb0UZCQZc?si=aqc6PIgmdk4QuwfV"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 flex-1 py-2.5 px-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(239,68,68,0.35)] hover:scale-[1.02] active:scale-95 text-center"
              >
                <span>Tech N Tales</span>
                <span>↗</span>
              </a>

            </div>
          </motion.div>

          {/* ── SUBSTACK BLOG FEED (COMPACT HEIGHT & REFINED RADIUS) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7 rounded-xl border border-[var(--border-main)] bg-[var(--card-bg)] p-4 sm:p-5 flex flex-col justify-between shadow-xl relative overflow-hidden"
          >
            {/* Header */}
            <div className="space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2.5 pb-2 border-b border-white/10">
                <a
                  href="https://nisb.substack.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 group/logo"
                  title="Visit NISBlogs on Substack"
                >
                  <img
                    src="/assets/nisblogs-logo-white.png"
                    alt="NISBlogs"
                    className="h-6 sm:h-7 w-auto object-contain filter drop-shadow-[0_0_12px_var(--accent-glow)] transition-transform duration-300 group-hover/logo:scale-105"
                  />
                </a>

                <a
                  href="https://nisb.substack.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[var(--accent)]/50 text-[10px] font-mono text-[var(--text-muted)] hover:text-white transition-all shadow-sm group/link"
                >
                  <span>nisb.substack.com</span>
                  <span className="text-[var(--accent)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform">↗</span>
                </a>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <h3 className="text-xl sm:text-2xl font-black text-[var(--star-white)] tracking-tight uppercase leading-tight font-display">
                  READ <span className="text-[var(--accent)]">NISBlogs</span>
                </h3>

                {/* Compact Search */}
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full sm:w-56 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
              </div>
            </div>

            {/* Articles list (Compact Height, Lenis-isolated for wheel/touch scroll) */}
            <div
              data-lenis-prevent
              className="space-y-2 max-h-[220px] sm:max-h-[240px] overflow-y-auto overscroll-contain pr-1 my-3"
              style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(6,182,212,0.3) transparent' }}
            >
              {filteredPosts.map((post, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedPost(post)}
                  className="group cursor-pointer p-2.5 sm:p-3 rounded-lg bg-white/[0.025] border border-[var(--border-main)] hover:border-[var(--accent)]/50 hover:bg-white/[0.05] transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-xs sm:text-sm font-bold text-[var(--star-white)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                      {post.title}
                    </h4>
                    <span className="text-[9px] font-mono text-[var(--text-muted)] shrink-0">{post.date}</span>
                  </div>
                  <p className="text-[10px] font-sans text-[var(--text-muted)] leading-relaxed line-clamp-1">
                    {post.summary}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="pt-3 border-t border-[var(--border-main)] flex items-center justify-between gap-3 flex-wrap">
              <span className="text-[10px] font-mono text-[var(--text-muted)] font-bold">
                {posts.length} ARTICLES LIVE
              </span>
              <a
                href="https://nisb.substack.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-[var(--star-white)] text-[var(--void)] text-[10px] font-mono font-extrabold uppercase tracking-wider transition-all hover:bg-[var(--accent)] hover:scale-105 shadow-md"
              >
                Visit Substack ↗
              </a>
            </div>
          </motion.div>

        </div>

        {/* ── NISBITS: 60-SECOND TECH EXPLAINER SHORTS (CLUBBED IN MEDIA) ── */}
        <div className="rounded-xl border border-[var(--border-main)] bg-[var(--card-bg)] p-4 sm:p-6 space-y-5 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.28em] text-[var(--accent)] font-bold">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                <span>NISBITS • 60-SECOND TECH SHORTS</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold uppercase font-display text-white tracking-tight">
                Tech in{' '}
                <span className="font-serif italic font-normal lowercase tracking-normal text-2xl sm:text-3xl text-[var(--accent)]">
                  60 seconds
                </span>
              </h3>
            </div>

            <a
              href={NISBITS_PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start sm:self-auto px-4 py-2 rounded-full border border-white/15 hover:border-[var(--accent)] bg-white/[0.04] hover:bg-[var(--accent)]/15 text-[11px] font-mono font-bold uppercase tracking-wider text-white transition-all flex items-center gap-1.5"
            >
              <span>Full Playlist ({shorts.length})</span>
              <span className="text-[var(--accent)]">↗</span>
            </a>
          </div>

          <div className="flex gap-3.5 overflow-x-auto pb-2" style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(6,182,212,0.3) transparent' }}>
            {shorts.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedShortIndex(idx)}
                className="group w-[168px] sm:w-[185px] shrink-0 rounded-xl border border-white/10 hover:border-[var(--accent)]/60 bg-[#040812] overflow-hidden text-left transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[9/14] bg-black overflow-hidden">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover brightness-90 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040812] via-transparent to-black/45" />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/75 border border-white/15 text-[9px] font-mono font-bold text-[var(--accent)]">
                    {item.episode}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-[var(--accent)] text-[var(--void)] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <svg className="w-3.5 h-3.5 translate-x-0.5 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </div>
                <div className="p-3 space-y-1">
                  <span className="text-[9px] font-mono text-white/45 block">
                    {item.published}
                  </span>
                  <h4 className="text-xs font-display font-bold text-white group-hover:text-[var(--accent)] transition-colors line-clamp-2 leading-snug">
                    {item.title}
                  </h4>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── NISBITS 9:16 SHORTS PLAYER MODAL ── */}
      <AnimatePresence>
        {selectedShortIndex !== null && shorts[selectedShortIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedShortIndex(null)}
            className="fixed inset-0 z-[100000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] rounded-2xl bg-[#070b14] border border-white/20 p-5 sm:p-7 shadow-2xl overflow-y-auto flex flex-col md:flex-row gap-6 items-center"
            >
              <button
                type="button"
                onClick={() => setSelectedShortIndex(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono text-sm flex items-center justify-center transition-colors"
              >
                ✕
              </button>

              <div className="w-[240px] sm:w-[270px] aspect-[9/16] shrink-0 rounded-xl overflow-hidden border border-white/15 bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${shorts[selectedShortIndex].id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                  title={shorts[selectedShortIndex].title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              <div className="flex-1 space-y-4 text-left">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded bg-[var(--accent)]/15 border border-[var(--accent)]/40 text-[var(--accent)] text-[10px] font-mono font-bold">
                    {shorts[selectedShortIndex].episode}
                  </span>
                  <span className="text-xs font-mono text-white/50">
                    {shorts[selectedShortIndex].published}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-display text-white leading-tight">
                  {shorts[selectedShortIndex].title}
                </h3>

                <p className="text-sm font-serif italic text-white/75 leading-relaxed">
                  {shorts[selectedShortIndex].description}
                </p>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedShortIndex((prev) =>
                          prev === null ? 0 : (prev - 1 + shorts.length) % shorts.length
                        )
                      }
                      className="px-3.5 py-2 rounded-full border border-white/20 hover:border-white text-xs font-mono text-white transition-colors"
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedShortIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % shorts.length
                        )
                      }
                      className="px-3.5 py-2 rounded-full border border-white/20 hover:border-white text-xs font-mono text-white transition-colors"
                    >
                      Next →
                    </button>
                  </div>

                  <a
                    href={shorts[selectedShortIndex].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--void)] text-xs font-mono font-bold uppercase tracking-wider"
                  >
                    YouTube Shorts ↗
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── ARTICLE READING MODAL OVERLAY ── */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPost(null)}
            className="fixed inset-0 z-[100000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-xl bg-[#0d0e12] border border-white/20 p-6 sm:p-8 shadow-2xl space-y-5 overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-sm flex items-center justify-center transition-all"
              >
                ✕
              </button>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded-md bg-[var(--accent)]/20 border border-[var(--accent)]/40 text-[var(--accent)] text-[10px] font-mono font-bold uppercase">
                    {selectedPost.tag}
                  </span>
                  <span className="text-xs font-mono text-white/50">{selectedPost.date}</span>
                </div>

                <h3 className="text-xl sm:text-3xl font-black text-white uppercase font-display tracking-tight leading-snug">
                  {selectedPost.title}
                </h3>

                <p className="text-xs font-mono text-[var(--accent)]">
                  AUTHOR: {selectedPost.author} • OFFICIAL SUBSTACK PUBLICATION
                </p>
              </div>

              <div className="p-5 rounded-lg bg-white/[0.03] border border-white/10 text-sm font-sans text-white/80 leading-relaxed space-y-2.5">
                <p className="font-medium text-white text-sm sm:text-base">
                  {selectedPost.summary}
                </p>
                <p className="text-xs text-white/50">
                  This article is published on the official NIE IEEE Student Branch Substack journal (<span className="text-[var(--accent)]">nisb.substack.com</span>). Click below to read the complete post with full research notes, diagrams, and reader comments.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-white/10">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-white/20 text-xs font-mono text-white hover:bg-white/10 transition-all uppercase font-bold"
                >
                  Close Reader
                </button>

                <a
                  href={selectedPost.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-white text-black text-xs font-mono font-black uppercase tracking-widest transition-all shadow-xl flex items-center justify-center gap-1.5 hover:scale-105"
                >
                  <span>Read Full Article on Substack</span>
                  <span>↗</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
