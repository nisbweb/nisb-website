'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  EventItem,
  fetchLiveEvents,
  sanitizeImageUrl,
  sortEventsNewestFirst,
} from '@/lib/events-feed';

// Top 6 Events pre-seeded for instant 0ms initial paint (matching latest Google Sheet updates)
export const INITIAL_TOP_EVENTS: EventItem[] = [
  {
    id: 'evt-0',
    title: 'Release of Jijnasa & Valedictory',
    category: 'NISB',
    date: 'Dec 12, 2026',
    image: '/api/events/poster/1Ycj3XmvxASopm_Dts91m8SNbDegSewoY?v=live-v2',
    venue: 'NIE Admin',
    description: 'Organized by NISB at NIE Admin. Join NISB for hands-on learning, engineering excellence, and networking.',
    regLink: 'https://social.nisb.in',
  },
  {
    id: 'evt-1',
    title: 'Lightroom Basics',
    category: 'NISB',
    date: 'Dec 10, 2026',
    image: '/api/events/poster/1qL5_At8f6J7TblW10RKyrsn90gZR7jz8?v=live-v2',
    venue: 'NIE GJB',
    description: 'Organized by NISB at NIE GJB. Join NISB for hands-on learning, engineering excellence, and networking.',
    regLink: 'https://social.nisb.in',
  },
  {
    id: 'evt-2',
    title: 'Electronika 24.0',
    category: 'NISB',
    date: 'Dec 9, 2026',
    image: '/api/events/poster/1VDWyrBYzA4RhOCDN2T8vfmyzWYE6-097?v=live-v2',
    venue: 'NIE GJB',
    description: 'Organized by NISB at NIE GJB. Join NISB for hands-on learning, engineering excellence, and networking.',
    regLink: 'https://social.nisb.in',
  },
  {
    id: 'evt-3',
    title: 'The Guardrail Challenge',
    category: 'NISB',
    date: 'Dec 9, 2026',
    image: '/api/events/poster/1vIbHkS26XW-5MxagkSWh3Tfugan61wuX?v=live-v2',
    venue: 'NIE North Campus',
    description: 'Organized by NISB at NIE North Campus. Join NISB for hands-on learning, engineering excellence, and networking.',
    regLink: 'https://social.nisb.in',
  },
  {
    id: 'evt-4',
    title: 'ElectroML',
    category: 'NISB',
    date: 'Dec 8, 2026',
    image: '/api/events/poster/1R9a7p0PiZ8Y40eizG4-MIA9_AkzD_c8s?v=live-v2',
    venue: 'NIE GJB',
    description: 'Organized by NISB at NIE GJB. Join NISB for hands-on learning, engineering excellence, and networking.',
    regLink: 'https://social.nisb.in',
  },
  {
    id: 'evt-5',
    title: 'IPL 25.0',
    category: 'NISB',
    date: 'Dec 8, 2026',
    image: '/api/events/poster/1hCwkV1hsPcUDor_C71uumpi2S1iXM8NT?v=live-v2',
    venue: 'NIE North Campus',
    description: 'Organized by NISB at NIE North Campus. Join NISB for hands-on learning, engineering excellence, and networking.',
    regLink: 'https://social.nisb.in',
  },
];

const FALLBACK_POSTER =
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop';

function formatOrganiserLabel(category?: string): string {
  const clean = (category || 'NISB').trim().toUpperCase();
  if (!clean || clean === 'NISB') return 'NISB';
  return clean.startsWith('NISB') ? clean : `NISB ${clean}`;
}

function handlePosterImageError(e: React.SyntheticEvent<HTMLImageElement>) {
  const target = e.currentTarget;
  const src = target.src || '';

  if (src.includes('/api/events/poster/')) {
    const driveId = src.split('/api/events/poster/')[1]?.split('?')[0];
    if (driveId) {
      target.src = `https://lh3.googleusercontent.com/d/${driveId}=w800`;
      return;
    }
  } else if (src.includes('lh3.googleusercontent.com/d/')) {
    const driveId = src.split('lh3.googleusercontent.com/d/')[1]?.split('?')[0]?.replace('=w800', '');
    if (driveId) {
      target.src = `https://drive.google.com/thumbnail?id=${driveId}&sz=w800`;
      return;
    }
  }

  if (target.src !== FALLBACK_POSTER) {
    target.src = FALLBACK_POSTER;
  }
}

