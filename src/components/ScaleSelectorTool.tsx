"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import { PRESET_SELECTOR_EVENT } from "@/lib/chat-constants";
import {
  FEATURE_OPTIONS,
  SCALE_CATALOG,
  USE_CASE_OPTIONS,
  type PlatformFormat,
  type ScaleUseCase,
  type SpecialFeature,
} from "@/lib/scale-selector-data";

const CAPACITY_BANDS = [
  { id: "all", label: "Cualquier capacidad", min: 0, max: Infinity },
  { id: "micro", label: "Hasta 500 g (Micro / Joyería)", min: 0, max: 1000 },
  { id: "kitchen", label: "2 kg – 20 kg (Cocina / Café)", min: 1001, max: 25000 },
  { id: "retail", label: "25 kg – 50 kg (Comercio / Equipaje)", min: 25001, max: 60000 },
  { id: "heavy", label: "100 kg – 500 kg (Baño / Industria)", min: 60001, max: Infinity },
];

const PRECISION_BANDS = [
  { id: "all", label: "Cualquier precisión" },
  { id: "0.001", label: "0.001 g – 0.01 g (Miligramo / Joyas)" },
  { id: "0.1", label: "0.1 g (Barista / Especias)" },
  { id: "1", label: "1 g – 5 g (Cocina / Comercio / Bebés)" },
  { id: "50", label: "50 g – 100 g (Baño / Equipaje / Plataforma)" },
];

const FORMAT_OPTIONS: { id: "all" | PlatformFormat; label: string }[] = [
  { id: "all", label: "Todos los formatos" },
  { id: "bolsillo", label: "Bolsillo / Portátil" },
  { id: "compacta-espresso", label: "Compacta Espresso" },
  { id: "sobremesa", label: "Sobremesa / Mostrador" },
  { id: "suelo-plataforma", label: "Suelo / Plataforma" },
  { id: "colgante-gancho", label: "Colgante / Gancho" },
];

