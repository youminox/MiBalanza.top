"use client";

import { useState } from "react";

interface WeightUnit {
  id: string;
  symbol: string;
  label: string;
  group: "Métrico" | "Anglosajón" | "Joyería / Lab" | "Tradicional";
  gramsPerUnit: number;
}

const WEIGHT_UNITS: WeightUnit[] = [
  { id: "mg", symbol: "mg", label: "Miligramos (mg)", group: "Métrico", gramsPerUnit: 0.001 },
  { id: "g", symbol: "g", label: "Gramos (g)", group: "Métrico", gramsPerUnit: 1 },
  { id: "kg", symbol: "kg", label: "Kilogramos (kg)", group: "Métrico", gramsPerUnit: 1000 },
  { id: "t", symbol: "t", label: "Toneladas métricas (t)", group: "Métrico", gramsPerUnit: 1000000 },
  { id: "oz", symbol: "oz", label: "Onzas avoirdupois (oz)", group: "Anglosajón", gramsPerUnit: 28.349523125 },
  { id: "lb", symbol: "lb", label: "Libras (lb)", group: "Anglosajón", gramsPerUnit: 453.59237 },
  { id: "st", symbol: "st", label: "Stones UK (st)", group: "Anglosajón", gramsPerUnit: 6350.29318 },
  { id: "ct", symbol: "ct", label: "Quilates gemología (ct)", group: "Joyería / Lab", gramsPerUnit: 0.2 },
  { id: "ozt", symbol: "ozt", label: "Onza troy oro/plata (ozt)", group: "Joyería / Lab", gramsPerUnit: 31.1034768 },
  { id: "dwt", symbol: "dwt", label: "Pennyweight joyería (dwt)", group: "Joyería / Lab", gramsPerUnit: 1.55517384 },
  { id: "gn", symbol: "gn", label: "Granos precisión (gn)", group: "Joyería / Lab", gramsPerUnit: 0.06479891 },
  { id: "arroba", symbol: "@", label: "Arroba comercial (11.502 kg)", group: "Tradicional", gramsPerUnit: 11502.3 },
  { id: "quintal", symbol: "qq", label: "Quintal métrico (100 kg)", group: "Tradicional", gramsPerUnit: 100000 },
];

function formatSmart(val: number): string {
  if (!Number.isFinite(val)) return "0";
  if (val === 0) return "0";
  if (Math.abs(val) >= 1000) {
    return val.toLocaleString("es-ES", { maximumFractionDigits: 2 });
  }
  if (Math.abs(val) >= 1) {
    return val.toLocaleString("es-ES", { maximumFractionDigits: 4 });
  }
  return val.toLocaleString("es-ES", { maximumFractionDigits: 6 });
}