const stagePosterVariants: Variants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir * 64,
    scale: 0.94,
    rotateY: dir * -8,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotateY: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: -dir * 64,
    scale: 0.94,
    rotateY: dir * 8,
    transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

function preloadTopEventImages(items: EventItem[], count = 6) {
  if (typeof window === 'undefined') return;
  items.slice(0, count).forEach((evt) => {
    if (!evt.image) return;
    const img = new Image();
    img.src = evt.image;
  });
}

if (typeof window !== 'undefined') {
  preloadTopEventImages(INITIAL_TOP_EVENTS, 6);
}

const SOCIETY_CATEGORIES = ['ALL', 'NISB', 'CS', 'WIE', 'CASS', 'RAS', 'GRSS'];
const SPECIAL_FILTERS = [
  'Industrial Visits',
  'Technical Talks',
  'Workshops',
  'Social Initiatives',
  'Collab Events',
  'Weekly Meetups',
];

export default function CinematicEventsSection() {
  const [events, setEvents] = useState<EventItem[]>(INITIAL_TOP_EVENTS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'slider' | 'grid'>('slider');
  const [selectedPosterEvent, setSelectedPosterEvent] = useState<EventItem | null>(null);
  const [visibleGridLimit, setVisibleGridLimit] = useState(12);
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [modalImageLoaded, setModalImageLoaded] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const stageImgRef = useRef<HTMLImageElement | null>(null);
  const modalImgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setVisibleGridLimit(12);
  }, [activeCategory, searchQuery]);

  const fetchLiveSpreadsheet = async (sheetUrl?: string) => {
    try {
      let freshEvents: EventItem[] = [];

      if (!sheetUrl) {
        try {
          const apiRes = await fetch(`/api/events?t=${Date.now()}`, {
            cache: 'no-store',
          });
          if (apiRes.ok) {
            const data = await apiRes.json();
            if (data.success && Array.isArray(data.events) && data.events.length > 0) {
              freshEvents = data.events;
            }
          }
        } catch (apiErr) {
          console.warn('[Events Feed] API route fetch failed, falling back to direct GViz:', apiErr);
        }
      }

      if (freshEvents.length === 0) {
        freshEvents = await fetchLiveEvents(sheetUrl);
      }

      if (freshEvents.length > 0) {
        const normalized = sortEventsNewestFirst(
          freshEvents.map((evt) => ({
            ...evt,
            image: sanitizeImageUrl(evt.image, evt.category),
          }))
        );
        setEvents(normalized);
        preloadTopEventImages(normalized, 6);
        try {
          localStorage.setItem(
            'nisb_events_cache_v3',
            JSON.stringify({
              data: normalized,
              timestamp: Date.now(),
            })
          );
        } catch {
          // Ignore quota errors
        }
      }
    } catch (err) {
      console.error('Failed to load Google Sheet:', err);
    }
  };

  useEffect(() => {
    try {
      const cachedRaw = localStorage.getItem('nisb_events_cache_v3');
      if (cachedRaw) {
        const parsedCache = JSON.parse(cachedRaw);
        const cachedItems = Array.isArray(parsedCache) ? parsedCache : parsedCache?.data;
        if (Array.isArray(cachedItems) && cachedItems.length > 0) {
          const normalized = sortEventsNewestFirst(
            cachedItems.map((evt) => ({
              ...evt,
              image: sanitizeImageUrl(evt.image, evt.category),
            }))
          );
          setEvents(normalized);
          preloadTopEventImages(normalized, 6);
        }
      }
    } catch {
      // Ignore parse errors
    }

    preloadTopEventImages(INITIAL_TOP_EVENTS, 6);
    fetchLiveSpreadsheet();

    const autoSyncInterval = setInterval(() => {
      fetchLiveSpreadsheet();
    }, 3 * 60 * 1000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchLiveSpreadsheet();
      }
    };

    window.addEventListener('focus', handleVisibilityChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(autoSyncInterval);
      window.removeEventListener('focus', handleVisibilityChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const eventMatchesCategory = (evt: EventItem, cat: string): boolean => {
    if (cat === 'ALL') return true;

    const titleLower = (evt.title || '').toLowerCase();
    const catUpper = (evt.category || '').toUpperCase();
    const descLower = (evt.description || '').toLowerCase();

    if (cat === 'Industrial Visits') {
      if (titleLower.includes('iot and industry 4.0')) return false;
      return (
        titleLower.includes('visit') ||
        titleLower.includes('tour') ||
        titleLower.includes('isro') ||
        titleLower.includes('iisc') ||
        titleLower.includes('vssc') ||
        titleLower.includes('nigst') ||
        titleLower.includes('ksrsac') ||
        titleLower.includes('ksndmc') ||
        titleLower.includes('surathkal') ||
        titleLower.includes('at&s') ||
        catUpper.includes('VISIT') ||
        descLower.includes('industrial visit') ||
        descLower.includes('technical tour')
      );
    }

    if (cat === 'Technical Talks') {
      return (
        titleLower.includes('iot and industry 4.0') ||
        titleLower.includes('talk') ||
        titleLower.includes('webinar') ||
        titleLower.includes('seminar') ||
        titleLower.includes('lecture') ||
        titleLower.includes('keynote') ||
        titleLower.includes('session') ||
        descLower.includes('technical talk') ||
        descLower.includes('expert lecture')
      );
    }

    if (cat === 'Workshops') {
      return (
        titleLower.includes('fluxon') ||
        titleLower.includes('bootcamp') ||
        titleLower.includes('workshop') ||
        titleLower.includes('codelabs') ||
        titleLower.includes('hands-on') ||
        catUpper.includes('WORKSHOP') ||
        descLower.includes('workshop') ||
        descLower.includes('bootcamp')
      );
    }

    if (cat === 'Social Initiatives') {
      return (
        titleLower.includes('vigyaan') ||
        titleLower.includes('vatsalya') ||
        titleLower.includes('satellites') ||
        titleLower.includes('blood') ||
        titleLower.includes('social') ||
        titleLower.includes('ashram') ||
        titleLower.includes('divya deepa') ||
        titleLower.includes('literacy') ||
        titleLower.includes('outreach') ||
        titleLower.includes('charity') ||
        catUpper.includes('SOCIAL') ||
        descLower.includes('social initiative')
      );
    }

    if (cat === 'Weekly Meetups') {
      return (
        titleLower.includes('meetup') ||
        titleLower.includes('weekly') ||
        titleLower.includes('sync') ||
        titleLower.includes('peer') ||
        titleLower.includes('focus group') ||
        titleLower.includes('sfg') ||
        titleLower.includes('hfg') ||
        descLower.includes('weekly meetup')
      );
    }

    if (cat === 'Collab Events') {
      return (
        catUpper.includes('+') ||
        catUpper.includes('&') ||
        catUpper.includes('COLLAB') ||
        titleLower.includes('jointly') ||
        titleLower.includes('collab') ||
        (catUpper.includes('CS') && catUpper.includes('CASS')) ||
        (catUpper.includes('GRSS') && catUpper.includes('WIE'))
      );
    }

    if (catUpper === cat.toUpperCase()) return true;
    if (catUpper.includes(cat.toUpperCase())) return true;
    return false;
  };

  const filteredEvents = events.filter((evt) => {
    const matchesCat = eventMatchesCategory(evt, activeCategory);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === '' ||
      evt.title.toLowerCase().includes(q) ||
      evt.category.toLowerCase().includes(q) ||
      (evt.venue && evt.venue.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  const safeIndex =
    filteredEvents.length > 0 ? Math.min(currentIndex, filteredEvents.length - 1) : 0;
  const currentEvent = filteredEvents[safeIndex];
  // Never wrap backward from newest (index 0) into 2023 archive events
  const prevEvent = safeIndex > 0 ? filteredEvents[safeIndex - 1] : null;
  const nextEvent =
    safeIndex < filteredEvents.length - 1 ? filteredEvents[safeIndex + 1] : null;

  const currentImgKey = currentEvent ? `${currentEvent.id}:${currentEvent.image}` : '';
  const isStageImgLoaded = currentImgKey ? Boolean(loadedMap[currentImgKey]) : false;

  // Handle cached stage image already complete on mount/update
  useEffect(() => {
    if (stageImgRef.current?.complete && stageImgRef.current.naturalWidth > 0 && currentImgKey) {
      setLoadedMap((prev) => (prev[currentImgKey] ? prev : { ...prev, [currentImgKey]: true }));
    }
  }, [currentImgKey]);

  // Handle modal image load state cleanly even when cached
  useEffect(() => {
    if (!selectedPosterEvent) {
      setModalImageLoaded(false);
      return;
    }
    if (modalImgRef.current?.complete && modalImgRef.current.naturalWidth > 0) {
      setModalImageLoaded(true);
    } else {
      setModalImageLoaded(false);
    }
  }, [selectedPosterEvent]);

  const jumpToIndex = useCallback(
    (targetIdx: number) => {
      if (filteredEvents.length === 0) return;
      const clamped = Math.max(0, Math.min(targetIdx, filteredEvents.length - 1));
      setSlideDirection(clamped >= safeIndex ? 1 : -1);
      setCurrentIndex(clamped);
    },
    [filteredEvents.length, safeIndex]
  );

  const handleNext = useCallback(() => {
    if (filteredEvents.length === 0) return;
    setSlideDirection(1);
    setCurrentIndex((prev) => Math.min(filteredEvents.length - 1, prev + 1));
  }, [filteredEvents.length]);

  const handlePrev = useCallback(() => {
    if (filteredEvents.length === 0) return;
    setSlideDirection(-1);
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, [filteredEvents.length]);

  // Escape closes lightbox
  useEffect(() => {
    if (!selectedPosterEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPosterEvent(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPosterEvent]);

  // Clamped chronological filmstrip window (never wraps index 0 backward into 2023 events)
  const filmstripItems = (() => {
    const count = Math.min(9, filteredEvents.length);
    if (count === 0) return [];
    const half = Math.floor(count / 2);
    const start = Math.max(0, Math.min(safeIndex - half, filteredEvents.length - count));
    return filteredEvents.slice(start, start + count).map((evt, pos) => ({
      evt,
      index: start + pos,
      pos,
    }));
  })();
  const activeFilmstripPos = filmstripItems.findIndex((item) => item.index === safeIndex);

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 9 });
  };

  return (
    <section
      id="events"
      className="premium-section pt-12 pb-24 bg-[var(--void)] text-[var(--star-white)] relative overflow-hidden border-b border-white/10"
    >
      {/* Subtle architectural vertical grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px)',
          backgroundSize: '120px 100%',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[88rem] mx-auto space-y-8 px-4 md:px-12 relative z-10">
        {/* ── 1. EDITORIAL HEADER + STAGE/ARCHIVE TOGGLE ── */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-white/15">
          <div className="space-y-2">

            <h2 className="text-4xl md:text-6xl font-bold uppercase font-display tracking-tight text-[var(--star-white)] leading-none">
              NISB{' '}
              <span className="kinetic-stroke-fill cursor-default">EVENTS FEED</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            {/* Compact Inline Search */}
            <div className="relative flex-1 md:w-60">
              <input
                type="text"
                placeholder="Search title, venue..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentIndex(0);
                }}
                className="w-full pl-8 pr-3 py-2 rounded-full bg-white/[0.03] border border-white/15 text-xs font-mono text-white placeholder-white/40 focus:outline-none focus:border-[var(--accent)] transition-colors"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-white/40 pointer-events-none">
                /
              </span>
            </div>

            {/* Stage vs Grid View Toggle */}
            <div className="flex rounded-full bg-white/[0.04] border border-white/15 p-1 shrink-0">
              <button
                onClick={() => setViewMode('slider')}
                className={`px-4 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider transition-all ${viewMode === 'slider'
                  ? 'bg-[var(--accent)] text-[var(--void)] shadow-md'
                  : 'text-white/60 hover:text-white'
                  }`}
              >
                Stage
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider transition-all ${viewMode === 'grid'
                  ? 'bg-[var(--accent)] text-[var(--void)] shadow-md'
                  : 'text-white/60 hover:text-white'
                  }`}
              >
                Archive
              </button>
            </div>
          </div>
        </div>

        {/* ── 2. SLEEK ARCHITECTURAL INDEX BAR (SOCIETY TABS + TRACK SELECT) ── */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-white/10">
          {/* Primary Society Switcher */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {SOCIETY_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setCurrentIndex(0);
                  }}
                  className={`relative px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors ${active ? 'text-[var(--void)] font-bold' : 'text-white/65 hover:text-white'
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="eventsActiveTab"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--star-white)] -z-10"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Secondary Track Filters (Minimal Text Rail) */}
          <div className="flex items-center gap-3 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/35 shrink-0">
              TRACKS:
            </span>
            {SPECIAL_FILTERS.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(active ? 'ALL' : cat);
                    setCurrentIndex(0);
                  }}
                  className={`shrink-0 text-[11px] font-mono transition-colors pb-0.5 border-b ${active
                    ? 'text-[var(--accent)] border-[var(--accent)] font-bold'
                    : 'text-white/50 border-transparent hover:text-white/90'
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 3. MODE 1: 3D POSTER EXHIBITION STAGE + FILMSTRIP ── */}
        {viewMode === 'slider' && (
          <div className="space-y-8">
            {filteredEvents.length === 0 ? (
              <div className="py-24 text-center border border-white/10 bg-white/[0.02]">
                <p className="text-sm font-mono text-white/60">
                  No events match this filter. Try clearing the search or switching to ALL.
                </p>
              </div>
            ) : (
              currentEvent && (
                <>
                  {/* Main Split Exhibition: Left 3D Fanned Poster Deck (7 cols) + Right Editorial Spec Sheet (5 cols) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* LEFT (7 cols): 3D FANNED POSTER DECK */}
                    <div
                      onPointerMove={handleStagePointerMove}
                      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
                      className="lg:col-span-7 relative min-h-[440px] sm:min-h-[540px] flex items-center justify-center select-none overflow-hidden py-4"
                      style={{ perspective: 1300 }}
                    >
                      {/* Ambient Color Halo Drawn From Active Poster */}
                      <div
                        className="pointer-events-none absolute inset-12 rounded-full blur-[90px] opacity-35 transition-all duration-700"
                        style={{
                          backgroundImage: `url(${currentEvent.image})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                        }}
                      />

                      {/* Left Peeking Poster Card (Click to Prev) */}
                      {prevEvent && filteredEvents.length > 2 && (
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label={`Previous event: ${prevEvent.title}`}
                          className="hidden sm:block absolute left-2 xl:left-6 w-[210px] xl:w-[245px] aspect-[3/4] rounded-xl overflow-hidden border border-white/15 bg-black/70 opacity-40 hover:opacity-75 transition-all duration-300 shadow-2xl cursor-pointer group/peekL"
                          style={{
                            transform: 'translateX(-14%) scale(0.84) rotateY(18deg)',
                          }}
                        >
                          <img
                            src={prevEvent.image}
                            alt={prevEvent.title}
                            referrerPolicy="no-referrer"
                            onError={handlePosterImageError}
                            className="w-full h-full object-cover brightness-75 group-hover/peekL:brightness-100 transition-all"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40" />
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/80 border border-white/25 text-white flex items-center justify-center text-xs font-mono opacity-0 group-hover/peekL:opacity-100 transition-opacity">
                            ←
                          </span>
                        </button>
                      )}

                      {/* Right Peeking Poster Card (Click to Next) */}
                      {nextEvent && (
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label={`Next event: ${nextEvent.title}`}
                          className="hidden sm:block absolute right-2 xl:right-6 w-[210px] xl:w-[245px] aspect-[3/4] rounded-xl overflow-hidden border border-white/15 bg-black/70 opacity-40 hover:opacity-75 transition-all duration-300 shadow-2xl cursor-pointer group/peekR"
                          style={{
                            transform: 'translateX(14%) scale(0.84) rotateY(-18deg)',
                          }}
                        >
                          <img
                            src={nextEvent.image}
                            alt={nextEvent.title}
                            referrerPolicy="no-referrer"
                            onError={handlePosterImageError}
                            className="w-full h-full object-cover brightness-75 group-hover/peekR:brightness-100 transition-all"
                          />
                          <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-transparent to-black/40" />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/80 border border-white/25 text-white flex items-center justify-center text-xs font-mono opacity-0 group-hover/peekR:opacity-100 transition-opacity">
                            →
                          </span>
                        </button>
                      )}

                      {/* CENTER HERO POSTER WITH 3D TILT */}
                      <AnimatePresence mode="wait" custom={slideDirection}>
                        <motion.div
                          key={currentImgKey}
                          custom={slideDirection}
                          variants={stagePosterVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          onClick={() => setSelectedPosterEvent(currentEvent)}
                          className="relative z-20 cursor-pointer group/centerPoster"
                          style={{
                            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                            transition: 'transform 180ms ease-out',
                            transformStyle: 'preserve-3d',
                          }}
                          title="Click to inspect full poster"
                        >
                          <div className="relative w-[290px] sm:w-[340px] md:w-[370px] min-h-[390px] sm:min-h-[470px] max-h-[510px] flex items-center justify-center rounded-2xl p-2 bg-[#040812]/90 border border-white/20 group-hover/centerPoster:border-[var(--accent)]/60 shadow-[0_30px_80px_rgba(0,0,0,0.95)] transition-colors overflow-hidden">
                            {!isStageImgLoaded && (
                              <div className="absolute inset-2 rounded-xl bg-white/[0.04] animate-pulse flex flex-col items-center justify-center gap-3 z-10">
                                <div className="w-8 h-8 rounded-full border-2 border-[var(--accent)]/30 border-t-[var(--accent)] animate-spin" />
                                <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase">
                                  Loading Poster...
                                </span>
                              </div>
                            )}

                            <img
                              ref={stageImgRef}
                              src={currentEvent.image}
                              alt={currentEvent.title}
                              loading="eager"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              onLoad={() =>
                                setLoadedMap((prev) => ({ ...prev, [currentImgKey]: true }))
                              }
                              onError={handlePosterImageError}
                              className={`max-h-[490px] w-auto max-w-full object-contain rounded-xl transition-all duration-300 group-hover/centerPoster:scale-[1.015] ${isStageImgLoaded ? 'opacity-100' : 'opacity-0'
                                }`}
                            />

                            {/* Bottom-Right Expand Tag */}
                            <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-black/85 border border-white/20 text-[10px] font-mono font-bold text-white opacity-0 group-hover/centerPoster:opacity-100 transition-opacity flex items-center gap-1.5 z-20">
                              <span>EXPAND</span>
                              <span className="text-[var(--accent)]">⤢</span>
                            </div>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* RIGHT (5 cols): ARCHITECTURAL EDITORIAL SPEC SHEET (NO BOXED CARD CLUTTER) */}
                    <div className="lg:col-span-5 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-2 lg:pl-10">
                      {/* Top Index Number + Date Stamp */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-[var(--accent)] font-bold block">
                            {formatOrganiserLabel(currentEvent.category)}
                          </span>
                          <span className="text-sm font-mono text-white/80 font-semibold block">
                            {currentEvent.date}
                          </span>
                        </div>

                        <div className="text-right leading-none select-none">
                          <span className="text-4xl sm:text-5xl font-extrabold font-syne text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.45)]">
                            {String(safeIndex + 1).padStart(2, '0')}
                          </span>

                        </div>
                      </div>

                      {/* Event Headline + Editorial Subtitle */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentEvent.id + currentEvent.title}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25 }}
                          className="space-y-4"
                        >
                          <h3 className="text-3xl sm:text-4xl font-bold uppercase font-display tracking-tight text-white leading-[1.06]">
                            {currentEvent.title}
                          </h3>
                          <p className="text-base sm:text-lg font-serif italic text-white/75 leading-snug">
                            {currentEvent.description}
                          </p>
                        </motion.div>
                      </AnimatePresence>

                      {/* Hairline Spec Table (Replaces Boxed Rectangles) */}
                      <div className="border-t border-white/15 divide-y divide-white/10 font-mono text-xs">
                        <div className="py-3 flex items-center justify-between gap-4">
                          <span className="text-[10px] uppercase tracking-[0.22em] text-white/45">
                            ORGANISER
                          </span>
                          <span className="font-bold text-white">
                            {formatOrganiserLabel(currentEvent.category)}
                          </span>
                        </div>
                        <div className="py-3 flex items-center justify-between gap-4">
                          <span className="text-[10px] uppercase tracking-[0.22em] text-white/45">
                            VENUE
                          </span>
                          <span className="font-bold text-white">
                            {currentEvent.venue || 'NIE Mysuru'}
                          </span>
                        </div>
                        <div className="py-3 flex items-center justify-between gap-4">
                          <span className="text-[10px] uppercase tracking-[0.22em] text-white/45">
                            CHAPTER HUB
                          </span>
                          <span className="text-[var(--accent)] font-bold">
                            IEEE NIE MYSURU
                          </span>
                        </div>
                      </div>

                      {/* Clean Action Row */}
                      <div className="flex items-center justify-between gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setSelectedPosterEvent(currentEvent)}
                          className="px-5 py-2.5 rounded-full border border-white/25 hover:border-[var(--accent)] bg-white/[0.04] hover:bg-[var(--accent)]/15 text-xs font-mono font-bold uppercase tracking-wider text-white transition-all flex items-center gap-2"
                        >
                          <span>Full Poster</span>
                          <span className="text-[var(--accent)]">⤢</span>
                        </button>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={handlePrev}
                            disabled={safeIndex === 0}
                            className="w-10 h-10 rounded-full border border-white/20 hover:border-white text-white flex items-center justify-center text-sm transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                            title="Previous Event"
                          >
                            ←
                          </button>
                          <button
                            type="button"
                            onClick={handleNext}
                            disabled={safeIndex >= filteredEvents.length - 1}
                            className="w-10 h-10 rounded-full bg-[var(--accent)] hover:opacity-90 text-[var(--void)] font-bold flex items-center justify-center text-sm transition-all shadow-[0_0_20px_var(--accent-glow)] disabled:opacity-30 disabled:cursor-not-allowed"
                            title="Next Event"
                          >
                            →
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* INTERACTIVE MINI-POSTER FILMSTRIP SCRUBBER */}
                  {filmstripItems.length > 1 && (
                    <div className="pt-6 border-t border-white/10">
                      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mb-3 text-[10px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.25em] text-white/45">
                        <span>FILMSTRIP SCRUBBER</span>
                        <span>CLICK ANY FRAME TO JUMP</span>
                      </div>
                      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-2.5 sm:gap-3">
                        {filmstripItems.map(({ evt, index, pos }) => {
                          const isCurrent = index === safeIndex;
                          const totalSlots = filmstripItems.length;
                          const centerPos = activeFilmstripPos === -1 ? Math.floor(totalSlots / 2) : activeFilmstripPos;
                          const smStart = Math.max(0, Math.min(centerPos - 2, Math.max(0, totalSlots - 5)));
                          const mdStart = Math.max(0, Math.min(centerPos - 3, Math.max(0, totalSlots - 7)));
                          const inSm = pos >= smStart && pos < smStart + 5;
                          const inMd = pos >= mdStart && pos < mdStart + 7;
                          const responsiveVisibility = [
                            !inSm ? 'sm:hidden' : 'sm:block',
                            !inMd ? 'md:hidden' : 'md:block',
                          ].join(' ');
                          return (
                            <button
                              key={`${evt.id}-${index}`}
                              type="button"
                              onClick={() => jumpToIndex(index)}
                              className={`group/thumb relative rounded-lg overflow-hidden border text-left transition-all duration-300 ${responsiveVisibility} ${isCurrent
                                ? 'border-[var(--accent)] ring-1 ring-[var(--accent)] scale-[1.03] shadow-[0_0_20px_var(--accent-glow)]'
                                : 'border-white/10 opacity-55 hover:opacity-100 hover:border-white/35'
                                }`}
                            >
                              <div className="aspect-[4/3] bg-black/70 overflow-hidden">
                                <img
                                  src={evt.image}
                                  alt={evt.title}
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  onError={handlePosterImageError}
                                  className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-300"
                                />
                              </div>
                              <div className="p-2 bg-[#040812]">
                                <span className="text-[9px] font-mono text-[var(--accent)] block truncate">
                                  {evt.date}
                                </span>
                                <span className="text-[10px] font-display font-bold text-white block truncate">
                                  {evt.title}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )
            )}
          </div>
        )}

        {/* ── 4. MODE 2: PORTRAIT ARCHIVE GALLERY GRID (UNCROPPED 4:5 POSTERS) ── */}
        {viewMode === 'grid' && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredEvents.slice(0, visibleGridLimit).map((evt, idx) => (
                <div
                  key={`${evt.id}-${idx}`}
                  onClick={() => setSelectedPosterEvent(evt)}
                  className="group relative rounded-xl bg-[#050914] border border-white/10 hover:border-[var(--accent)]/60 overflow-hidden transition-all duration-300 flex flex-col justify-between cursor-pointer"
                >
                  <div className="relative aspect-[4/5] bg-black/80 overflow-hidden border-b border-white/10">
                    <img
                      src={evt.image}
                      alt={evt.title}
                      loading={idx < 8 ? 'eager' : 'lazy'}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={handlePosterImageError}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-black/30 opacity-80" />
                    <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/75 border border-white/15 text-[9px] font-mono font-bold text-[var(--accent)] uppercase">
                      {evt.category}
                    </div>
                    {evt.venue && (
                      <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/75 text-[9px] font-mono text-white/80">
                        {evt.venue}
                      </div>
                    )}
                  </div>

                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-[var(--accent)] font-bold block">
                        {evt.date}
                      </span>
                      <h4 className="text-base font-bold font-display text-white tracking-tight group-hover:text-[var(--accent)] transition-colors leading-snug mt-0.5 line-clamp-2">
                        {evt.title}
                      </h4>
                    </div>

                    <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/50 group-hover:text-white transition-colors">
                      <span>Inspect Poster</span>
                      <span className="text-[var(--accent)]">⤢</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {visibleGridLimit < filteredEvents.length && (
              <div className="flex flex-col items-center justify-center pt-4 gap-2">
                <button
                  onClick={() => setVisibleGridLimit((prev) => prev + 12)}
                  className="px-7 py-3 rounded-full bg-[var(--accent)] text-[var(--void)] text-xs font-mono font-bold uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_0_20px_var(--accent-glow)] flex items-center gap-2"
                >
                  <span>Load More</span>
                  <span>+{Math.min(12, filteredEvents.length - visibleGridLimit)}</span>
                </button>
                <span className="text-[11px] font-mono text-white/45">
                  Showing {Math.min(visibleGridLimit, filteredEvents.length)} of {filteredEvents.length} events
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── 5. FULL EVENT POSTER LIGHTBOX MODAL ── */}
      <AnimatePresence>
        {selectedPosterEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPosterEvent(null)}
            className="fixed inset-0 z-[100000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[90vh] w-full rounded-2xl bg-[#070b14] border border-white/20 p-6 md:p-8 shadow-2xl overflow-y-auto flex flex-col lg:flex-row gap-8 items-center"
            >
              <button
                onClick={() => setSelectedPosterEvent(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono text-base flex items-center justify-center transition-colors"
                title="Close Poster Card"
              >
                ✕
              </button>

              <div className="w-full lg:w-1/2 min-h-[340px] sm:min-h-[440px] flex items-center justify-center bg-black/80 rounded-xl p-3 border border-white/10 overflow-hidden max-h-[70vh] relative">
                {!modalImageLoaded && (
                  <div className="absolute inset-3 rounded-lg bg-white/[0.04] animate-pulse flex flex-col items-center justify-center gap-3">
                    <div className="w-8 h-8 rounded-full border-2 border-[var(--accent)]/30 border-t-[var(--accent)] animate-spin" />
                    <span className="text-[10px] font-mono text-white/50 tracking-wider">
                      Loading Full Poster...
                    </span>
                  </div>
                )}
                <img
                  ref={modalImgRef}
                  src={selectedPosterEvent.image}
                  alt={selectedPosterEvent.title}
                  referrerPolicy="no-referrer"
                  onLoad={() => setModalImageLoaded(true)}
                  onError={handlePosterImageError}
                  className={`max-h-[65vh] w-auto object-contain rounded-lg shadow-2xl transition-opacity duration-300 ${modalImageLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                />
              </div>

              <div className="w-full lg:w-1/2 space-y-5 text-left flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-[var(--accent)]/15 border border-[var(--accent)]/40 text-[var(--accent)] text-[10px] font-mono font-bold uppercase">
                      {formatOrganiserLabel(selectedPosterEvent.category)}
                    </span>
                    {selectedPosterEvent.venue && (
                      <span className="text-xs font-mono text-white/60">
                        {selectedPosterEvent.venue}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold uppercase text-white font-display leading-tight tracking-tight">
                    {selectedPosterEvent.title}
                  </h3>

                  <p className="text-xs font-mono text-[var(--accent)] font-bold">
                    {selectedPosterEvent.date}
                  </p>

                  <p className="text-base font-serif italic text-white/80 leading-relaxed pt-2 border-t border-white/10">
                    {selectedPosterEvent.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <a
                    href={selectedPosterEvent.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-bold transition-colors text-center"
                  >
                    Open Original ↗
                  </a>
                  <button
                    onClick={() => setSelectedPosterEvent(null)}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[var(--accent)] text-[var(--void)] text-xs font-mono font-bold uppercase hover:opacity-90 transition-opacity"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
