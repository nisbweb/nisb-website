import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// A Google Drive file can be replaced without its file ID changing. Keep this
// deliberately short so a replaced poster reaches visitors without a deploy.
const POSTER_CACHE_TTL_MS = 60 * 1000;
const memoryCache = new Map<string, {
  buffer: Buffer;
  contentType: string;
  expiresAt: number;
}>();

function imageResponse(
  buffer: Buffer,
  contentType: string,
  source: 'memory' | 'network'
) {
  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      'Content-Type': contentType,
      // Do not use immutable here: the Drive asset may be updated in place.
      'Cache-Control': 'public, max-age=60, s-maxage=60, stale-while-revalidate=0',
      'X-NISB-Poster-Source': source,
    },
  });
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (!id || typeof id !== 'string') {
    return new NextResponse('Missing event poster id', { status: 400 });
  }

  // Sanitize ID to prevent directory traversal
  const cleanId = id.replace(/[^a-zA-Z0-9_-]/g, '');
  if (!cleanId) {
    return new NextResponse('Invalid event poster id', { status: 400 });
  }

  const now = Date.now();
  const requestedVersion = request.nextUrl.searchParams.get('v') || 'current';
  const cacheKey = `${cleanId}:${requestedVersion}`;
  const cached = memoryCache.get(cacheKey);

  // 1. Short-lived in-memory cache. The old implementation also consulted a
  // disk cache baked into deployments, which could serve an obsolete image.
  if (cached && cached.expiresAt > now) {
    return imageResponse(cached.buffer, cached.contentType, 'memory');
  }

  memoryCache.delete(cacheKey);

  // 2. Fetch a fresh Drive thumbnail. The changing cache token prevents a
  // Google CDN response for a replaced file from lingering indefinitely.
  const upstreamVersion = encodeURIComponent(
    `${requestedVersion}-${Math.floor(now / POSTER_CACHE_TTL_MS)}`
  );
  const candidateUrls = [
    `https://drive.google.com/thumbnail?id=${cleanId}&sz=w800&v=${upstreamVersion}`,
    `https://lh3.googleusercontent.com/d/${cleanId}=w800?v=${upstreamVersion}`,
    `https://lh3.googleusercontent.com/d/${cleanId}?v=${upstreamVersion}`,
  ];

  for (const url of candidateUrls) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      const res = await fetch(url, {
        cache: 'no-store',
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (res.ok) {
        const contentType = res.headers.get('content-type') || 'image/jpeg';
        if (contentType.includes('image') || contentType.includes('application/octet-stream')) {
          const arrayBuf = await res.arrayBuffer();
          const buffer = Buffer.from(arrayBuf);

          if (buffer.length > 500) {
            memoryCache.set(cacheKey, {
              buffer,
              contentType,
              expiresAt: now + POSTER_CACHE_TTL_MS,
            });

            return imageResponse(buffer, contentType, 'network');
          }
        }
      }
    } catch {
      // Try next candidate URL
    }
  }

  // 3. Graceful themed fallback if Google Drive fails or rate-limits
  return NextResponse.redirect(
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop',
    {
      status: 307,
      headers: { 'Cache-Control': 'no-store' },
    }
  );
}
