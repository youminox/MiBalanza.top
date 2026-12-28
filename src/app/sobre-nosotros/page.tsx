import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description: `Cómo investigamos, comparamos y evaluamos balanzas y básculas en ${SITE_DOMAIN}. Rigor metrológico, transparencia de afiliados y equipo editorial liderado por ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2.25rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Metodología Editorial E-E-A-T
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            Cómo investigamos y evaluamos las balanzas en {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#ece0d8]/82">
            Publicación técnica independiente propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-white underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}), dedicada exclusivamente al universo del pesaje doméstico,
            gastronómico, científico, comercial e industrial.
          </p>
        </header>

        <article className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[16px] leading-relaxed text-[#100d0c]/85 shadow-sm sm:p-10">
          <h2 className="text-2xl font-black text-[#100d0c]">
            1. Criterios técnicos reales (sin copiar fichas comerciales)
          </h2>
          <p>
            Antes de recomendar cualquier modelo comercializado en Amazon España o Amazon USA /
            Latinoamérica, contrastamos cinco variables críticas: <strong>capacidad máxima</strong>{" "}
            y margen de sobrecarga, <strong>división mínima real (d)</strong> frente al umbral de
            arranque en pesos bajos, <strong>velocidad de estabilización y repetibilidad</strong> de
            la celda de carga, <strong>ergonomía de lectura</strong> (visores extraíbles,
            retroiluminación, botones físicos vs táctiles) y <strong>mantenimiento / energía</strong>{" "}
            (calibración externa con pesas OIML, USB-C, dinamo o pilas estándar).
          </p>

          <h2 className="text-2xl font-black text-[#100d0c]">
            2. Seguridad normativa y metrológica
          </h2>
          <p>
            En balanzas comerciales distinguimos siempre entre equipos aptos para venta directa al
            público (Marcado CE + M en Europa, verificación legal en Latam) y balanzas económicas
            exclusivas para control interno. En básculas de bioimpedancia advertimos claramente las
            limitaciones del método BIA y las contraindicaciones en personas con marcapasos o
            desfibriladores implantados.
          </p>

          <h2 className="text-2xl font-black text-[#100d0c]">
            3. Independencia editorial y financiación
          </h2>
          <p>
            {SITE_DOMAIN} se financia mediante el Programa de Afiliados de Amazon y publicidad de
            Google AdSense. Ningún fabricante puede pagar por figurar en el puesto #1 de nuestros
            rankings ni por eliminar sus puntos débiles de nuestras reseñas.
          </p>

          <div className="rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9] p-5 text-sm">
            <strong>Contacto editorial:</strong> {LEGAL_OWNER.name} · {LEGAL_OWNER.address} ·{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
