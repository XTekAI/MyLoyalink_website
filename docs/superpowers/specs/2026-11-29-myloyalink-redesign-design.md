# Rediseño de myloyalink.com — Plan y diseño

**Fecha:** 2026-11-29 · **Estado:** borrador para revisión (mockups en iteración)

## 1. Intención

Rediseñar el sitio público de MyLoyalink para que:
- venda mejor (más registros al trial de 14 días),
- posicione en Google y en buscadores de IA en **inglés y español**, a nivel global (empresa con base en EE. UU.),
- muestre el producto en movimiento (motion graphics ligeros, inspirados en fideliar.com),
- comunique las funciones nuevas: notificaciones automáticas de **cumpleaños**, **aniversario en el programa**, **inactividad (win-back)** y **recompensa cercana**.

Mensaje central: *MyLoyalink es la mejor forma de crear el programa de fidelización de tu negocio, directo en Apple Wallet y Google Wallet, sin app.*

## 2. Objetivos, no-objetivos y anti-objetivos

**Objetivos**
- Sitio bilingüe EN/ES con URLs, metadatos y contenido propios por idioma.
- Páginas por industria y por función, cada una apuntando a una búsqueda concreta.
- SEO técnico completo: JSON-LD, robots.txt, sitemap con hreflang, llms.txt, OG images, canonical.
- Core Web Vitals en verde: LCP < 2.0 s, CLS < 0.05, INP < 200 ms en móvil.
- Animaciones que expliquen el producto (no decoración).

**No-objetivos**
- Cambiar planes, precios o lo que incluye cada plan (Startup $29, Business $49, Enterprise $99: se copian literal).
- Cambiar la app (`app.myloyalink.com`) ni el flujo de cuenta.
- Blog completo en esta fase (se deja la estructura lista; contenido en fase 2).

**Anti-objetivos** (sería un fracaso aunque “funcione”)
- Página pesada: videos grandes, librerías 3D, imágenes sin comprimir.
- Testimonios o cifras inventadas presentadas como reales.
- Traducciones automáticas sin revisar o páginas de industria duplicadas que Google trate como contenido fino.
- Animaciones que bloqueen la lectura o ignoren `prefers-reduced-motion`.

## 3. Restricciones conocidas

- **Precios y bullets:** literales de producción (ver Anexo A).
- **Registro:** los botones de plan hoy apuntan a `/en?signupPlan=<uuid>#signup` y el formulario se carga por JavaScript. Hay que conservar ese mecanismo y los tres UUID.
- **Código:** el repo `XTekAI/MyLoyalink_website` (local = remoto, 3 commits) **no coincide** con producción: no tiene precios, idiomas, registro, About ni páginas legales. ⚠️ Pendiente: confirmar con el equipo de dónde se despliega producción y cómo funciona el registro (ver §10).
- **Marca:** navy `#121B28` / `#2C3C55`, dorado `#F2B006` / `#F8D237`, concepto orbital. Tipografía de marca: Striated (display) + Quicksand.

## 4. Enfoques considerados

| Enfoque | A favor | En contra |
|---|---|---|
| **A. Next.js sobre el repo actual (elegido)** | Mismo stack que ya tienen (Next 15, Tailwind 4, `motion`); SSG por idioma; registro sigue igual | Hay que vigilar el peso de JS |
| B. Astro desde cero | Máximo rendimiento | Proyecto nuevo; reconectar registro |
| C. Webflow/Framer | Editable sin código | Interacciones y páginas programáticas limitadas; costo mensual |

Elegido A: el usuario envió el repo como base y pidió que no sea pesado; Next.js con generación estática y componentes cliente solo donde hay animación cumple ambos.

## 5. Arquitectura del sitio (mapa de URLs)

Prefijo de idioma obligatorio, slugs traducidos. `x-default` → `/en`.

