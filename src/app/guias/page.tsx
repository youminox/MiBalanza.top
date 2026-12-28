import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías, Rankings y Comparativas de Balanzas — ${SITE_DOMAIN}`,
  description:
    "Explora todas las comparativas, reseñas de modelos reales de Amazon y guías técnicas de calibración y metrología activas en MiBalanza.top.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasPage() {
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Todas las Guías y Comparativas"
      badge="Catálogo Activo · Balanzas y Básculas"
      description="Rankings pilares, análisis individuales de modelos de Amazon, comparativas cara a cara y manuales de calibración y mantenimiento."
      articles={articles}
      currentPage={1}
      basePath="/guias"
    />
  );
}
