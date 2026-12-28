import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio — ${SITE_DOMAIN}`,
  description:
    "Índice HTML completo de todas las categorías, herramientas y guías activas publicadas en MiBalanza.top.",
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-5xl space-y-10">
        <header className="rounded-[2.25rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Índice de Navegación HTML
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            Mapa del Sitio de {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#ece0d8]/80">
            Acceso directo a todas las páginas principales, herramientas interactivas, categorías y
            las {published.length} publicaciones activas e indexables actualmente.
          </p>
        </header>

        <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm">
          <h2 className="text-2xl font-black text-[#100d0c]">Páginas Clave y Herramientas</h2>
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <li>
              <Link href="/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">
                Inicio — {SITE_DOMAIN}
              </Link>
            </li>
            <li>
              <Link href="/selector/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">
                Selector Interactivo de Balanzas y Básculas
              </Link>
            </li>
            <li>
              <Link href="/conversor-peso/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">
                Conversor de Unidades de Peso, Panadería y Café
              </Link>
            </li>
            <li>
              <Link href="/guias/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">
                Directorio Completo de Guías ({published.length} activas)
              </Link>
            </li>
            <li>
              <Link
                href="/carlos-eden-lingan-borja/"
                className="font-bold text-[#0a2a9c] hover:text-[#c8101a]"
              >
                Propietario y Fundador — CARLOS EDEN LINGAN BORJA
              </Link>
            </li>
            <li>
              <Link href="/sobre-nosotros/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">
                Sobre Nosotros y Metodología Editorial
              </Link>
            </li>
            <li>
              <Link
                href="/aviso-afiliados-amazon/"
                className="font-bold text-[#0a2a9c] hover:text-[#c8101a]"
              >
                Aviso de Afiliados de Amazon
              </Link>
            </li>
            <li>
              <Link
                href="/politica-de-privacidad/"
                className="font-bold text-[#0a2a9c] hover:text-[#c8101a]"
              >
                Política de Privacidad
              </Link>
            </li>
            <li>
              <Link
                href="/terminos-y-condiciones/"
                className="font-bold text-[#0a2a9c] hover:text-[#c8101a]"
              >
                Términos y Condiciones
              </Link>
            </li>
            <li>
              <Link href="/aviso-legal/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">
                Aviso Legal y Contacto
              </Link>
            </li>
          </ul>
        </div>

        {CLUSTERS.map((cluster) => {
          const items = published.filter((a) => a.cluster === cluster.id);
          return (
            <div
              key={cluster.id}
              className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-black text-[#100d0c]">
                  <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c8101a]">
                    {cluster.icon} {cluster.name}
                  </Link>
                </h2>
                <span className="rounded-full bg-[#ece0d8] px-3 py-0.5 font-mono text-xs font-bold text-[#100d0c]">
                  {items.length} activas
                </span>
              </div>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                {items.map((art) => (
                  <li key={art.slug}>
                    <Link
                      href={`/${art.slug}/`}
                      className="text-[#100d0c]/85 transition-colors hover:text-[#c8101a]"
                    >
                      {art.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
