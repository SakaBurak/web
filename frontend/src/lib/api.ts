/**
 * Server-side helper for talking to the Django REST API.
 * Uses INTERNAL_API_URL for SSR (e.g. docker network host) and falls back
 * to NEXT_PUBLIC_API_URL when the internal one is not set.
 */
import type { Locale } from "@/i18n/config";

const PUBLIC_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const INTERNAL_BASE = process.env.INTERNAL_API_URL || PUBLIC_BASE;

export interface ApiPaginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

interface FetchOptions extends RequestInit {
  locale?: Locale;
  params?: Record<string, string | number | boolean | undefined>;
  internal?: boolean;
  revalidate?: number | false;
}

export async function apiFetch<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const { locale, params, internal = true, revalidate = 60, ...init } = options;
  const base = internal ? INTERNAL_BASE : PUBLIC_BASE;
  const url = new URL(path.replace(/^\//, ""), `${base.replace(/\/$/, "")}/`);

  if (locale) url.searchParams.set("lang", locale);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }
  }

  const res = await fetch(url.toString(), {
    ...init,
    headers: {
      "Accept-Language": locale || "tr",
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
    next: revalidate === false ? { revalidate: 0 } : { revalidate },
  });

  if (!res.ok) {
    throw new Error(`KaleSec API ${res.status} for ${url.toString()}`);
  }
  return res.json() as Promise<T>;
}

export function publicApiUrl(path: string) {
  return `${PUBLIC_BASE.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

/**
 * Wraps a fetch call so SSR pages can degrade gracefully when the API isn't
 * reachable (e.g. during the very first build before the backend is up).
 */
export async function safeFetch<T>(
  loader: () => Promise<T>,
  fallback: T,
): Promise<T> {
  try {
    return await loader();
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[KaleSec] API fetch failed, falling back:", error);
    }
    return fallback;
  }
}
