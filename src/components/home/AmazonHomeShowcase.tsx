"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  AMAZON_TAG_ES,
  detectUserAmazonRegion,
  REGION_EVENT,
  setUserAmazonRegion,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  type AmazonLiveProduct,
} from "@/lib/amazon-creators-client";

interface ShowcaseItem {
  id: string;
  categoryLabel: string;
  badge: string;
  name: string;
  specs: string;
  summary: string;
  queryES: string;
  queryUS: string;
  reviewSlug: string;
}

const FLAGSHIP_SCALES: ShowcaseItem[] = [
  {
    id: "renpho-elis-1",
    categoryLabel: "Bioimpedancia Inteligente",
    badge: "Superventas Baño",
    name: "Renpho Elis 1 (ES-CS20M)",
    specs: "180 kg · Precisión 50 g · 13 métricas Bluetooth",
    summary:
      "Referencia doméstica en bioimpedancia con vidrio templado ITO y sincronización directa con Apple Salud, Google Fit y Samsung Health.",
    queryES: "Renpho Elis 1 bascula bioimpedancia ES-CS20M",
    queryUS: "RENPHO Elis 1 Smart Scale ES-CS20M",
    reviewSlug: "renpho-elis-1-analisis-opiniones",
  },
  {
    id: "cocina-01g",
    categoryLabel: "Cocina y Repostería 0.1 g",
    badge: "Alta Precisión Cocina",
    name: "Balanza de Cocina Digital Precisión 0.1 g",
    specs: "5 kg · División 0.1 g / 1 g · Acero inoxidable",
    summary:
      "Ideal para panadería con masa madre, levadura seca, especias y meal prep con función Tara instantánea y plataforma lavable.",
    queryES: "balanza cocina digital 0.1g acero inoxidable",
    queryUS: "digital kitchen scale 0.1g stainless steel",
    reviewSlug: "etekcity-ek6015-analisis",
  },
  {
    id: "timemore-basic-2",
    categoryLabel: "Café de Especialidad",
    badge: "Estándar Barista",
    name: "Timemore Black Mirror Basic 2",
    specs: "2 kg · 0.1 g · Temporizador + Caudal ml/s USB-C",
    summary:
      "Respuesta ultrarrápida para espresso y pour-over V60 con lectura de flujo en tiempo real, batería USB-C y almohadilla térmica impermeable.",
    queryES: "Timemore Black Mirror Basic 2 balanza cafe",
    queryUS: "Timemore Black Mirror Basic 2 coffee scale",
    reviewSlug: "timemore-black-mirror-basic-2-analisis",
  },
  {
    id: "etekcity-el11",
    categoryLabel: "Equipaje y Viaje",
    badge: "Imprescindible Vuelo",
    name: "Etekcity EL11 Báscula Digital de Equipaje",
    specs: "50 kg · División 50 g · Tara + Sensor Tª",
    summary:
      "Evita recargos por sobrepeso en aerolíneas con gancho ergonómico, pantalla retroiluminada con bloqueo de lectura y peso pluma de 90 g.",
    queryES: "Etekcity EL11 bascula digital equipaje maleta 50kg",
    queryUS: "Etekcity EL11 digital luggage scale 50kg",
    reviewSlug: "etekcity-el11-bascula-equipaje-analisis",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [searches, setSearches] = useState<Record<string, AmazonLiveProduct[]>>({});
  const [isLiveEs, setIsLiveEs] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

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

  useEffect(() => {
    if (region !== "ES") {
      setIsLiveEs(false);
      return;
    }

    let cancelled = false;
    fetchAmazonBundle({
      country: "ES",
      partnerTag: AMAZON_TAG_ES,
      searchQueries: FLAGSHIP_SCALES.map((item) => item.queryES),
    }).then((res) => {
      if (cancelled) return;
      setSearches(res.searches);
      setIsLiveEs(res.live);
    });

    return () => {
      cancelled = true;
    };
  }, [region]);

  const anyLivePriceEs =
    region === "ES" &&
    isLiveEs &&
    FLAGSHIP_SCALES.some((item) => {
      const hit = searches[item.queryES]?.[0];
      return Boolean(hit?.price_display) && !hit?.is_out_of_stock;
    });

  const firstFetched = anyLivePriceEs
    ? formatAmazonFetchedAt(
        FLAGSHIP_SCALES.map((i) => searches[i.queryES]?.[0]?.fetched_at).find(Boolean)
      )
    : null;

  return (
    <section
      id="vitrina-amazon"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-[#f6eee9] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                Vitrina Amazon · Modelos Estrella
              </span>
              {anyLivePriceEs && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-mono text-[11px] font-bold text-emerald-800">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  Precios en vivo · Amazon.es
                </span>
              )}
            </div>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              4 básculas referencia en Amazon.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Nuestra selección directa de equipos contrastados en bioimpedancia inteligente,
              cocina de precisión 0.1 g, café barista con temporizador y control de equipaje.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/15 bg-white p-1 text-xs font-bold shadow-xs">
            <button
              type="button"
              onClick={() => setUserAmazonRegion("ES")}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                region === "ES"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🇪🇸 Amazon España
            </button>
            <button
              type="button"
              onClick={() => setUserAmazonRegion("US")}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                region === "US"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🌎 USA / Latam
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FLAGSHIP_SCALES.map((item, idx) => {
            const hits = region === "ES" && isLiveEs ? searches[item.queryES] || [] : [];
            const live = hits[0] || null;
            const altInStock =
              live?.is_out_of_stock
                ? hits.find((h) => h.asin !== live.asin && h.in_stock && !h.is_out_of_stock) ||
                  null
                : null;

            const canShowLive = region === "ES" && isLiveEs && Boolean(live);
            const imgUrl = canShowLive
              ? live?.image_large_url || live?.image_medium_url || null
              : null;
            const showPrice =
              canShowLive && Boolean(live?.price_display) && !live?.is_out_of_stock;
            const showCrossed =
              showPrice &&
              Boolean(live?.list_price_display) &&
              live?.list_price_display !== live?.price_display;
            const showDiscount =
              showPrice &&
              typeof live?.savings_percentage === "number" &&
              live.savings_percentage > 0;

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                      {item.badge}
                    </span>
                    {showDiscount && (
                      <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-black text-white">
                        -{live?.savings_percentage}%
                      </span>
                    )}
                  </div>

                  {/* White-framed HD product photo or clean metrology fallback */}
                  <div className="mt-4 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 bg-white p-3">
                    {imgUrl && !failedImages[item.id] ? (
                      <img
                        src={imgUrl}
                        alt={live?.title || item.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center rounded-xl bg-[#faf5f2] px-3 text-center">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#100d0c] font-mono text-sm font-black text-[#ece0d8]">
                          0{idx + 1}
                        </span>
                        <span className="mt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0a2a9c]">
                          {item.categoryLabel}
                        </span>
                        <span className="mt-1 text-[11px] font-semibold text-[#100d0c]/60">
                          {region === "ES" ? "Catálogo Amazon.es" : "Catálogo Amazon.com"}
                        </span>
                      </div>
                    )}
                  </div>

                  <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0a2a9c]">
                    {item.categoryLabel}
                  </p>
                  <h3 className="mt-1 text-lg font-black leading-snug text-[#100d0c]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] font-semibold text-[#100d0c]/70">
                    {item.specs}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#100d0c]/80">
                    {item.summary}
                  </p>

                  {/* Strict Hybrid Price / Stock block: ONLY ES + live + price_display */}
                  {showPrice && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-2 rounded-xl border border-emerald-700/15 bg-emerald-50/70 px-3 py-2">
                      <span className="font-mono text-lg font-black text-[#100d0c]">
                        {live?.price_display}
                      </span>
                      {showCrossed && (
                        <span className="font-mono text-xs text-[#100d0c]/50 line-through">
                          {live?.list_price_display}
                        </span>
                      )}
                      {live?.in_stock && (
                        <span className="ml-auto font-mono text-[10px] font-bold text-emerald-700">
                          ✓ En stock
                        </span>
                      )}
                    </div>
                  )}

                  {canShowLive && live?.is_out_of_stock && (
                    <div className="mt-3 rounded-xl border border-amber-500/35 bg-amber-50 p-2.5 text-[11px] text-amber-950">
                      <p className="font-bold">Temporalmente sin stock en Amazon.es</p>
                      {altInStock && altInStock.detail_page_url && (
                        <a
                          href={altInStock.detail_page_url}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="mt-1 inline-block font-bold text-[#c8101a] underline"
                        >
                          Ver alternativa en stock
                          {altInStock.price_display ? ` (${altInStock.price_display})` : ""} →
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-4 space-y-2.5 border-t border-[#100d0c]/10 pt-4">
                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    hrefOverride={canShowLive ? live?.detail_page_url : null}
                    regionOverride={region}
                    label="Ver en Amazon"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                  />
                  <Link
                    href={`/${item.reviewSlug}/`}
                    className="block text-center text-xs font-black text-[#0a2a9c] underline-offset-4 hover:text-[#c8101a] hover:underline"
                  >
                    Leer análisis completo →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {firstFetched && (
          <p className="mt-6 font-mono text-[11px] text-[#100d0c]/60">
            Precios y disponibilidad consultados en Amazon.es el {firstFetched}. Los precios y la
            disponibilidad están sujetos a cambios en Amazon.
          </p>
        )}
      </div>
    </section>
  );
}
