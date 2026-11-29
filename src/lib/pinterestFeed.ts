import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_PINTEREST_HANDLE,
  DEFAULT_PINTEREST_PINS,
} from '../data/defaultPinterestPins';
import type { PinterestPin } from '../types/pinterest';

const CACHE_PREFIX = 'lekzy_pinterest_feed_v1_';
const CACHE_TTL_MS = 15 * 60 * 1000;

interface Rss2JsonItem {
  title?: string;
  pubDate?: string;
  link?: string;
  guid?: string;
  description?: string;
  content?: string;
}

interface Rss2JsonResponse {
  status?: string;
  items?: Rss2JsonItem[];
}

export function extractPinterestHandle(pinterestUrl?: string): string {
  if (!pinterestUrl) return DEFAULT_PINTEREST_HANDLE;
  try {
    const parsed = new URL(pinterestUrl.trim());
    const segments = parsed.pathname.split('/').filter(Boolean);
    if (segments.length > 0) {
      return `@${segments[0]}`;
    }
  } catch {
    // ignore invalid URL
  }
  return DEFAULT_PINTEREST_HANDLE;
}

export function buildPinterestRssUrl(pinterestUrl?: string): string | null {
  const raw = (pinterestUrl || '').trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
    if (!parsed.hostname.toLowerCase().includes('pinterest.')) return null;
    const segments = parsed.pathname.split('/').filter(Boolean);
    if (segments.length === 0) return null;
    if (segments.length === 1) {
      return `https://www.pinterest.com/${segments[0]}/feed.rss`;
    }
    return `https://www.pinterest.com/${segments[0]}/${segments[1]}.rss`;
  } catch {
    return null;
  }
}

function cleanPinTitle(rawTitle: string): string {
  const firstLine = rawTitle.split('\n')[0]?.trim() || '';
  const withoutHashtags = firstLine.replace(/#\w+/g, '').replace(/[.\-|—]+$/g, '').trim();
  if (!withoutHashtags) return 'Creative Graphic Design';
  if (withoutHashtags.length <= 72) return withoutHashtags;
  return `${withoutHashtags.slice(0, 69).replace(/\s+\S*$/, '')}...`;
}

function cleanCaptionText(rawHtmlOrText: string): string {
  return rawHtmlOrText
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractPinImage(item: Rss2JsonItem): { highRes: string; fallback: string } {
  const html = item.description || item.content || '';
  const match = html.match(/src=["']([^"']+)["']/i);
  const rawUrl = match?.[1] || '';
  if (!rawUrl) return { highRes: '', fallback: '' };
  return {
    highRes: rawUrl.replace('/236x/', '/736x/'),
    fallback: rawUrl,
  };
}

function isDefaultProfileUrl(pinterestUrl?: string): boolean {
  const handle = extractPinterestHandle(pinterestUrl).toLowerCase();
  return handle === DEFAULT_PINTEREST_HANDLE.toLowerCase();
}

function parseRssItems(items: Rss2JsonItem[]): PinterestPin[] {
  const parsed: PinterestPin[] = [];
  for (const item of items) {
    const { highRes, fallback } = extractPinImage(item);
    if (!highRes) continue;
    const link = (item.link || item.guid || '').trim();
    const id = link.replace(/\/+$/, '').split('/').pop() || `pin_${parsed.length + 1}`;
    const rawTitle = (item.title || '').trim();
    const descClean = cleanCaptionText(item.description || '');
    const caption = rawTitle || descClean || 'Graphic design showcase on Pinterest.';
    parsed.push({
      id,
      title: cleanPinTitle(rawTitle || descClean),
      fullCaption: caption,
      pinUrl: link || 'https://www.pinterest.com/Lekzy_a_graphics/',
      imageUrl: highRes,
      fallbackImageUrl: fallback,
      publishedAt: item.pubDate || '',
    });
  }
  return parsed;
}

function mergePins(livePins: PinterestPin[], fallbackPins: PinterestPin[]): PinterestPin[] {
  const seen = new Set<string>();
  const merged: PinterestPin[] = [];
  for (const pin of [...livePins, ...fallbackPins]) {
    if (!pin.imageUrl || seen.has(pin.id)) continue;
    seen.add(pin.id);
    merged.push(pin);
  }
  return merged;
}

export async function fetchPinterestPins(
  pinterestUrl?: string,
  forceRefresh = false
): Promise<{ pins: PinterestPin[]; isLive: boolean }> {
  const isDefault = isDefaultProfileUrl(pinterestUrl);
  const rssUrl = buildPinterestRssUrl(pinterestUrl);
  if (!rssUrl) {
    return {
      pins: isDefault ? DEFAULT_PINTEREST_PINS : [],
      isLive: false,
    };
  }

  const cacheKey = `${CACHE_PREFIX}${rssUrl}`;
  if (!forceRefresh) {
    try {
      const cachedRaw = sessionStorage.getItem(cacheKey);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw) as { ts: number; pins: PinterestPin[] };
        if (Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.pins) && cached.pins.length > 0) {
          return {
            pins: isDefault ? mergePins(cached.pins, DEFAULT_PINTEREST_PINS) : cached.pins,
            isLive: true,
          };
        }
      }
    } catch {
      // ignore storage access issues
    }
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 6500);

  try {
    const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
    const response = await fetch(endpoint, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = (await response.json()) as Rss2JsonResponse;
    if (payload.status !== 'ok' || !Array.isArray(payload.items)) {
      throw new Error('Invalid Pinterest RSS response');
    }

    const livePins = parseRssItems(payload.items);
    if (livePins.length > 0) {
      try {
        sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), pins: livePins }));
      } catch {
        // ignore storage quota errors
      }
      return {
        pins: isDefault ? mergePins(livePins, DEFAULT_PINTEREST_PINS) : livePins,
        isLive: true,
      };
    }
  } catch {
    // Fall back cleanly to curated pins if RSS proxy is unreachable
  } finally {
    window.clearTimeout(timer);
  }

  return {
    pins: isDefault ? DEFAULT_PINTEREST_PINS : [],
    isLive: false,
  };
}

export function usePinterestFeed(pinterestUrl?: string) {
  const isDefault = isDefaultProfileUrl(pinterestUrl);
  const [pins, setPins] = useState<PinterestPin[]>(isDefault ? DEFAULT_PINTEREST_PINS : []);
  const [syncing, setSyncing] = useState(false);

  const loadFeed = useCallback(
    async (forceRefresh = false) => {
      setSyncing(true);
      const result = await fetchPinterestPins(pinterestUrl, forceRefresh);
      if (result.pins.length > 0) {
        setPins(result.pins);
      }
      setSyncing(false);
    },
    [pinterestUrl]
  );

  useEffect(() => {
    void loadFeed(false);
  }, [loadFeed]);

  return {
    pins,
    syncing,
    handle: extractPinterestHandle(pinterestUrl),
    refresh: () => loadFeed(true),
  };
}
