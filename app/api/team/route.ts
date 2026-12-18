import { NextRequest, NextResponse } from 'next/server';
import { fetchLiveTeamMembers, TeamMember } from '@/lib/team-feed';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const TEAM_CACHE_TTL_MS = 60 * 1000;
let cachedMembers: TeamMember[] | null = null;
let cachedAt = 0;

export async function GET(request: NextRequest) {
  const forceRefresh = request.nextUrl.searchParams.get('refresh') === 'true';
  const now = Date.now();

  if (!forceRefresh && cachedMembers && now - cachedAt < TEAM_CACHE_TTL_MS) {
    return NextResponse.json(
      { success: true, source: 'memory-cache', updatedAt: new Date(cachedAt).toISOString(), members: cachedMembers },
      { headers: { 'Cache-Control': 'public, s-maxage=60, max-age=0, stale-while-revalidate=0' } }
    );
  }

  try {
    const members = await fetchLiveTeamMembers();
    if (members.length === 0) throw new Error('The Team sheet returned no valid members');

    cachedMembers = members;
    cachedAt = now;
    return NextResponse.json(
      { success: true, source: 'live-sheet', updatedAt: new Date(now).toISOString(), members },
      { headers: { 'Cache-Control': 'public, s-maxage=60, max-age=0, stale-while-revalidate=0' } }
    );
  } catch (error) {
    if (cachedMembers) {
      return NextResponse.json(
        { success: true, source: 'memory-fallback', updatedAt: new Date(cachedAt).toISOString(), members: cachedMembers },
        { headers: { 'Cache-Control': 'public, s-maxage=15, max-age=0, stale-while-revalidate=0' } }
      );
    }

    return NextResponse.json(
      {
        success: false,
        source: 'fallback',
        error: error instanceof Error ? error.message : 'Unable to retrieve the Team sheet',
        members: [],
      },
      { status: 200, headers: { 'Cache-Control': 'public, s-maxage=60, max-age=60' } }
    );
  }
}
