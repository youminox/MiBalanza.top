import type { Metadata } from "next";
import ScaleSelectorTool from "@/components/ScaleSelectorTool";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Selector Interactivo de Balanzas y Básculas — ${SITE_DOMAIN}`,
  description:
    "Filtra y elige tu balanza o báscula ideal según capacidad máxima, precisión (0.001 g a 100 g), tamaño de plataforma, homologación CE y uso real en Amazon.",
  alternates: { canonical: `${SITE_URL}/selector/` },
};

export default function SelectorPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);
  return (
    <div className="pt-16">
      <ScaleSelectorTool publishedSlugs={publishedSlugs} />
    </div>
  );
}