export default function WeightUnitConverter() {
  const [tab, setTab] = useState<"unidades" | "panaderia" | "cafe">("unidades");

  // Unit converter state
  const [amountStr, setAmountStr] = useState("100");
  const [fromUnitId, setFromUnitId] = useState("g");

  // Baker's percentage state
  const [flourGrams, setFlourGrams] = useState(500);
  const [hydrationPct, setHydrationPct] = useState(70);
  const [starterPct, setStarterPct] = useState(20);
  const [saltPct, setSaltPct] = useState(2);

  // Barista coffee ratio state
  const [coffeeGrams, setCoffeeGrams] = useState(18);
  const [ratioDenominator, setRatioDenominator] = useState(16);

  const amount = Math.max(0, Number.parseFloat(amountStr.replace(",", ".")) || 0);
  const fromUnit = WEIGHT_UNITS.find((u) => u.id === fromUnitId) || WEIGHT_UNITS[1];
  const baseGrams = amount * fromUnit.gramsPerUnit;

  const waterGrams = (flourGrams * hydrationPct) / 100;
  const starterGrams = (flourGrams * starterPct) / 100;
  const saltGrams = (flourGrams * saltPct) / 100;
  const totalDough = flourGrams + waterGrams + starterGrams + saltGrams;

  const targetWaterCoffee = coffeeGrams * ratioDenominator;

  return (
    <section
      id="conversor"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-[#ece0d8] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              Utilidades de Pesaje · Exactitud Instantánea
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Conversor de unidades de peso.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Convierte en tiempo real entre gramos, kilogramos, libras, onzas, quilates, onzas
              troy y arrobas, o calcula tus recetas exactas de masa madre y café de especialidad.
            </p>
          </div>

          <div className="inline-flex rounded-full border border-[#100d0c]/15 bg-white p-1 text-xs font-black">
            <button
              type="button"
              onClick={() => setTab("unidades")}
              className={`rounded-full px-4 py-2 transition-colors ${
                tab === "unidades" ? "bg-[#100d0c] text-[#ece0d8]" : "text-[#100d0c]/75"
              }`}
            >
              Unidades de Peso
            </button>
            <button
              type="button"
              onClick={() => setTab("panaderia")}
              className={`rounded-full px-4 py-2 transition-colors ${
                tab === "panaderia" ? "bg-[#c8101a] text-white" : "text-[#100d0c]/75"
              }`}
            >
              % Panadero
            </button>
            <button
              type="button"
              onClick={() => setTab("cafe")}
              className={`rounded-full px-4 py-2 transition-colors ${
                tab === "cafe" ? "bg-[#7a4a00] text-white" : "text-[#100d0c]/75"
              }`}
            >
              Ratio Café
            </button>
          </div>
        </div>

        {tab === "unidades" && (
          <div className="mt-8 rounded-[2rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm sm:p-8">
            <div className="grid gap-4 sm:grid-cols-12">
              <label className="block space-y-1.5 sm:col-span-5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/65">
                  Cantidad a convertir
                </span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={amountStr}
                  onChange={(e) => setAmountStr(e.target.value)}
                  className="w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf5f2] px-4 py-3 text-2xl font-black text-[#100d0c] focus:border-[#c8101a] focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5 sm:col-span-7">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/65">
                  Unidad de origen
                </span>
                <select
                  value={fromUnitId}
                  onChange={(e) => setFromUnitId(e.target.value)}
                  className="w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf5f2] px-4 py-3.5 text-lg font-bold text-[#100d0c] focus:border-[#c8101a] focus:outline-none"
                >
                  {WEIGHT_UNITS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.label} — {u.group}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: "1 oz → g", v: "1", u: "oz" },
                { label: "1 lb → g", v: "1", u: "lb" },
                { label: "1 ozt oro → g", v: "1", u: "ozt" },
                { label: "5 ct gema → g", v: "5", u: "ct" },
                { label: "23 kg maleta → lb", v: "23", u: "kg" },
                { label: "1 arroba → kg", v: "1", u: "arroba" },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setAmountStr(preset.v);
                    setFromUnitId(preset.u);
                  }}
                  className="rounded-full border border-[#100d0c]/12 bg-[#f6eee9] px-3 py-1 font-mono text-xs font-bold text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {WEIGHT_UNITS.map((u) => {
                const converted = baseGrams / u.gramsPerUnit;
                const isSource = u.id === fromUnit.id;
                return (
                  <div
                    key={u.id}
                    className={`rounded-2xl border p-4 transition-colors ${
                      isSource
                        ? "border-[#c8101a] bg-[#c8101a]/[0.06]"
                        : "border-[#100d0c]/10 bg-[#faf5f2]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase text-[#100d0c]/55">
                        {u.group}
                      </span>
                      <span className="rounded bg-[#100d0c] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#ece0d8]">
                        {u.symbol}
                      </span>
                    </div>
                    <p className="mt-2 truncate font-mono text-xl font-black text-[#100d0c]">
                      {formatSmart(converted)}
                    </p>
                    <p className="mt-0.5 text-xs text-[#100d0c]/70">{u.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === "panaderia" && (
          <div className="mt-8 grid gap-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h3 className="text-2xl font-black text-[#100d0c]">
                Calculadora de Porcentaje Panadero (Masa Madre)
              </h3>
              <p className="text-sm text-[#100d0c]/75">
                La harina siempre representa el 100%. Ajusta tu peso de harina y obtén al instante
                los gramos exactos para pesar sobre tu balanza de cocina.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-1">
                  <span className="font-mono text-xs font-bold uppercase text-[#100d0c]/65">
                    Harina total (g) — 100%
                  </span>
                  <input
                    type="number"
                    min="50"
                    step="50"
                    value={flourGrams}
                    onChange={(e) => setFlourGrams(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-xl border border-[#100d0c]/20 bg-[#faf5f2] px-3.5 py-2.5 font-mono text-lg font-black"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-mono text-xs font-bold uppercase text-[#100d0c]/65">
                    Hidratación / Agua (%)
                  </span>
                  <input
                    type="number"
                    min="40"
                    max="100"
                    value={hydrationPct}
                    onChange={(e) => setHydrationPct(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-xl border border-[#100d0c]/20 bg-[#faf5f2] px-3.5 py-2.5 font-mono text-lg font-black"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-mono text-xs font-bold uppercase text-[#100d0c]/65">
                    Masa madre / Fermento (%)
                  </span>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={starterPct}
                    onChange={(e) => setStarterPct(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-xl border border-[#100d0c]/20 bg-[#faf5f2] px-3.5 py-2.5 font-mono text-lg font-black"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-mono text-xs font-bold uppercase text-[#100d0c]/65">
                    Sal fina (%)
                  </span>
                  <input
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={saltPct}
                    onChange={(e) => setSaltPct(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-xl border border-[#100d0c]/20 bg-[#faf5f2] px-3.5 py-2.5 font-mono text-lg font-black"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl bg-[#100d0c] p-6 text-[#ece0d8] lg:col-span-6">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                  Fórmula Lista para Balanza
                </p>
                <dl className="mt-4 divide-y divide-white/12 font-mono text-sm">
                  <div className="flex justify-between py-2.5">
                    <dt>Harina (100%)</dt>
                    <dd className="font-black text-white">{flourGrams.toFixed(0)} g</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt>Agua ({hydrationPct}%)</dt>
                    <dd className="font-black text-white">{waterGrams.toFixed(1)} g</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt>Masa madre ({starterPct}%)</dt>
                    <dd className="font-black text-white">{starterGrams.toFixed(1)} g</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt>Sal ({saltPct}%)</dt>
                    <dd className="font-black text-[#ff9da2]">{saltGrams.toFixed(1)} g</dd>
                  </div>
                </dl>
              </div>
              <div className="mt-4 flex items-baseline justify-between border-t border-white/20 pt-4">
                <span className="text-sm font-bold text-[#ece0d8]/80">Peso total de la masa</span>
                <span className="font-mono text-3xl font-black text-white">
                  {totalDough.toFixed(0)} g
                </span>
              </div>
            </div>
          </div>
        )}

        {tab === "cafe" && (
          <div className="mt-8 grid gap-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h3 className="text-2xl font-black text-[#100d0c]">
                Calculadora de Ratio Café:Agua (0.1 g)
              </h3>
              <p className="text-sm text-[#100d0c]/75">
                Ajusta los gramos de café molido y elige tu método para clavar la receta con tu
                balanza barista con temporizador.
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Espresso 1:2", d: 2, g: 18 },
                  { label: "Lungo 1:3", d: 3, g: 18 },
                  { label: "AeroPress 1:14", d: 14, g: 15 },
                  { label: "V60 1:16", d: 16, g: 18 },
                  { label: "Chemex 1:17", d: 17, g: 30 },
                  { label: "Cold Brew 1:8", d: 8, g: 60 },
                ].map((m) => (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => {
                      setCoffeeGrams(m.g);
                      setRatioDenominator(m.d);
                    }}
                    className="rounded-full border border-[#100d0c]/15 bg-[#f6eee9] px-3 py-1 font-mono text-xs font-bold text-[#100d0c] hover:border-[#7a4a00] hover:text-[#7a4a00]"
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-1">
                  <span className="font-mono text-xs font-bold uppercase text-[#100d0c]/65">
                    Dosis de café (g)
                  </span>
                  <input
                    type="number"
                    min="5"
                    step="0.5"
                    value={coffeeGrams}
                    onChange={(e) => setCoffeeGrams(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-xl border border-[#100d0c]/20 bg-[#faf5f2] px-3.5 py-2.5 font-mono text-lg font-black"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-mono text-xs font-bold uppercase text-[#100d0c]/65">
                    Ratio (1 : X)
                  </span>
                  <input
                    type="number"
                    min="1"
                    max="25"
                    step="0.5"
                    value={ratioDenominator}
                    onChange={(e) =>
                      setRatioDenominator(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="w-full rounded-xl border border-[#100d0c]/20 bg-[#faf5f2] px-3.5 py-2.5 font-mono text-lg font-black"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl bg-[#100d0c] p-6 text-[#ece0d8] lg:col-span-6">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#d9a441]">
                  Extracción Objetivo en Balanza
                </p>
                <p className="mt-4 font-mono text-5xl font-black text-white">
                  {targetWaterCoffee.toFixed(1)} g
                </p>
                <p className="mt-2 text-sm text-[#ece0d8]/80">
                  {ratioDenominator <= 3.5
                    ? `Peso líquido en taza para ${coffeeGrams} g de café (ratio 1:${ratioDenominator}). Corta el espresso 1.5–2 g antes para compensar las gotas finales.`
                    : `Agua total de vertido para ${coffeeGrams} g de café (ratio 1:${ratioDenominator}). Pre-infusión (bloom) recomendada: ${(coffeeGrams * 2.5).toFixed(0)} g durante 35–45 s.`}
                </p>
              </div>
              <p className="mt-4 border-t border-white/15 pt-3 font-mono text-xs text-[#ece0d8]/65">
                Requiere balanza con resolución de 0.1 g y temporizador integrado.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
