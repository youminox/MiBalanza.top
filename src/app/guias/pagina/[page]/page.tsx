import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pNum = Number.parseInt(page, 10) || 1;
  return {
    title: `Guías y Comparativas de Balanzas — Página ${pNum} | ${SITE_DOMAIN}`,
    description:
      "Catálogo paginado de comparativas comerciales y guías técnicas de balanzas y básculas.",
    alternates: { canonical: `${SITE_URL}/guias/pagina/${pNum}/` },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pNum = Number.parseInt(page, 10);
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isFinite(pNum) || pNum < 1 || pNum > totalPages) notFound();

  return (
    <ClusterHubView
      title="Todas las Guías y Comparativas"
      badge="Catálogo Activo · Balanzas y Básculas"
      description="Rankings pilares, análisis individuales de modelos de Amazon, comparativas cara a cara y manuales de calibración y mantenimiento."
      articles={articles}
      currentPage={pNum}
      basePath="/guias"
    />
  );
}
