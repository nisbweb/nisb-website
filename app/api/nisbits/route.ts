import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export interface NisbitShort {
  id: string;
  episode: string;
  title: string;
  description: string;
  published: string;
  url: string;
  thumbnail: string;
}

const NISBITS_PLAYLIST_ID = 'PLVDx7sfjQxUE';
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?playlist_id=${NISBITS_PLAYLIST_ID}`;
const CACHE_TTL_MS = 15 * 60 * 1000;

let cachedShorts: NisbitShort[] | null = null;
let cachedAt = 0;

function decodeXmlEntities(str: string): string {
  return str
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function parseNisbitEntry(rawEntry: string, idx: number): NisbitShort | null {
  const id = rawEntry.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1]?.trim();
  const rawTitle = rawEntry.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim();
  if (!id || !rawTitle) return null;

  const decodedTitle = decodeXmlEntities(rawTitle);
  const epMatch = decodedTitle.match(/NISBits\s*[-–]?\s*(\d+)\s*\|\s*(.+)/i);
  const episode = epMatch ? `BIT #${epMatch[1].padStart(2, '0')}` : `BIT #${String(idx + 1).padStart(2, '0')}`;
  const cleanTitle = (epMatch ? epMatch[2] : decodedTitle)
    .replace(/\s*\|\s*#shorts/gi, '')
    .replace(/#shorts/gi, '')
    .trim();

  const rawDesc = rawEntry.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] || '';
  const cleanDesc = decodeXmlEntities(rawDesc)
    .replace(/#[\w-]+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 220);

  const publishedIso = rawEntry.match(/<published>(.*?)<\/published>/)?.[1]?.trim() || '';
  let published = '2026';
  if (publishedIso) {
    const d = new Date(publishedIso);
    if (!isNaN(d.getTime())) {
      published = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  }

  return {
    id,
    episode,
    title: cleanTitle,
    description: cleanDesc || '60-second engineering & technology breakdown by NIE IEEE Student Branch.',
    published,
    url: `https://www.youtube.com/shorts/${id}`,
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  };
}

export async function GET() {
  const now = Date.now();
  if (cachedShorts && now - cachedAt < CACHE_TTL_MS) {
    return NextResponse.json(
      { success: true, source: 'memory-cache', shorts: cachedShorts },
      { headers: { 'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=1800' } }
    );
  }

  try {
    const res = await fetch(FEED_URL, {
      cache: 'no-store',
      headers: { 'User-Agent': 'NISB-Website-NISBits/1.0' },
    });
    if (!res.ok) throw new Error(`YouTube RSS HTTP ${res.status}`);

    const xml = await res.text();
    const rawEntries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => m[1]);
    const parsed = rawEntries
      .map((entry, idx) => parseNisbitEntry(entry, idx))
      .filter((item): item is NisbitShort => item !== null);

    if (parsed.length > 0) {
      cachedShorts = parsed;
      cachedAt = now;
      return NextResponse.json(
        { success: true, source: 'youtube-rss', shorts: parsed },
        { headers: { 'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=1800' } }
      );
    }
  } catch (err) {
    console.warn('[API /api/nisbits] RSS fetch failed:', err);
  }

  if (cachedShorts) {
    return NextResponse.json({ success: true, source: 'memory-fallback', shorts: cachedShorts });
  }

  return NextResponse.json({ success: false, shorts: [] }, { status: 502 });
}
