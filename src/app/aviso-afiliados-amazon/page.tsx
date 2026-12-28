import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description: `Declaración de transparencia del Programa de Afiliados de Amazon en ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosAmazonPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2.25rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <h1 className="text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            Aviso de Afiliados de Amazon
          </h1>
          <p className="mt-3 text-sm text-[#ece0d8]/75">
            Cumplimiento oficial del Acuerdo Operativo · {SITE_DOMAIN}
          </p>
        </header>

        <article className="space-y-5 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[15.5px] leading-relaxed text-[#100d0c]/85 shadow-sm sm:p-10">
          <p className="rounded-2xl border-l-4 border-[#c8101a] bg-[#f6eee9] p-5 font-bold text-[#100d0c]">
            En calidad de Afiliado de Amazon, {SITE_DOMAIN} (propiedad de {LEGAL_OWNER.name})
            obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.
          </p>

          <p>
            {SITE_DOMAIN} participa en el Programa de Afiliados de Amazon EU (España,{" "}
            <code>amazon.es</code>) y en el Programa de Afiliados de Amazon Services LLC (Estados
            Unidos y Latinoamérica, <code>amazon.com</code>), programas de publicidad diseñados para
            ofrecer a los sitios web un modo de obtener comisiones por publicidad mediante enlaces a
            Amazon.
          </p>

          <p>
            Cuando haces clic en uno de nuestros enlaces hacia Amazon (todos etiquetados con{" "}
            <code>rel=&quot;nofollow sponsored&quot;</code>) y completas una compra válida, recibimos
            una pequeña comisión que nos permite mantener gratuitas las herramientas de selección y
            conversión y actualizar nuestras guías. <strong>El precio para ti es exactamente el mismo</strong>{" "}
            que entrando directamente en Amazon.
          </p>

          <p>
            Amazon y el logotipo de Amazon son marcas registradas de Amazon.com, Inc. o de sus
            filiales. Para cualquier consulta escribe a{" "}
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
