import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster, page } = await params;
  const meta = getClusterById(cluster);
  const pNum = Number.parseInt(page, 10) || 1;
  if (!meta) return { title: "Categoría no encontrada", robots: { index: false, follow: false } };
  return {
    title: `${meta.seoTitle} — Página ${pNum}`,
    description: meta.seoDescription,
    alternates: { canonical: `${SITE_URL}/categoria/${meta.id}/pagina/${pNum}/` },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster, page } = await params;
  const meta = getClusterById(cluster);
  if (!meta) notFound();

  const pNum = Number.parseInt(page, 10);
  const articles = getPublishedArticlesByCluster(meta.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isFinite(pNum) || pNum < 1 || pNum > totalPages) notFound();

  return (
    <ClusterHubView
      title={meta.name}
      badge={meta.badge}
      description={meta.description}
      articles={articles}
      currentPage={pNum}
      basePath={`/categoria/${meta.id}`}
    />
  );
}
