export const SITE_DOMAIN = "MiBalanza.top";
export const SITE_NAME = "Mi Balanza";
export const SITE_URL = "https://mibalanza.top";
export const SITE_TAGLINE =
  "Guía de Balanzas y Básculas: Selector Interactivo, Conversor de Peso y Comparativas";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-28";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  officialUrl: "https://charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "basculas-inteligentes-bano",
    name: "Básculas de Baño, Bioimpedancia e Inteligentes",
    shortName: "Baño y Bioimpedancia",
    icon: "⚖️",
    badge: "Renpho · Xiaomi S400 · Withings · Garmin Index S2 · Eufy · Omron · Tanita · Beurer",
    accent: "#0a2a9c",
    description:
      "Análisis técnicos de básculas inteligentes Wi-Fi y Bluetooth, bioimpedancia de 4 y 8 electrodos con manillar, composición corporal y guías para interpretar grasa visceral, músculo y agua corporal.",
    seoTitle: "Básculas de Baño Inteligentes y de Bioimpedancia (Renpho, Xiaomi, Withings, Tanita, Garmin)",
    seoDescription:
      "Compara Renpho Elis 1, Xiaomi S400, Withings Body Smart y Scan, Garmin Index S2, Omron Viva, Tanita BC-545N y Eufy P3 en Amazon España y USA/Latam.",
  },
  {
    id: "balanzas-cocina-reposteria",
    name: "Balanzas de Cocina, Panadería y Nutrición",
    shortName: "Cocina y Panadería",
    icon: "🥖",
    badge: "Etekcity EK6015 · Ozeri Pronto · OXO · MyWeigh KD-8000 · KitchenAid · Zwilling · Soehnle",
    accent: "#c8101a",
    description:
      "Comparativas de balanzas digitales de cocina, modelos de alta capacidad para masa madre y panadería con porcentaje panadero, cucharas báscula, básculas nutricionales de macros y equivalencias en gramos.",
    seoTitle: "Balanzas y Básculas de Cocina Digitales, Repostería y Masa Madre (Etekcity, OXO, MyWeigh)",
    seoDescription:
      "Analizamos Etekcity EK6015, Ozeri Pronto, OXO Good Grips 11 lb, MyWeigh KD-8000, KitchenAid Dual Platform, Zwilling Enfinigy y Soehnle Page Profi 300.",
  },
  {
    id: "balanzas-cafe-barista",
    name: "Balanzas para Café de Especialidad y Baristas",
    shortName: "Café y Barista",
    icon: "☕",
    badge: "Timemore Black Mirror · Acaia Pearl & Lunar · Hario V60 · Wacaco · Fellow Tally · Felicita",
    accent: "#7a4a00",
    description:
      "Reseñas de balanzas barista de 0.1 g con temporizador automático, medición de caudal (flow rate) y tamaño compacto para bandejas de espresso, junto a guías de ratios V60, Chemex y calibración de espresso.",
    seoTitle: "Balanzas para Café de Especialidad, Espresso y Pour-Over (Timemore, Acaia, Hario, Wacaco)",
    seoDescription:
      "Compara Timemore Black Mirror Basic 2 y Nano, Acaia Lunar y Pearl, Hario V60 Drip Scale, Fellow Tally Pro, Felicita Arc y Wacaco Exagram en Amazon.",
  },
  {
    id: "balanzas-precision-joyeria-laboratorio",
    name: "Balanzas de Precisión 0.001 g, Joyería y Laboratorio",
    shortName: "Precisión 0.001 g",
    icon: "🔬",
    badge: "Smart Weigh GEM20 · AWS Gemini-20 · Triton T3 · Kern PCB · Ohaus Scout · Pesas OIML",
    accent: "#100d0c",
    description:
      "Equipos de 0.01 g, 0.001 g y analíticos para joyería, oro, quilates, laboratorio, cosmética y resina epoxi, junto a manuales de calibración con pesas patrón OIML, control de estática y celdas de carga.",
    seoTitle: "Balanzas de Precisión 0.01g y 0.001g (Miligrameras), Joyería y Laboratorio (Kern, Ohaus, AWS)",
    seoDescription:
      "Compara Smart Weigh GEM20, AWS Gemini-20, MyWeigh Triton T3, Kern PCB, Ohaus Scout STX, U.S. Solid analíticas y kits de pesas patrón M1/F1.",
  },
  {
    id: "balanzas-comerciales-negocios",
    name: "Balanzas Comerciales Peso-Precio-Importe y Ticket",
    shortName: "Comercio y Tiendas",
    icon: "🏪",
    badge: "Baxtran CE · Rhino BAR-8X · Torrey L-PCR · Steinberg Systems · Vevor · Epelsa · Camry",
    accent: "#c8101a",
    description:
      "Guías de compra para fruterías, carnicerías, mercados y tiendas a granel: balanzas con doble visor, memorias PLU, impresora de tickets y etiquetas EAN-13, y normativa legal de homologación CE / NOM / INACAL.",
    seoTitle: "Balanzas Comerciales Peso-Precio-Importe, Homologadas CE y con Ticket (Baxtran, Rhino, Torrey)",
    seoDescription:
      "Analizamos balanzas comerciales Baxtran homologadas, Rhino BAR-8X, Torrey L-PCR, Steinberg Systems, Vevor, Epelsa y Camry para negocios y tiendas.",
  },
  {
    id: "basculas-industriales-paqueteria",
    name: "Básculas Industriales de Plataforma, Gancho y Paquetería",
    shortName: "Industria y Envíos",
    icon: "📦",
    badge: "Steinberg SBS-PF-300 · Vevor 300/500kg · MyWeigh Ultraship · Dymo USB · Kern Cuentapiezas",
    accent: "#0a2a9c",
    description:
      "Plataformas industriales plegables y en acero inoxidable IP65/IP68, dinamómetros de grúa, balanzas cuentapiezas de inventario y básculas postales e-commerce junto al cálculo de peso volumétrico.",
    seoTitle: "Básculas Industriales de Plataforma 300kg/500kg, Paquetería y Gancho Grúa (Steinberg, Vevor, Dymo)",
    seoDescription:
      "Compara Steinberg Systems SBS-PF-300 y SBS-KW, Vevor plataforma industrial, Rhino BAP-100, MyWeigh Ultraship 75, Dymo M10/S100 y balanzas cuentapiezas.",
  },
  {
    id: "basculas-equipaje-portatiles",
    name: "Básculas Digitales de Equipaje, Pesca y Portátiles",
    shortName: "Equipaje y Viaje",
    icon: "🧳",
    badge: "Etekcity EL11 · Beurer LS 20 Eco · Camry EL10 · Fretoo · Rapala Pesca · Park Tool",
    accent: "#7a4a00",
    description:
      "Pesamaletas digitales de 50 kg y modelos sin pilas por dinamo aptos para cabina, básculas colgantes de pesca deportiva y ciclismo, límites de equipaje por aerolínea y normativa de baterías.",
    seoTitle: "Básculas Digitales para Maletas y Equipaje 50kg, Pesca y Portátiles (Etekcity, Beurer, Rapala)",
    seoDescription:
      "Compara Etekcity EL11, Beurer LS 10 y LS 20 Eco sin pilas, Camry EL10, Fretoo 50 kg, Rapala de pesca y Park Tool DS-1 en Amazon.",
  },
  {
    id: "basculas-bebes-mascotas-medico",
    name: "Básculas para Bebés, Mascotas y Pesaje Clínico",
    shortName: "Bebés y Mascotas",
    icon: "🐾",
    badge: "Beurer BY 80 & BY 90 · Momcozy · Salter 914 · Seca 354 & 803 · Veterinaria Inox 200kg",
    accent: "#9e3315",
    description:
      "Básculas pediátricas con función Hold antimovimiento para recién nacidos y lactancia, plataformas veterinarias antideslizantes para perros y gatos, básculas clínicas con tallímetro y protocolos de pesaje.",
    seoTitle: "Básculas para Bebés, Recién Nacidos, Mascotas y Clínicas (Beurer BY80/BY90, Momcozy, Seca)",
    seoDescription:
      "Compara Beurer BY 80 y BY 90 Bluetooth, Momcozy Baby Scale, Salter 914, Seca 354 y 803 y plataformas veterinarias para perros grandes en Amazon.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
