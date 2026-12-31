import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RavelScaleScrollFilm from "@/components/home/RavelScaleScrollFilm";
import RavelScaleShowcaseSection from "@/components/home/RavelScaleShowcaseSection";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";
import ScaleSelectorTool from "@/components/ScaleSelectorTool";
import WeightUnitConverter from "@/components/WeightUnitConverter";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Guía de Balanzas y Básculas, Selector y Conversor de Peso`,
  description:
    "Guía especializada en español sobre balanzas y básculas de cocina, bioimpedancia inteligente, café barista, precisión 0.001g, comercio, industria y equipaje. Selector interactivo y conversor de unidades.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Balanzas, Básculas, Calibración y Selector Interactivo`,
    description:
      "Elige la balanza exacta según capacidad y precisión, convierte unidades de peso y compara modelos reales de Amazon España y USA/Latam.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Qué diferencia hay entre una báscula de baño de 4 electrodos y una de 8 electrodos con manillar?",
    a: "Las básculas de 4 electrodos miden la bioimpedancia únicamente por las piernas y estiman el tren superior por algoritmo; las de 8 electrodos con manillar (como Tanita BC-545N, Omron BF511 o Huawei Scale 3 Pro) cierran el circuito por brazos y piernas ofreciendo composición segmentada por extremidades y torso.",
  },
  {
    q: "¿Sirve una balanza de cocina de 1 g para pesar levadura seca, especias o café espresso?",
    a: "No con fiabilidad. La mayoría de básculas de cocina de 5 kg con división de 1 g presentan un umbral de arranque o deriva de ±2 g por debajo de los 5 g. Para levadura, sal fina, café de especialidad o suplementos necesitas una resolución de 0.1 g (o una doble plataforma como la KitchenAid KQ909).",
  },
  {
    q: "¿Cuándo exige la ley una balanza comercial homologada (Marcado CE + M)?",
    a: "Siempre que cobres al cliente directamente en función del peso mostrado en mostrador (fruterías, carnicerías, pescaderías, panaderías o tiendas a granel abiertas al público). Una balanza económica sin sello metrológico CE + M solo es legal para control interno, inventarios o recetas en trastienda.",
  },
  {
    q: "¿Cómo puedo saber si mi balanza digital está bien calibrada sin pesa patrón?",
    a: "Como comprobación orientativa rápida puedes usar monedas nuevas de curso legal (por ejemplo, una moneda de 1 euro pesa 7.50 g y una de 2 euros pesa 8.50 g) o 500 ml de agua pura a temperatura ambiente (500 g exactos tras tarar el recipiente). Sin embargo, para calibración real de equipos 0.01 g o 0.001 g debes usar pesas patrón OIML clase M1 o F1.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.shortName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Ravel-Style Pinned Scroll-Scrubbed Metrology Film (700svh) + Fixed Calibration Sphere Rail */}
      <RavelScaleScrollFilm />

      {/* 2. Ravel-Style 2-Row Showcase + Self-Drawing Continuous Crimson Balance Thread */}
      <RavelScaleShowcaseSection />

      {/* 2b. Live Amazon Creators ES Flagship Scales Showcase (Strict Hybrid Mode) */}
      <AmazonHomeShowcase />

      {/* 3. Interactive Scale & Balance Selector */}
      <ScaleSelectorTool publishedSlugs={publishedSlugs} />

      {/* 4. Precision Weight Unit Converter + Baker's % & Coffee Ratio Calculators */}
      <WeightUnitConverter />

      {/* 5. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Rankings y Modelos Estrella · Selección Visual
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Comparativas con foto real.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Los 20 análisis comerciales clave de nuestra guía: rankings pilares y pruebas
                  técnicas de Renpho, Xiaomi, Withings, Garmin, Etekcity, MyWeigh, Timemore, Acaia,
                  Smart Weigh, Baxtran y Steinberg Systems en Amazon.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver catálogo completo ({published.length} activas)
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal=""
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                        {item.transactionalSubtype
                          ? SUBTYPE_LABELS[item.transactionalSubtype]
                          : "Comparativa"}
                      </span>
                      <h3 className="mt-2.5 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-xs font-black text-[#0a2a9c] group-hover:text-[#c8101a]">
                      Leer análisis →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. 8 Thematic Weighing Silos / Categories */}
      <section
        id="categorias"
        className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24"
      >
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Arquitectura de Silos · 8 Categorías Especializadas
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Explora cada categoría de pesaje.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Cada silo agrupa sus rankings pilares, análisis de modelos concretos, guías de marca,
              duelos cara a cara y tutoriales de calibración, mantenimiento y metrología.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((cluster) => (
              <Link
                key={cluster.id}
                href={`/categoria/${cluster.id}/`}
                data-reveal=""
                className="group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-[#f6eee9] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a] hover:bg-white hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{cluster.icon}</span>
                    <span className="rounded-full bg-[#100d0c] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#ece0d8]">
                      {countByCluster.get(cluster.id) || 0} guías
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-black tracking-tight text-[#100d0c] group-hover:text-[#c8101a]">
                    {cluster.shortName}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-[#0a2a9c]">{cluster.badge}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#100d0c]/78">
                    {cluster.description}
                  </p>
                </div>
                <p className="mt-5 text-xs font-black text-[#c8101a]">Explorar categoría →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Trending Informational Guides (Google Trends) */}
      {featuredInfos.length > 0 && (
        <section
          id="tendencias"
          className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Calibración, Bioimpedancia, Metrología y Tendencias
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-5xl">
                  Guías técnicas sin relleno.
                </h2>
              </div>
              <Link href="/guias/" className="more">
                Ver todas las guías
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#100d0c]/12 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#0a2a9c] hover:shadow-md"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0a2a9c]">
                      Guía Metrológica · {art.readTime}
                    </span>
                    <h3 className="mt-2 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#100d0c]/75">
                      {art.metaDescription}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-black text-[#100d0c] group-hover:text-[#c8101a]">
                    Leer guía →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. E-E-A-T Methodology & Home FAQs */}
      <section className="relative z-10 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-flex rounded-full bg-[#7a4a00]/12 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#7a4a00]">
              Cómo Investigamos y Evaluamos
            </span>
            <h2 className="ravel-h text-4xl sm:text-5xl">Rigor metrológico real.</h2>
            <p className="text-base leading-relaxed text-[#100d0c]/82">
              Cada reseña y recomendación en {SITE_DOMAIN} contrasta capacidad máxima, división
              mínima real (d), repetibilidad de galgas extensométricas, protocolos de bioimpedancia
              y normativa de verificación comercial CE / NOM / INACAL.
            </p>
            <div className="pt-2">
              <Link href="/sobre-nosotros/" className="more">
                Conoce nuestra metodología editorial
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {HOME_FAQS.map((item, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group rounded-2xl border border-[#100d0c]/12 bg-[#f6eee9] p-5 open:border-[#c8101a]/45 open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-black text-[#100d0c]">
                  <span>{item.q}</span>
                  <span className="text-[#c8101a] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#100d0c]/82">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
