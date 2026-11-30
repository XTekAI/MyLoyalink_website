# MyLoyalink · Rediseño del sitio web

Repositorio de revisión del nuevo sitio público de MyLoyalink. La rama `main` contiene el rediseño completo en inglés y español. Este repositorio se entrega al equipo para revisión e integración posterior en el repositorio oficial de producción.

## Revisar en local

Requisitos: Node.js 24.x y npm. No se necesitan claves de API ni archivo `.env` para ejecutar el sitio. La compilación descarga Righteous y Quicksand de Google Fonts, por lo que requiere conexión a Internet.

```bash
git clone https://github.com/XTekAI/MyLoyalink_website.git
cd MyLoyalink_website
npm ci
npm run dev
```

Abrir [localhost:3000/es](http://localhost:3000/es) o [localhost:3000/en](http://localhost:3000/en).

Para revisar la compilación optimizada, detener el servidor de desarrollo y ejecutar:

```bash
npm run build
npm run start
```

## Contenido incluido

- 48 páginas: 24 por idioma, con slugs traducidos y cambio de idioma entre páginas equivalentes.
- Home con teléfonos animados, historia de Ana con scroll también en móvil, industrias, sellos, notificaciones, configurador, precios y preguntas frecuentes.
- Siete industrias y siete funciones, además de precios, cómo funciona, nosotros y páginas legales.
- FAQ con 23 preguntas por idioma en cinco grupos y siete preguntas seleccionadas para la home. Las respuestas también se publican completas en el HTML y en el índice bilingüe `llms-full.txt`.
- Privacidad, términos y cookies cotejados con las páginas publicadas de MyLoyalink, incluidas sus fechas de vigencia. Las capturas de texto de referencia están en `tests/fixtures/legal-production.json`.
- Página 404 personalizada en ambos idiomas. Ejemplo: `/es/no-existe`.
- Metadatos, canonical, hreflang, JSON-LD, sitemap, robots, Open Graph y archivos `llms.txt`.
- Ilustraciones, logotipos y fuentes locales necesarias dentro de `public/`.

## Verificación

```bash
npm test
npm run lint
npm run build
npx playwright install chromium
npm run e2e
```

Playwright inicia su propio servidor en el puerto 3000; detener cualquier servidor de desarrollo o preview antes de ejecutar `npm run e2e`.

También se puede usar Google Chrome instalado en el equipo:

```powershell
# PowerShell
$env:PLAYWRIGHT_CHANNEL='chrome'
npm run e2e
```

```bash
# macOS / Linux
PLAYWRIGHT_CHANNEL=chrome npm run e2e
```

Validación de la entrega: **161 pruebas unitarias y 129 pruebas de navegador aprobadas**, lint y compilación correctos. Las pruebas de navegador verifican, entre otros puntos, ausencia de desbordamiento a 360 px, cambio de idioma, scroll móvil, botón de prueba gratis, contenido legal, navegación de FAQ y respuestas HTTP 404.

## Dónde editar

| Área | Archivos |
| --- | --- |
| Copy y traducciones | `content/` |
| Preguntas frecuentes | `content/faq.ts` |
| Textos legales | `content/legal/` |
| Home y animaciones | `components/home/` |
| Plantillas de páginas | `components/templates/` |
| Navegación, footer y 404 | `components/layout/` |
| Slugs y resolución de rutas | `content/slugs.ts`, `lib/routes.ts` |
| Registro y acceso | `lib/links.ts` |
| Dominio y SEO | `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts` |

## Investigación de preguntas frecuentes

Las FAQ responden dudas sobre elección de plataforma, costo, app del cliente, uso junto a la caja, recordatorios, privacidad y medición de resultados. Las fuentes públicas, las intenciones de búsqueda propuestas y las funciones pendientes de confirmar están documentadas en [la investigación de FAQ](docs/seo/faq-research-2026-11-30.json).

La investigación es cualitativa. Las frases de búsqueda son propuestas editoriales basadas en conversaciones y resultados públicos; no representan volúmenes medidos. Las respuestas y el marcado estructurado están alineados, y su formato no garantiza que un buscador o una IA recomiende la marca.

## Puntos para integrar en producción

- Los CTA apuntan a `https://app.myloyalink.com/sign-up` y el login a `https://app.myloyalink.com/sign-in?redirectUrl=/`, según las rutas confirmadas por el equipo. Los CTA de planes conservan `?plan=<uuid>`; falta verificar que la aplicación externa use ese parámetro para seleccionar el plan. El formulario de registro y el dashboard pertenecen a la aplicación externa.
- El editor de anuncios y el configurador son demostraciones de la landing; no envían notificaciones ni guardan programas reales.
- Revisar con el equipo la implementación de las preferencias de cookies mencionadas en la política publicada.
- Confirmar despliegue, dominio y redirecciones desde las URLs actuales. Los canonical y sitemap apuntan a `https://www.myloyalink.com`.
- Las seis páginas medidas con Lighthouse móvil obtuvieron rendimiento 96–100, accesibilidad 100 y SEO técnico 100. La home midió aproximadamente 1 s de LCP; las industrias medidas quedaron en 2,2–2,8 s y aún tienen margen frente a la meta interna de menos de 2 s. Estas son mediciones locales de laboratorio.

No se incluyen dependencias instaladas, cachés, compilaciones, capturas temporales ni archivos de entorno. Todo el código fuente y los recursos utilizados por el nuevo diseño están versionados.
