"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import {
  AMAZON_TAG_ES,
  detectUserAmazonRegion,
  REGION_EVENT,
  setUserAmazonRegion,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  type AmazonLiveProduct,
  type AmazonVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  heading: string;
}

const ASIN_RE = /^[A-Z0-9]{10}$/;

function resolveProductLiveEntry(
  product: ArticleProduct,
  items: Record<string, AmazonLiveProduct>,
  searches: Record<string, AmazonLiveProduct[]>
): { primary: AmazonLiveProduct | null; alternatives: AmazonLiveProduct[] } {
  const cleanAsin = product.asinES?.trim().toUpperCase();
  const query = product.queryES?.trim() || "";
  const searchHits = query ? searches[query] || [] : [];

  if (cleanAsin && ASIN_RE.test(cleanAsin) && items[cleanAsin]) {
    const primary = items[cleanAsin];
    const alternatives = searchHits.filter((s) => s.asin !== primary.asin);
    return { primary, alternatives };
  }

  if (searchHits.length > 0) {
    const primary = searchHits[0];
    const alternatives = searchHits.slice(1);
    return { primary, alternatives };
  }

  return { primary: null, alternatives: [] };
}

export default function AmazonLiveComparisonBlock({
  products,
  heading,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [liveMap, setLiveMap] = useState<Record<string, AmazonLiveProduct>>({});
  const [searchMap, setSearchMap] = useState<Record<string, AmazonLiveProduct[]>>({});
  const [isLiveEs, setIsLiveEs] = useState(false);
  const [leadVariations, setLeadVariations] = useState<AmazonVariation[]>([]);
  const [leadVariationDimensions, setLeadVariationDimensions] = useState<string[]>([]);
  const [leadVariationAsin, setLeadVariationAsin] = useState<string | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const bundleSignature = useMemo(
    () => products.map((p) => `${p.asinES || ""}|${p.queryES || ""}`).join("::"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) {
      setIsLiveEs(false);
      return;
    }

    let cancelled = false;

    const asins: string[] = [];
    const searchQueries: string[] = [];
    let initialVariationAsin: string | undefined;

    for (const p of products) {
      const cleanAsin = p.asinES?.trim().toUpperCase();
      if (cleanAsin && ASIN_RE.test(cleanAsin)) {
        asins.push(cleanAsin);
        if (!initialVariationAsin) initialVariationAsin = cleanAsin;
      }
      if (p.queryES?.trim()) {
        searchQueries.push(p.queryES.trim());
      }
    }

    fetchAmazonBundle({
      country: "ES",
      partnerTag: AMAZON_TAG_ES,
      asins,
      searchQueries,
      variationAsin: initialVariationAsin,
    }).then(async (res) => {
      if (cancelled) return;
      setLiveMap(res.items);
      setSearchMap(res.searches);
      setIsLiveEs(res.live);

      if (res.live && res.variations.length > 1 && initialVariationAsin) {
        setLeadVariationAsin(initialVariationAsin);
        setLeadVariations(res.variations);
        setLeadVariationDimensions(res.dimensions);
        return;
      }

      // If no explicit ASIN was on the lead product, fetch variations for its resolved live ASIN
      if (res.live && !initialVariationAsin && products[0]) {
        const leadResolved = resolveProductLiveEntry(products[0], res.items, res.searches);
        const targetAsin = leadResolved.primary?.asin;
        if (targetAsin) {
          const varRes = await fetchAmazonVariations(targetAsin, AMAZON_TAG_ES);
          if (!cancelled && varRes.live && varRes.variations.length > 1) {
            setLeadVariationAsin(targetAsin);
            setLeadVariations(varRes.variations);
            setLeadVariationDimensions(varRes.dimensions);
          }
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [region, bundleSignature, products]);

  const resolvedList = useMemo(
    () =>
      products.map((product) => ({
        product,
        ...resolveProductLiveEntry(product, liveMap, searchMap),
      })),
    [products, liveMap, searchMap]
  );

  const hasAnyLivePriceEs = useMemo(
    () =>
      region === "ES" &&
      isLiveEs &&
      resolvedList.some(
        (entry) => Boolean(entry.primary?.price_display) && !entry.primary?.is_out_of_stock
      ),
    [region, isLiveEs, resolvedList]
  );

  const latestFetchedAt = useMemo(() => {
    if (!hasAnyLivePriceEs) return null;
    const firstTs = resolvedList.find((e) => e.primary?.fetched_at)?.primary?.fetched_at;
    return formatAmazonFetchedAt(firstTs);
  }, [hasAnyLivePriceEs, resolvedList]);

  if (products.length === 0) return null;

  return (
    <section id="modelos-analizados" className="scroll-mt-28 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex rounded-full bg-[#c8101a]/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
              Selección Verificada en Amazon
            </span>
            {hasAnyLivePriceEs && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-mono text-[11px] font-bold text-emerald-800">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-600" />
                Precios y stock en vivo · Amazon.es
              </span>
            )}
          </div>
          <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
            {heading}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Region switcher */}
          <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/12 bg-white p-1 text-[11px] font-bold shadow-xs">
            <button
              type="button"
              onClick={() => setUserAmazonRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                region === "ES"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🇪🇸 ES
            </button>
            <button
              type="button"
              onClick={() => setUserAmazonRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                region === "US"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🌎 US·LATAM
            </button>
          </div>

          {/* Tarjetas / Tabla Comparativa toggle */}
          {products.length > 1 && (
            <div
              role="tablist"
              aria-label="Modo de visualización de modelos"
              className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/12 bg-white p-1 text-[11px] font-bold shadow-xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "cards"}
                onClick={() => setViewMode("cards")}
                className={`rounded-full px-3 py-1 transition-colors ${
                  viewMode === "cards"
                    ? "bg-[#c8101a] text-white"
                    : "text-[#100d0c]/75 hover:text-[#100d0c]"
                }`}
              >
                Tarjetas
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "table"}
                onClick={() => setViewMode("table")}
                className={`rounded-full px-3 py-1 transition-colors ${
                  viewMode === "table"
                    ? "bg-[#c8101a] text-white"
                    : "text-[#100d0c]/75 hover:text-[#100d0c]"
                }`}
              >
                Tabla Comparativa
              </button>
            </div>
          )}
        </div>
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-6">
          {resolvedList.map(({ product, primary, alternatives }, idx) => {
            const matchesLeadVariations =
              Boolean(leadVariationAsin) && primary?.asin === leadVariationAsin;
            return (
              <AmazonProductCard
                key={`${product.name}-${idx}`}
                product={product}
                index={idx}
                liveItem={primary}
                liveAlternatives={alternatives}
                variations={matchesLeadVariations ? leadVariations : []}
                variationDimensions={matchesLeadVariations ? leadVariationDimensions : []}
                isLiveEs={isLiveEs}
                regionOverride={region}
                hideRegionToggle
              />
            );
          })}
        </div>
      ) : (
        <div className="overflow-hidden rounded-[1.75rem] border border-[#100d0c]/12 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-[#100d0c] text-[#ece0d8]">
                <tr>
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">Modelo</th>
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">Ideal para</th>
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                    Especificaciones
                  </th>
                  {hasAnyLivePriceEs && (
                    <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                      Amazon.es
                    </th>
                  )}
                  <th className="px-4 py-3.5 text-right font-mono text-xs font-bold uppercase">
                    Enlace
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#100d0c]/10">
                {resolvedList.map(({ product, primary }, idx) => {
                  const canLive = region === "ES" && isLiveEs && Boolean(primary);
                  const thumb = canLive
                    ? primary?.image_medium_url || primary?.image_large_url || null
                    : null;
                  const showPrice =
                    canLive && Boolean(primary?.price_display) && !primary?.is_out_of_stock;
                  const showCrossed =
                    showPrice &&
                    Boolean(primary?.list_price_display) &&
                    primary?.list_price_display !== primary?.price_display;

                  return (
                    <tr key={`${product.name}-${idx}`} className="hover:bg-[#f6eee9]/55">
                      <td className="px-4 py-4 align-top">
                        <div className="flex items-start gap-3">
                          {thumb ? (
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1.5">
                              <img
                                src={thumb}
                                alt={primary?.title || product.name}
                                loading="lazy"
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                          ) : (
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#100d0c] font-mono text-xs font-bold text-[#ece0d8]">
                              #{idx + 1}
                            </span>
                          )}
                          <div className="space-y-1">
                            {product.badge && (
                              <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2 py-0.5 text-[10px] font-bold text-[#c8101a]">
                                {product.badge}
                              </span>
                            )}
                            <p className="font-black leading-snug text-[#100d0c]">{product.name}</p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4 align-top text-xs font-semibold text-[#100d0c]/80">
                        {product.bestFor}
                      </td>

                      <td className="px-4 py-4 align-top">
                        <div className="flex flex-wrap gap-1.5">
                          {(product.keySpecs || []).slice(0, 3).map((spec, sIdx) => (
                            <span
                              key={sIdx}
                              className="rounded-md border border-[#100d0c]/10 bg-[#faf5f2] px-2 py-0.5 font-mono text-[11px] text-[#100d0c]/85"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </td>

                      {hasAnyLivePriceEs && (
                        <td className="px-4 py-4 align-top">
                          {showPrice ? (
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono text-sm font-black text-[#100d0c]">
                                  {primary?.price_display}
                                </span>
                                {typeof primary?.savings_percentage === "number" &&
                                  primary.savings_percentage > 0 && (
                                    <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                      -{primary.savings_percentage}%
                                    </span>
                                  )}
                              </div>
                              {showCrossed && (
                                <span className="block font-mono text-[11px] text-[#100d0c]/50 line-through">
                                  {primary?.list_price_display}
                                </span>
                              )}
                              {primary?.in_stock && (
                                <span className="block font-mono text-[10px] font-bold text-emerald-700">
                                  ✓ En stock
                                </span>
                              )}
                            </div>
                          ) : canLive && primary?.is_out_of_stock ? (
                            <span className="inline-flex rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                              Sin stock
                            </span>
                          ) : (
                            <span className="font-mono text-[11px] text-[#100d0c]/50">
                              Ver en tienda
                            </span>
                          )}
                        </td>
                      )}

                      <td className="px-4 py-4 text-right align-top">
                        <AmazonButton
                          queryES={product.queryES}
                          queryUS={product.queryUS}
                          asinES={product.asinES}
                          asinUS={product.asinUS}
                          hrefOverride={canLive ? primary?.detail_page_url : null}
                          regionOverride={region}
                          label="Ver"
                          className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-1.5 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {latestFetchedAt && (
            <div className="border-t border-[#100d0c]/10 bg-[#faf5f2] px-4 py-2.5 font-mono text-[10px] text-[#100d0c]/60">
              Precios y disponibilidad consultados en Amazon.es el {latestFetchedAt} (sujetos a
              cambios).
            </div>
          )}
        </div>
      )}
    </section>
  );
}
