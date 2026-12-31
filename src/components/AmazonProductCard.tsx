"use client";

import { useEffect, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  setUserAmazonRegion,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  formatAmazonFetchedAt,
  type AmazonLiveProduct,
  type AmazonVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  liveItem?: AmazonLiveProduct | null;
  liveAlternatives?: AmazonLiveProduct[];
  variations?: AmazonVariation[];
  variationDimensions?: string[];
  isLiveEs?: boolean;
  regionOverride?: AmazonRegion;
  hideRegionToggle?: boolean;
}

export default function AmazonProductCard({
  product,
  index,
  liveItem = null,
  liveAlternatives = [],
  variations = [],
  variationDimensions = [],
  isLiveEs = false,
  regionOverride,
  hideRegionToggle = false,
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonRegion>("ES");
  const [selectedVarAsin, setSelectedVarAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (regionOverride) return;
    setDetectedRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setDetectedRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, [regionOverride]);

  const region = regionOverride ?? detectedRegion;
  const activeVariation =
    region === "ES" && variations.length > 1 && selectedVarAsin
      ? variations.find((v) => v.asin === selectedVarAsin) || null
      : null;

  const canShowEsLive = region === "ES" && isLiveEs && Boolean(liveItem);

  const activeImageUrl = canShowEsLive
    ? activeVariation?.image_url ||
      liveItem?.image_large_url ||
      liveItem?.image_medium_url ||
      null
    : null;

  useEffect(() => {
    setImgFailed(false);
  }, [activeImageUrl]);

  // Strict Hybrid Mode: ONLY display prices/discounts/stock on ES when live === true AND price_display exists
  const activePriceDisplay = canShowEsLive
    ? activeVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const activeListPriceDisplay = canShowEsLive
    ? activeVariation?.list_price_display ?? liveItem?.list_price_display ?? null
    : null;
  const activeSavingsPct = canShowEsLive
    ? activeVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = canShowEsLive
    ? activeVariation
      ? activeVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const activeOutOfStock = canShowEsLive
    ? activeVariation
      ? activeVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;

  const showLivePriceBlock = canShowEsLive && Boolean(activePriceDisplay) && !activeOutOfStock;
  const showCrossedListPrice =
    showLivePriceBlock &&
    Boolean(activeListPriceDisplay) &&
    activeListPriceDisplay !== activePriceDisplay;
  const showSavingsBadge =
    showLivePriceBlock && typeof activeSavingsPct === "number" && activeSavingsPct > 0;
  const fetchedLabel = showLivePriceBlock
    ? formatAmazonFetchedAt(liveItem?.fetched_at)
    : null;

  const liveHref = canShowEsLive
    ? activeVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;

  const inStockAlternatives = canShowEsLive && activeOutOfStock
    ? liveAlternatives
        .filter((alt) => alt.in_stock && !alt.is_out_of_stock && alt.asin !== liveItem?.asin)
        .slice(0, 2)
    : [];

  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a]/35 hover:shadow-lg sm:p-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {/* White-framed Amazon HD image (ES live) or clean metrology fallback */}
        <div className="shrink-0 sm:w-40">
          {activeImageUrl && !imgFailed ? (
            <div className="flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 bg-white p-3 shadow-inner sm:h-40 sm:w-40">
              <img
                src={activeImageUrl}
                alt={liveItem?.title || product.name}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ) : (
            <div className="flex h-32 w-full flex-col items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-[#faf5f2] p-3 text-center sm:h-40 sm:w-40">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#100d0c] font-mono text-sm font-black text-[#ece0d8]">
                {typeof index === "number" ? `#${index + 1}` : "⚖️"}
              </span>
              <span className="mt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0a2a9c]">
                {product.precisionDivision || product.capacityMax || "Modelo verificado"}
              </span>
              <span className="mt-1 text-[11px] font-semibold text-[#100d0c]/60">
                {region === "ES" ? "Amazon España" : "Amazon US / Latam"}
              </span>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                {typeof index === "number" && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#100d0c] font-mono text-xs font-bold text-[#ece0d8]">
                    #{index + 1}
                  </span>
                )}
                {product.badge && (
                  <span className="inline-flex rounded-full bg-[#c8101a]/10 px-3 py-1 text-xs font-bold text-[#c8101a]">
                    {product.badge}
                  </span>
                )}
                {showLivePriceBlock && activeInStock && (
                  <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-800">
                    ✓ En stock
                  </span>
                )}
                {showSavingsBadge && (
                  <span className="inline-flex rounded-full bg-emerald-600 px-2.5 py-1 font-mono text-[11px] font-black text-white">
                    -{activeSavingsPct}%
                  </span>
                )}
              </div>

              <h3 className="text-xl font-black tracking-tight text-[#100d0c] sm:text-2xl">
                {product.name}
              </h3>

              <p className="text-sm font-semibold text-[#0a2a9c]">
                Ideal para:{" "}
                <span className="font-semibold text-[#100d0c]/80">{product.bestFor}</span>
              </p>
            </div>

            {!hideRegionToggle && (
              <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/12 bg-[#ece0d8]/70 p-1 text-[11px] font-bold">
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
            )}
          </div>

          {/* Live ES Price Bar (STRICT HYBRID: ONLY when ES + live + price_display) */}
          {showLivePriceBlock && (
            <div className="mt-3 flex flex-wrap items-baseline gap-2.5 rounded-2xl border border-emerald-700/15 bg-emerald-50/60 px-4 py-2.5">
              <span className="font-mono text-2xl font-black tracking-tight text-[#100d0c]">
                {activePriceDisplay}
              </span>
              {showCrossedListPrice && (
                <span className="font-mono text-sm font-semibold text-[#100d0c]/50 line-through">
                  {activeListPriceDisplay}
                </span>
              )}
              {showSavingsBadge && (
                <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                  Ahorras {activeSavingsPct}%
                </span>
              )}
              <span className="ml-auto font-mono text-[11px] font-bold text-emerald-800">
                Amazon.es en vivo
              </span>
            </div>
          )}

          {/* Out-of-stock amber alert + automatic in-stock alternatives (ES live only) */}
          {canShowEsLive && activeOutOfStock && (
            <div className="mt-3 rounded-2xl border border-amber-500/40 bg-amber-50 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full bg-amber-500 px-2.5 py-0.5 font-mono text-[11px] font-black text-white">
                  Temporalmente sin stock
                </span>
                <span className="text-xs font-semibold text-amber-950">
                  Este modelo figura agotado ahora mismo en Amazon.es.
                </span>
              </div>

              {inStockAlternatives.length > 0 && (
                <div className="mt-3 space-y-2 border-t border-amber-500/20 pt-3">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-900">
                    Alternativas en stock detectadas en Amazon.es:
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {inStockAlternatives.map((alt) => (
                      <a
                        key={alt.asin}
                        href={alt.detail_page_url || "#"}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="flex items-center gap-3 rounded-xl border border-amber-500/25 bg-white p-2.5 transition-colors hover:border-[#c8101a]"
                      >
                        {(alt.image_medium_url || alt.image_large_url) && (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                            <img
                              src={alt.image_medium_url || alt.image_large_url || ""}
                              alt={alt.title || "Alternativa en stock"}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-xs font-bold leading-snug text-[#100d0c]">
                            {alt.title || alt.asin}
                          </p>
                          <div className="mt-1 flex items-center gap-2">
                            {alt.price_display && (
                              <span className="font-mono text-xs font-black text-[#c8101a]">
                                {alt.price_display}
                              </span>
                            )}
                            <span className="font-mono text-[10px] font-bold text-emerald-700">
                              ✓ En stock
                            </span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Interactive GetVariations selector (ES live only when > 1 variation) */}
          {canShowEsLive && variations.length > 1 && (
            <div className="mt-3 rounded-2xl border border-[#100d0c]/10 bg-[#faf5f2] p-3">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#100d0c]/65">
                Variantes disponibles en Amazon.es
                {variationDimensions.length > 0 ? ` (${variationDimensions.join(" / ")})` : ""}:
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {variations.slice(0, 6).map((v) => {
                  const isSelected = activeVariation
                    ? activeVariation.asin === v.asin
                    : v.asin === liveItem?.asin;
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => setSelectedVarAsin(v.asin)}
                      className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${
                        isSelected
                          ? "bg-[#100d0c] text-[#ece0d8] shadow-sm"
                          : "border border-[#100d0c]/15 bg-white text-[#100d0c]/80 hover:border-[#c8101a]"
                      }`}
                    >
                      <span>{v.label}</span>
                      {v.price_display && !v.is_out_of_stock && (
                        <span className="ml-1.5 font-mono text-[11px] opacity-85">
                          · {v.price_display}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {product.keySpecs && product.keySpecs.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {product.keySpecs.map((spec, idx) => (
                <span
                  key={idx}
                  className="rounded-lg border border-[#100d0c]/10 bg-[#faf5f2] px-2.5 py-1 font-mono text-xs text-[#100d0c]/85"
                >
                  {spec}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="mt-4 text-[15px] leading-relaxed text-[#100d0c]/85">{product.analysis}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/60 p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-900">
            Puntos fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.pros || []).map((pro, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 font-black text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-[#c8101a]/15 bg-[#c8101a]/[0.04] p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
            A tener en cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.cons || []).map((con, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 font-black text-[#c8101a]">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <div className="space-y-0.5">
          <span className="block text-xs font-semibold text-[#100d0c]/60">
            Enlace verificado de afiliado Amazon · Sin coste extra para ti
          </span>
          {fetchedLabel && (
            <span className="block font-mono text-[10px] text-[#100d0c]/50">
              Precio y disponibilidad en Amazon.es a {fetchedLabel} (sujetos a cambios).
            </span>
          )}
        </div>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          hrefOverride={liveHref}
          regionOverride={region}
          livePriceDisplay={showLivePriceBlock ? activePriceDisplay : null}
          label={activeOutOfStock ? "Comprobar disponibilidad" : "Ver oferta en Amazon"}
        />
      </div>
    </article>
  );
}