export default function ScaleSelectorTool({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [useCase, setUseCase] = useState<"all" | ScaleUseCase>("all");
  const [capacityBand, setCapacityBand] = useState("all");
  const [precisionBand, setPrecisionBand] = useState("all");
  const [format, setFormat] = useState<"all" | PlatformFormat>("all");
  const [selectedFeatures, setSelectedFeatures] = useState<SpecialFeature[]>([]);

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    const onPreset = (e: Event) => {
      const custom = e as CustomEvent<{ useCase?: ScaleUseCase }>;
      if (custom.detail?.useCase) {
        setUseCase(custom.detail.useCase);
        setCapacityBand("all");
        setPrecisionBand("all");
        setFormat("all");
        setSelectedFeatures([]);
      }
    };
    window.addEventListener(PRESET_SELECTOR_EVENT, onPreset);
    return () => window.removeEventListener(PRESET_SELECTOR_EVENT, onPreset);
  }, []);

  const toggleFeature = (feat: SpecialFeature) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const results = useMemo(() => {
    const capObj = CAPACITY_BANDS.find((b) => b.id === capacityBand) || CAPACITY_BANDS[0];
    return SCALE_CATALOG.filter((item) => {
      if (useCase !== "all" && item.useCase !== useCase) return false;
      if (item.capacityGrams < capObj.min || item.capacityGrams > capObj.max) return false;
      if (precisionBand === "0.001" && item.divisionGrams > 0.01) return false;
      if (precisionBand === "0.1" && (item.divisionGrams < 0.05 || item.divisionGrams > 0.2)) {
        return false;
      }
      if (precisionBand === "1" && (item.divisionGrams < 0.5 || item.divisionGrams > 10)) {
        return false;
      }
      if (precisionBand === "50" && item.divisionGrams < 20) return false;
      if (format !== "all" && item.platformFormat !== format) return false;
      for (const f of selectedFeatures) {
        if (!item.features.includes(f)) return false;
      }
      return true;
    });
  }, [useCase, capacityBand, precisionBand, format, selectedFeatures]);

  const resetAll = () => {
    setUseCase("all");
    setCapacityBand("all");
    setPrecisionBand("all");
    setFormat("all");
    setSelectedFeatures([]);
  };

  return (
    <section
      id="selector"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              Herramienta Interactiva · Selector Metrológico
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Encuentra tu balanza ideal.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Filtra por finalidad de uso, capacidad máxima, división mínima (precisión), formato de
              plataforma y requisitos técnicos para descubrir qué modelos reales de Amazon encajan
              con tu proyecto.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="rounded-full border border-[#100d0c]/20 bg-[#f6eee9] px-4 py-2 text-xs font-black text-[#100d0c] transition-colors hover:border-[#c8101a] hover:text-[#c8101a]"
          >
            Reiniciar filtros
          </button>
        </div>

        {/* Use Case Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setUseCase("all")}
            className={`rounded-full px-4 py-2 text-xs font-black transition-all ${
              useCase === "all"
                ? "bg-[#100d0c] text-[#ece0d8]"
                : "border border-[#100d0c]/15 bg-[#f6eee9] text-[#100d0c] hover:border-[#c8101a]"
            }`}
          >
            Todos los usos ({SCALE_CATALOG.length})
          </button>
          {USE_CASE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setUseCase(opt.id)}
              className={`rounded-full px-4 py-2 text-xs font-black transition-all ${
                useCase === opt.id
                  ? "bg-[#c8101a] text-white"
                  : "border border-[#100d0c]/15 bg-[#f6eee9] text-[#100d0c] hover:border-[#c8101a]"
              }`}
            >
              {opt.icon} {opt.label}
            </button>
          ))}
        </div>

        {/* Technical Selectors */}
        <div className="mt-5 grid gap-4 rounded-[1.75rem] border border-[#100d0c]/12 bg-[#f6eee9] p-5 sm:grid-cols-3">
          <label className="block space-y-1.5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
              Capacidad máxima
            </span>
            <select
              value={capacityBand}
              onChange={(e) => setCapacityBand(e.target.value)}
              className="w-full rounded-xl border border-[#100d0c]/15 bg-white px-3.5 py-2.5 text-sm font-bold text-[#100d0c] focus:border-[#c8101a] focus:outline-none"
            >
              {CAPACITY_BANDS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
              Precisión / División (d)
            </span>
            <select
              value={precisionBand}
              onChange={(e) => setPrecisionBand(e.target.value)}
              className="w-full rounded-xl border border-[#100d0c]/15 bg-white px-3.5 py-2.5 text-sm font-bold text-[#100d0c] focus:border-[#c8101a] focus:outline-none"
            >
              {PRECISION_BANDS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
              Dimensiones / Formato
            </span>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as "all" | PlatformFormat)}
              className="w-full rounded-xl border border-[#100d0c]/15 bg-white px-3.5 py-2.5 text-sm font-bold text-[#100d0c] focus:border-[#c8101a] focus:outline-none"
            >
              {FORMAT_OPTIONS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>

          <div className="flex flex-wrap items-center gap-2 pt-1 sm:col-span-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/65">
              Requisitos extra:
            </span>
            {FEATURE_OPTIONS.map((feat) => {
              const active = selectedFeatures.includes(feat.id);
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => toggleFeature(feat.id)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                    active
                      ? "bg-[#0a2a9c] text-white"
                      : "border border-[#100d0c]/15 bg-white text-[#100d0c]/80 hover:border-[#0a2a9c]"
                  }`}
                >
                  {active ? "✓ " : "+ "}
                  {feat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter */}
        <p className="mt-6 font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/65">
          {results.length} {results.length === 1 ? "equipo recomendado" : "equipos recomendados"}
        </p>

        {results.length === 0 ? (
          <div className="mt-4 rounded-3xl border border-[#100d0c]/12 bg-[#f6eee9] p-8 text-center">
            <p className="text-lg font-black text-[#100d0c]">
              Ningún equipo combina todos esos filtros simultáneamente.
            </p>
            <p className="mt-2 text-sm text-[#100d0c]/75">
              En metrología, una mayor capacidad máxima (p. ej. 200 kg) siempre reduce la división
              mínima disponible. Relaja uno de los filtros o reinicia la búsqueda.
            </p>
            <button type="button" onClick={resetAll} className="btn mt-5 text-base">
              Ver todos los modelos
            </button>
          </div>
        ) : (
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {results.slice(0, 9).map((item) => {
              const hasPublishedReview = publishedSet.has(item.reviewSlug);
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-[1.75rem] border border-[#100d0c]/12 bg-[#faf5f2] p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a]/50 hover:bg-white hover:shadow-lg"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#100d0c] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#ece0d8]">
                        {item.brand}
                      </span>
                      <span className="rounded-full bg-[#ece0d8] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#100d0c]">
                        {item.capacityLabel} · {item.divisionLabel}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-black leading-snug text-[#100d0c]">
                      {item.name}
                    </h3>

                    <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl border border-[#100d0c]/10 bg-white p-3 font-mono text-[11px]">
                      <div>
                        <span className="block text-[#100d0c]/55">Máx.</span>
                        <strong className="text-[#100d0c]">{item.capacityLabel}</strong>
                      </div>
                      <div>
                        <span className="block text-[#100d0c]/55">Precisión (d)</span>
                        <strong className="text-[#c8101a]">{item.divisionLabel}</strong>
                      </div>
                      <div className="col-span-2 border-t border-[#100d0c]/8 pt-2">
                        <span className="block text-[#100d0c]/55">Plataforma / Energía</span>
                        <strong className="text-[#100d0c]/90">
                          {item.platformSize} · {item.power}
                        </strong>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#100d0c]/80">{item.summary}</p>

                    {item.metrologyAlert && (
                      <p className="mt-3 rounded-xl border border-[#7a4a00]/25 bg-[#7a4a00]/[0.07] px-3 py-2 text-xs leading-relaxed text-[#7a4a00]">
                        <strong>Nota técnica:</strong> {item.metrologyAlert}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
                    {hasPublishedReview ? (
                      <Link
                        href={`/${item.reviewSlug}/`}
                        className="text-xs font-black text-[#0a2a9c] underline underline-offset-4 hover:text-[#c8101a]"
                      >
                        Leer análisis →
                      </Link>
                    ) : (
                      <Link
                        href={`/categoria/${item.cluster}/`}
                        className="text-xs font-black text-[#0a2a9c] underline underline-offset-4 hover:text-[#c8101a]"
                      >
                        Ver categoría →
                      </Link>
                    )}

                    <AmazonButton
                      queryES={item.queryES}
                      queryUS={item.queryUS}
                      label="Ver en Amazon"
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-1.5 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
