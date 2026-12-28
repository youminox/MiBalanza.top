import type { Metadata } from "next";
import WeightUnitConverter from "@/components/WeightUnitConverter";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Conversor de Unidades de Peso, Porcentaje Panadero y Ratio Café — ${SITE_DOMAIN}`,
  description:
    "Convierte gramos, kilogramos, miligramos, onzas, libras, quilates, onzas troy y arrobas al instante. Incluye calculadora de masa madre y ratio de café.",
  alternates: { canonical: `${SITE_URL}/conversor-peso/` },
};

export default function ConversorPesoPage() {
  return (
    <div className="pt-16">
      <WeightUnitConverter />
    </div>
  );
}