| Página | EN | ES |
|---|---|---|
| Home | `/en` | `/es` |
| Precios | `/en/pricing` | `/es/precios` |
| Cómo funciona | `/en/how-it-works` | `/es/como-funciona` |
| Funciones (índice) | `/en/features` | `/es/funciones` |
| — Tarjetas en Apple/Google Wallet | `/en/features/digital-wallet-loyalty-cards` | `/es/funciones/tarjetas-de-fidelidad-digitales` |
| — Notificaciones automáticas (cumpleaños, aniversario, inactividad, recompensa cercana) | `/en/features/automated-notifications` | `/es/funciones/notificaciones-automaticas` |
| — Notificaciones personalizadas y programadas (anuncios: el negocio escribe el mensaje y elige día/hora; 4/8/16 por programa según plan) | `/en/features/scheduled-announcements` | `/es/funciones/anuncios-programados` |
| — GeoPush | `/en/features/geopush` | `/es/funciones/geopush` |
| — Sellos y recompensas | `/en/features/stamps-and-rewards` | `/es/funciones/sellos-y-recompensas` |
| — Analítica y equipo | `/en/features/dashboard-analytics` | `/es/funciones/panel-y-analitica` |
| — Multi-sucursal | `/en/features/multi-location` | `/es/funciones/multi-sucursal` |
| Industrias (índice) | `/en/industries` | `/es/industrias` |
| — Barberías | `/en/industries/barbershops` | `/es/industrias/barberias` |
| — Salones de belleza | `/en/industries/beauty-salons` | `/es/industrias/salones-de-belleza` |
| — Salones de uñas | `/en/industries/nail-salons` | `/es/industrias/salones-de-unas` |
| — Restaurantes | `/en/industries/restaurants` | `/es/industrias/restaurantes` |
| — Cafeterías | `/en/industries/coffee-shops` | `/es/industrias/cafeterias` |
| — Mobile detailing / car wash | `/en/industries/mobile-detailing` | `/es/industrias/detailing-movil` |
| — Tiendas / retail | `/en/industries/retail-stores` | `/es/industrias/tiendas` |
| FAQ | `/en/faq` | `/es/preguntas-frecuentes` |
| Nosotros, legales | `/en/about`, `/en/privacy-policy`… | `/es/nosotros`, `/es/politica-de-privacidad`… |

Fase 2 (estructura lista, contenido después): más industrias (spas, gimnasios, panaderías, pet grooming, lavanderías, tatuajes), `/compare/paper-punch-cards-vs-digital`, blog.

**Plantilla de industria** (evita contenido duplicado): hero con su tarjeta de ejemplo animada, problema real del sector, cómo se configura (sellos típicos, recompensa típica), qué notificaciones automáticas usar y cuándo, FAQ del sector (3–5), CTA. Cada página con copy propio, no solo cambiar el nombre del rubro.

## 6. Home: secciones y motion

1. **Hero** — H1 con keyword (“Digital loyalty program for your business — in Apple & Google Wallet”). Teléfono con la tarjeta del negocio que **se llena de sellos** en loop y recibe notificaciones. CTA “Start 14-day free trial” + “See how it works”. Fondo orbital de la marca (SVG animado, sin canvas).
2. **Chips de industrias** en marquee → enlazan a cada página de industria (enlazado interno).
3. **Antes / después** — tarjeta de papel vs tarjeta en wallet (inspirado en “No es otra tarjeta de sellos”).
4. **Notificaciones automáticas (sección estrella, nueva)** — 4 escenarios animados que llegan al teléfono: 🎂 cumpleaños · 🏅 aniversario · 💤 inactividad · 🎁 “te falta 1 sello”. Nota “disponibilidad según plan”.
5. **Configurador “Mira tu tarjeta”** — el visitante escribe el nombre de su negocio, elige industria y color y ve su tarjeta en vivo (interacción clave copiada en espíritu de Fideliar).
6. **Cómo funciona** — 3 pasos con micro-animación de cada uno (crear → compartir QR → sellar/canjear).
7. **GeoPush** — mapa minimal con radio animado y notificación “estás cerca”.
8. **Panel** — captura del dashboard con contadores animados.
9. **Precios** — los 3 planes literales; toggle de idioma no cambia montos (USD).
10. **FAQ** — 6–8 preguntas (marcadas con FAQPage).
11. **CTA final + registro**.

**Reglas de motion:** CSS/SVG + `motion` (ya instalado) con `whileInView`; nada de three.js/Lottie pesados. Videos solo para “Watch demo” (WebM/MP4 < 1.5 MB, lazy, con poster). Todo respeta `prefers-reduced-motion`. Animaciones del hero no retrasan el LCP (el texto del H1 pinta primero).

## 7. SEO técnico (checklist)

- `generateMetadata` por página e idioma: title ≤ 60, description ≤ 155, canonical propio, `alternates.languages` (en, es, x-default).
- **JSON-LD:** `Organization` (logo, redes, sameAs), `WebSite`, `SoftwareApplication` con `offers` (3 planes, USD), `FAQPage` (home, FAQ, industrias), `BreadcrumbList` (páginas internas), `Service`/`WebPage` por industria.
- `app/robots.ts` → robots.txt con sitemap; permitir GPTBot, ClaudeBot, PerplexityBot, Google-Extended.
- `app/sitemap.ts` → todas las URLs × idioma con `alternates`.
- `/llms.txt` y `/llms-full.txt` (resumen del producto, planes, funciones, industrias, enlaces).
- OG/Twitter images por página con `next/og` (bilingües).
- `<html lang>` correcto por idioma; detección de idioma solo como sugerencia (banner), **sin** redirección forzada para bots.
- Imágenes: AVIF/WebP, `next/image`, tamaños explícitos. Fuentes self-hosted con `display: swap`, solo los pesos usados.
- Enlazado interno: home ↔ funciones ↔ industrias ↔ precios; breadcrumbs.
- Investigación de keywords EN/ES por industria antes de escribir copy (skills `searchfit-seo:keyword-clustering`, `content-brief`).
- Verificación: auditoría `claude-seo-ai:audit` antes (producción) y después (staging); Lighthouse móvil; validador de Rich Results.
- Alta en Google Search Console y Bing Webmaster con el sitemap.

