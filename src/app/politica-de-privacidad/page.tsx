import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description: `Política de privacidad, cookies, Google AdSense, Amazon Afiliados y chat en línea de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaPrivacidadPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2.25rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <h1 className="text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            Política de Privacidad
          </h1>
          <p className="mt-3 text-sm text-[#ece0d8]/75">
            Última actualización: 28 de diciembre de 2026 · Titular: {LEGAL_OWNER.name}
          </p>
        </header>

        <article className="space-y-5 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[15.5px] leading-relaxed text-[#100d0c]/85 shadow-sm sm:p-10">
          <h2 className="text-xl font-black text-[#100d0c]">1. Responsable del tratamiento</h2>
          <p>
            El presente sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>,
            con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            . Puedes consultar los datos editoriales en la{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
              página oficial del propietario
            </Link>
            .
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">2. Datos recopilados y finalidad</h2>
          <p>
            La navegación por las guías, el selector de balanzas y el conversor de unidades no exige
            registro de usuario. Únicamente guardamos en el almacenamiento local del navegador
            (<code>localStorage</code>) tu preferencia de tienda Amazon (España o USA/Latam) y un
            identificador anónimo de sesión si decides utilizar voluntariamente el asistente de chat
            en línea para resolver dudas técnicas sobre balanzas.
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">
            3. Publicidad de Google AdSense y enlaces de Amazon Afiliados
          </h2>
          <p>
            {SITE_DOMAIN} utiliza Google AdSense para mostrar anuncios relevantes y enlaces del
            Programa de Afiliados de Amazon (Amazon.es y Amazon.com). Google y Amazon pueden emplear
            cookies o identificadores técnicos conforme a sus propias políticas de privacidad para
            medir impresiones o atribuir compras realizadas tras hacer clic en un enlace comercial.
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">4. Derechos del usuario</h2>
          <p>
            Puedes solicitar el acceso, rectificación o eliminación de cualquier consulta enviada por
            correo electrónico o chat escribiendo a{" "}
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
