import {
  LIVE_GVIZ_URL,
  sanitizeImageUrl,
} from './events-feed';

export type TeamCategory = 'core' | 'chapter' | 'tech';

export interface TeamMember {
  name: string;
  role: string;
  category: TeamCategory;
  society: string;
  img: string;
  fallback: string;
  linkedin?: string;
  instagram?: string;
}

export const TEAM_SHEET_NAME = 'Team';

type GvizCell = { v?: unknown } | null;

function normalizeHeader(value: unknown) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function firstValue(values: Record<string, string>, aliases: string[]) {
  for (const alias of aliases) {
    const value = values[normalizeHeader(alias)];
    if (value) return value;
  }
  return '';
}

function normalizeCategory(value: string): TeamCategory {
  const category = value.toLowerCase();
  if (category.includes('chapter') || category.includes('society')) return 'chapter';
  if (category.includes('tech')) return 'tech';
  return 'core';
}

function safeExternalUrl(value: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Parses a Google Visualization response for a sheet named "Team".
 * Required headers: Name, Role, Category, Society, Image.
 * Optional headers: Fallback, LinkedIn, Instagram, Active.
 */
export function parseTeamGVizResponse(text: string): TeamMember[] {
  const jsonStart = text.indexOf('{');
  const jsonEnd = text.lastIndexOf('}');
  if (jsonStart === -1 || jsonEnd === -1) return [];

  const data = JSON.parse(text.slice(jsonStart, jsonEnd + 1));
  const headers = (data.table?.cols || []).map((column: { label?: unknown }) =>
    normalizeHeader(column.label)
  );
  const rows = data.table?.rows || [];

  return rows.flatMap((row: { c?: GvizCell[] }) => {
    const values: Record<string, string> = {};
    (row.c || []).forEach((cell, index) => {
      const header = headers[index];
      if (header) values[header] = String(cell?.v || '').trim();
    });

    const active = firstValue(values, ['active', 'published', 'visible']);
    if (['false', 'no', '0', 'inactive'].includes(active.toLowerCase())) return [];

    const name = firstValue(values, ['name', 'full name', 'member name']);
    const role = firstValue(values, ['role', 'position', 'designation']);
    const rawImage = firstValue(values, ['image', 'image url', 'photo', 'photo url', 'drive link']);
    if (!name || !rawImage) return [];

    const society = firstValue(values, ['society', 'team', 'department', 'group']) || 'Executive Board';
    const rawFallback = firstValue(values, ['fallback', 'fallback image', 'backup image']);
    const image = sanitizeImageUrl(rawImage, society);

    return [{
      name,
      role: role || 'NISB Team Member',
      category: normalizeCategory(firstValue(values, ['category', 'type', 'group'])),
      society,
      img: image,
      fallback: rawFallback ? sanitizeImageUrl(rawFallback, society) : image,
      linkedin: safeExternalUrl(firstValue(values, ['linkedin', 'linkedin url'])),
      instagram: safeExternalUrl(firstValue(values, ['instagram', 'instagram url'])),
    }];
  });
}

export async function fetchLiveTeamMembers(sheetName = TEAM_SHEET_NAME): Promise<TeamMember[]> {
  const url = `${LIVE_GVIZ_URL}&sheet=${encodeURIComponent(sheetName)}&_t=${Date.now()}`;
  const response = await fetch(url, {
    cache: 'no-store',
    headers: { 'User-Agent': 'NISB-Website-TeamFeed/1.0' },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch Team sheet: HTTP ${response.status}`);
  }

  return parseTeamGVizResponse(await response.text());
}
