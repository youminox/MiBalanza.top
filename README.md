# MiBalanza.top

Guía especializada en español sobre balanzas y básculas para hogares, cocinas, panadería, café de especialidad, bioimpedancia inteligente, joyería y laboratorio (`0.001 g`), comercios homologados, industria, paquetería, equipaje, bebés y mascotas. Incluye una portada interactiva inspirada en **Ravel Scroll Film** adaptada a la metrología (escenario fijado por scroll a 60fps con curva monótona cúbica de Hermite, riel rotatorio con esfera de calibración carmesí y línea continua SVG auto-dibujable), un **Selector Interactivo de Balanzas y Básculas**, un **Conversor Técnico de Unidades de Peso + Porcentaje Panadero y Ratio Café** y **300 guías SEO verificadas** con monetización geolocalizada en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura Técnica y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`, capa `server-only`).
- **Selector Interactivo (`/selector/` y Home `#selector`):** filtra por finalidad de uso, capacidad máxima (`20 g` a `500 kg`), división mínima `d` (`0.001 g` a `100 g`), formato de plataforma y requisitos clave (homologación `CE + M`, sin pilas/USB-C, Wi-Fi/Bluetooth, temporizador barista, resistencia `IP`).
- **Conversor Técnico de Peso (`/conversor-peso/` y Home `#conversor`):** conversión instantánea de `mg`, `g`, `kg`, `t`, `oz`, `lb`, `st`, quilates (`ct`), onzas troy (`ozt`), `dwt`, granos (`gn`), arroba y quintal + calculadoras de **Porcentaje Panadero** y **Ratio Café:Agua**.
- **300 Artículos Únicos (0% Canibalización · 8 Clusters):**
  - **160 artículos transaccionales** (`15 top-ranking`, `78 single-product`, `36 product-type`, `15 brand`, `16 vs-comparison`) con mínimo estricto de `1,100` palabras, tablas técnicas reales, pros/contras y tarjetas Amazon (`rel="nofollow sponsored"`).
  - **140 artículos informativos** enfocados en tendencias de búsqueda en español (calibración, bioimpedancia, códigos de error, metrología legal `CE + M`, peso volumétrico, masa madre, café V60/espresso, aerolíneas, lactancia y mascotas) con mínimo estricto de `850` palabras y `0` imágenes.
- **Imágenes WebP (`< 100 KB`):** exactamente **20 fotografías realistas** (`840×560`, `gpt-image-2.5-flare`, `quality: "low"`, `output_format: "webp"`) asignadas exclusivamente a los 20 artículos transaccionales estrella de la Ola Inicial para alimentar la galería visual de la Home.
- **Bóveda ISR en Vercel (`revalidate = 86400`, costo `$0 USD`):** **60 artículos activos el Día 1 (20%)** + **240 artículos en bóveda (80%)** liberándose automáticamente a **2 artículos diarios (`60/mes` = `20%` mensual)** durante `120` días en orden Round-Robin entre los 8 clusters.
- **Chat IA en Español (`gpt-4o-mini`):** conectado a Supabase (`mibalanza-chat`) y gestionable desde `charlielingan.com/admin`.
- **Google AdSense & Legal E-E-A-T:** Auto Ads limpio (`ca-pub-1070738569472471`), `public/ads.txt`, políticas legales completas, `/mapa-del-sitio/` y página de propietario `/carlos-eden-lingan-borja/`.

## Comandos Útiles
- `npm run build` — Compilación de producción Next.js 16 (Turbopack)
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización y calendario de goteo de `data/seo-plan.json`
- `node scripts/validate-articles.mjs --require-all` — Validación SEO, extensión mínima, tablas, productos Amazon y 0 clichés en los 300 artículos
- `node scripts/audit-site.mjs` — Auditoría técnica completa (300 artículos, 20 WebP `< 100 KB`, Amazon, AdSense, Footer, `/carlos-eden-lingan-borja/` y `server-only`)
- `node scripts/manage_vault.mjs status` — Estado de artículos activos vs bóveda y calendario mensual
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Peru · `info@charlielingan.com`).