## 8. Skills que se aplican

`ui-ux-pro-max`, `frontend-design`, `redesign-skill` (diseño) · `motion-graphics-claude` (video demo y loops) · `claude-seo-ai` (audit, schema, geo, llms) · `searchfit-seo` (keywords, briefs, schema, internal linking, technical) · `copywriting` (copy EN/ES).

## 9. Fases

1. **Mockups** (ahora): dirección visual de la home → iterar → luego plantilla de industria y de función.
2. **Contenido**: keywords y copy EN/ES de home, 6 funciones, 7 industrias, FAQ.
3. **Base técnica**: i18n por rutas, layout, design tokens, SEO técnico (metadata, JSON-LD, sitemap, robots, llms).
4. **Páginas**: home → precios → funciones → industrias → FAQ/legales.
5. **Motion**: componentes animados + video demo comprimido.
6. **QA**: auditoría SEO, Lighthouse, accesibilidad, revisión de copy nativo, redirecciones 301 desde URLs actuales.
7. **Lanzamiento**: deploy, Search Console, monitoreo.

## 9b. Decisiones aprobadas (2026-11-30, mockup home-v5)

Dirección visual aprobada por el usuario (pendiente de opinión del equipo; se ajusta sobre la marcha):
- **Tipografía:** Righteous (sustituta de Striated, como en redes) + Quicksand; Matcha Style como acento (licencia comercial libre). Cambiar a Striated cuando llegue el archivo.
- **Ilustración:** elenco cartoon propio (`References/AVATARES`, generado con `elenco.py`) + narradores Orbi y Lumi. Fachadas nuevas: uñas, detailing, tienda. Iconos de funciones cartoon. Sin emojis.
- **Home (orden):** hero (3 teléfonos, regalo que se abre) → **franja/banner que cubre el corte inferior de los teléfonos** → historia de Ana (5 capítulos, sticky scroll) → industrias (fachadas + tarjeta + dueño) → sellos que se llenan (acelerar 8→9→10, sin pausa) → notificaciones (3 tipos: automáticas, GeoPush, programadas) → editor de anuncios programados → configurador → cómo funciona → GeoPush → precios → FAQ → CTA → ticket de raspar (14 días gratis).
- **Notificaciones:** automáticas (cumpleaños, aniversario, inactividad, recompensa cercana), GeoPush (ubicación), personalizadas/programadas (anuncios; 4/8/16 por programa según plan).
- **H1 potente con keyword en cada página** (home, cada industria, cada función, precios, FAQ), aplicando las skills de SEO.
- **Botones:** contraste claro en cada fondo (nunca botón del mismo color que la sección) y efecto de hover con movimiento (brillo/desplazamiento, flecha en círculo), aplicando taste/soft/frontend-design.

## 10. Preguntas abiertas

1. ¿De qué código y dónde se despliega producción hoy (el repo no tiene precios, idiomas ni registro)? ¿Cómo se monta el formulario de registro?
2. ¿Qué plan incluye cada notificación nueva (para la nota “según plan” o un detalle por plan)? Los bullets de planes no se tocan.
3. ¿Hay testimonios y logos reales de clientes? Los actuales usan fotos de stock.
4. ¿Datos de contacto públicos (email, WhatsApp) para Organization schema y el footer?

## Anexo A — Planes (literal de producción)

- **Startup — $29.00/mes:** Unlimited enrollments via your link or QR · Branded card: logo, colors, layout · Apple Wallet & Google Wallet ready · 1 user included · 1 loyalty program · 1 GeoPush spot/program · Up to 4 announcements/program
- **Business — $49.00/mes (Most popular):** Unlimited enrollments via your link or QR · Branded card: logo, colors, layout · Apple Wallet & Google Wallet ready · Up to 3 users · Up to 10 loyalty programs · Up to 5 GeoPush spots/program · Up to 8 announcements/program
- **Enterprise — $99.00/mes:** Unlimited enrollments via your link or QR · Branded card: logo, colors, layout · Apple Wallet & Google Wallet ready · Up to 10 users · Up to 50 loyalty programs · Up to 10 GeoPush spots/program · Up to 16 announcements/program
