import { AMAZON_TAG_ES } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_ASINS_PER_CALL = 10;
const MAX_QUERIES_PER_CALL = 6;
const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000;

export interface AmazonLiveProduct {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleResult {
  ok: boolean;
  live: boolean;
  country: "ES" | "US";
  partner_tag: string;
  reason?: string;
  items: Record<string, AmazonLiveProduct>;
  searches: Record<string, AmazonLiveProduct[]>;
  dimensions: string[];
  variations: AmazonVariation[];
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  partnerTag?: string;
  country?: "ES" | "US";
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const bundleCache = new Map<string, CacheEntry<AmazonBundleResult>>();
const inflightBundles = new Map<string, Promise<AmazonBundleResult>>();
const variationsCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonVariation[]; live: boolean }>
>();
const inflightVariations = new Map<
  string,
  Promise<{ dimensions: string[]; variations: AmazonVariation[]; live: boolean }>
>();

function normalizeAsin(raw?: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().toUpperCase();
  return ASIN_RE.test(cleaned) ? cleaned : null;
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

async function fetchSingleBundleChunk(payload: {
  country: "ES" | "US";
  partner_tag: string;
  asins: string[];
  search_queries: string[];
  variation_asin?: string;
}): Promise<AmazonBundleResult> {
  const key = JSON.stringify(payload);
  const now = Date.now();
  const cached = bundleCache.get(key);
  if (cached && cached.expiresAt > now) {
    return cached.value;
  }

  const existing = inflightBundles.get(key);
  if (existing) {
    return existing;
  }

  const promise = (async (): Promise<AmazonBundleResult> => {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 6500);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: payload.country,
          partner_tag: payload.partner_tag,
          asins: payload.asins,
          search_queries: payload.search_queries,
          ...(payload.variation_asin ? { variation_asin: payload.variation_asin } : {}),
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!res.ok) {
        return {
          ok: false,
          live: false,
          country: payload.country,
          partner_tag: payload.partner_tag,
          reason: `http_${res.status}`,
          items: {},
          searches: {},
          dimensions: [],
          variations: [],
        };
      }

      const data = (await res.json()) as Partial<AmazonBundleResult>;
      const normalized: AmazonBundleResult = {
        ok: Boolean(data?.ok),
        live: Boolean(data?.live),
        country: data?.country === "US" ? "US" : "ES",
        partner_tag: data?.partner_tag || payload.partner_tag,
        reason: data?.reason,
        items: data?.items && typeof data.items === "object" ? data.items : {},
        searches: data?.searches && typeof data.searches === "object" ? data.searches : {},
        dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data?.variations) ? data.variations : [],
      };

      bundleCache.set(key, {
        value: normalized,
        expiresAt: Date.now() + CLIENT_CACHE_TTL_MS,
      });
      return normalized;
    } catch {
      return {
        ok: false,
        live: false,
        country: payload.country,
        partner_tag: payload.partner_tag,
        reason: "network_error",
        items: {},
        searches: {},
        dimensions: [],
        variations: [],
      };
    } finally {
      inflightBundles.delete(key);
    }
  })();

  inflightBundles.set(key, promise);
  return promise;
}

/**
 * Fetches live Amazon Creators API data (ES by default) with deduplication,
 * in-memory TTL caching, and automatic chunking of up to 6 search_queries
 * and 10 ASINs per edge call.
 */
export async function fetchAmazonBundle(
  request: AmazonBundleRequest
): Promise<AmazonBundleResult> {
  const country: "ES" | "US" = request.country === "US" ? "US" : "ES";
  const partnerTag = request.partnerTag || AMAZON_TAG_ES;

  const uniqueAsins = Array.from(
    new Set(
      (request.asins || [])
        .map((a) => normalizeAsin(a))
        .filter((a): a is string => Boolean(a))
    )
  );
  const uniqueQueries = Array.from(
    new Set(
      (request.searchQueries || [])
        .map((q) => q.trim())
        .filter(Boolean)
    )
  );
  const variationAsin = normalizeAsin(request.variationAsin) || undefined;

  if (uniqueAsins.length === 0 && uniqueQueries.length === 0 && !variationAsin) {
    return {
      ok: true,
      live: false,
      country,
      partner_tag: partnerTag,
      items: {},
      searches: {},
      dimensions: [],
      variations: [],
    };
  }

  const asinChunks = chunkArray(uniqueAsins, MAX_ASINS_PER_CALL);
  const queryChunks = chunkArray(uniqueQueries, MAX_QUERIES_PER_CALL);
  const totalChunks = Math.max(asinChunks.length, queryChunks.length, 1);

  const chunkPromises: Promise<AmazonBundleResult>[] = [];
  for (let i = 0; i < totalChunks; i++) {
    chunkPromises.push(
      fetchSingleBundleChunk({
        country,
        partner_tag: partnerTag,
        asins: asinChunks[i] || [],
        search_queries: queryChunks[i] || [],
        variation_asin: i === 0 ? variationAsin : undefined,
      })
    );
  }

  const chunkResults = await Promise.all(chunkPromises);
  const mergedItems: Record<string, AmazonLiveProduct> = {};
  const mergedSearches: Record<string, AmazonLiveProduct[]> = {};
  let mergedDimensions: string[] = [];
  let mergedVariations: AmazonVariation[] = [];
  let anyLive = false;
  let anyOk = false;
  let firstReason: string | undefined;

  for (const res of chunkResults) {
    if (res.ok) anyOk = true;
    if (res.live) anyLive = true;
    if (!firstReason && res.reason) firstReason = res.reason;
    Object.assign(mergedItems, res.items);
    Object.assign(mergedSearches, res.searches);
    if (res.dimensions.length > 0 && mergedDimensions.length === 0) {
      mergedDimensions = res.dimensions;
    }
    if (res.variations.length > 0 && mergedVariations.length === 0) {
      mergedVariations = res.variations;
    }
  }

  return {
    ok: anyOk,
    live: anyLive,
    country,
    partner_tag: partnerTag,
    reason: anyLive ? undefined : firstReason,
    items: mergedItems,
    searches: mergedSearches,
    dimensions: mergedDimensions,
    variations: mergedVariations,
  };
}

export async function fetchAmazonVariations(
  asin: string,
  partnerTag: string = AMAZON_TAG_ES
): Promise<{ dimensions: string[]; variations: AmazonVariation[]; live: boolean }> {
  const cleanAsin = normalizeAsin(asin);
  if (!cleanAsin) return { dimensions: [], variations: [], live: false };

  const key = `ES:${partnerTag}:${cleanAsin}`;
  const cached = variationsCache.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value;
  }

  const existing = inflightVariations.get(key);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "variations",
          country: "ES",
          partner_tag: partnerTag,
          asin: cleanAsin,
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (!res.ok) return { dimensions: [], variations: [], live: false };
      const data = await res.json();
      const result = {
        dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data?.variations) ? data.variations : [],
        live: Boolean(data?.live),
      };
      variationsCache.set(key, {
        value: result,
        expiresAt: Date.now() + CLIENT_CACHE_TTL_MS,
      });
      return result;
    } catch {
      return { dimensions: [], variations: [], live: false };
    } finally {
      inflightVariations.delete(key);
    }
  })();

  inflightVariations.set(key, promise);
  return promise;
}

export function formatAmazonFetchedAt(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  } catch {
    return null;
  }
}
