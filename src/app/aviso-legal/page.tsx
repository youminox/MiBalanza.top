import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description: `Información legal del titular de ${SITE_DOMAIN}: ${LEGAL_OWNER.name}, domicilio en ${LEGAL_OWNER.address} y contacto oficial ${LEGAL_OWNER.email}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2.25rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <h1 className="text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            Aviso Legal y Contacto
          </h1>
          <p className="mt-3 text-sm text-[#ece0d8]/75">
            Identificación del titular y canal directo de atención · {SITE_DOMAIN}
          </p>
        </header>

        <article className="space-y-5 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[15.5px] leading-relaxed text-[#100d0c]/85 shadow-sm sm:p-10">
          <h2 className="text-xl font-black text-[#100d0c]">Datos identificativos del titular</h2>
          <ul className="space-y-2 rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9] p-5 text-sm">
            <li>
              <strong>Sitio web:</strong> {SITE_DOMAIN} ({SITE_URL})
            </li>
            <li>
              <strong>Propietario y responsable editorial:</strong>{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
                {LEGAL_OWNER.name}
              </Link>
            </li>
            <li>
              <strong>Domicilio:</strong> {LEGAL_OWNER.address}
            </li>
            <li>
              <strong>Correo electrónico de contacto:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>

          <h2 className="text-xl font-black text-[#100d0c]">Contacto directo</h2>
          <p>
            Si detectas algún dato técnico desactualizado, deseas proponer el análisis de una balanza
            o necesitas comunicarte con la administración de {SITE_DOMAIN}, escríbenos directamente a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </article>
      </div>
    </section>
  );
}
