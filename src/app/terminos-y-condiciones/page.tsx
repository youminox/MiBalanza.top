import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso — ${SITE_DOMAIN}`,
  description: `Condiciones de uso, propiedad intelectual y limitación de responsabilidad de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosCondicionesPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2.25rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <h1 className="text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            Términos y Condiciones
          </h1>
          <p className="mt-3 text-sm text-[#ece0d8]/75">
            Titular: {LEGAL_OWNER.name} · {LEGAL_OWNER.address}
          </p>
        </header>

        <article className="space-y-5 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[15.5px] leading-relaxed text-[#100d0c]/85 shadow-sm sm:p-10">
          <h2 className="text-xl font-black text-[#100d0c]">1. Aceptación y titularidad</h2>
          <p>
            El acceso y uso de <strong>{SITE_DOMAIN}</strong> implica la aceptación de estos
            términos. La web es propiedad de <strong>{LEGAL_OWNER.name}</strong>, con domicilio en{" "}
            <strong>{LEGAL_OWNER.address}</strong> y correo{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">
            2. Carácter informativo y metrológico de las guías
          </h2>
          <p>
            Todo el contenido de {SITE_DOMAIN} (guías de calibración, tablas de bioimpedancia,
            conversor de unidades y comparativas) tiene fines estrictamente informativos y
            orientativos. En aplicaciones médicas, pediátricas, farmacéuticas o de metrología legal
            comercial, el usuario debe consultar siempre con profesionales acreditados y con la
            normativa vigente de su país.
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">3. Precios y disponibilidad en Amazon</h2>
          <p>
            Los rangos de precio orientativos mencionados en nuestras reseñas pueden variar en
            cualquier momento en Amazon.es o Amazon.com. La compraventa, el envío, la factura y la
            garantía son gestionados exclusivamente por Amazon o el vendedor correspondiente.
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">4. Propiedad intelectual</h2>
          <p>
            Los textos, herramientas interactivas, ilustraciones técnicas y estructura editorial de{" "}
            {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.name}. Las marcas y nombres de modelos
            analizados pertenecen a sus respectivos fabricantes y se mencionan con fines
            informativos y comparativos.
          </p>
        </article>
      </div>
    </section>
  );
}
