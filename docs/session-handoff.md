# Estado para retomar

Sesión cerrada el 30 de noviembre de 2026 a petición del usuario. Continuar cuando vuelva; no hay una tarea nueva pendiente de implementar.

## Repositorio y revisión

- Repositorio de revisión: https://github.com/XTekAI/MyLoyalink_website, rama `main`. El usuario aclaró que no es el repositorio oficial de producción.
- Último cambio de código: `ac1868d`, etiqueta **FAQ** en el menú de ambos idiomas, escritorio y móvil. El usuario pidió expresamente esta etiqueta corta.
- El rediseño, las correcciones y los cambios de FAQ están guardados y publicados. Vercel está conectado al repositorio; el despliegue de `80fef8d` se observó en curso. No se comprobó el resultado del despliegue posterior de `ac1868d`.
- Vista local: http://localhost:3000/es. Si el proceso dejó de ejecutarse: `npm run start -- --hostname 127.0.0.1` (la compilación actual ya existe). Para desarrollo: `npm run dev`.

## Trabajo realizado

- Rediseño bilingüe EN/ES y páginas de industrias, funciones y precios.
- Historia de Ana con transición al hacer scroll también en móvil; corrección del botón de prueba gratis que se tapaba.
- Páginas de privacidad, términos y cookies con texto contrastado con las páginas publicadas y presentación legible; página 404 personalizada.
- FAQ ampliada a 23 preguntas en cinco grupos, con respuestas útiles para lectores y motores de búsqueda con IA, datos estructurados y archivos llms. Investigación y límites documentados en `docs/seo/faq-research-2026-11-30.json`.
- Menú principal con FAQ; enlaces compartidos en `lib/links.ts`: registro `https://app.myloyalink.com/sign-up`, login `https://app.myloyalink.com/sign-in?redirectUrl=/`. Las rutas fueron proporcionadas por el usuario.
- Los botones de planes conservan `?plan=<uuid>`. Sigue pendiente verificar que la aplicación externa use ese parámetro para preseleccionar el plan; no se modificó la aplicación externa.

## Verificación y publicación

- Tras los cambios de rutas y navegación: 161 pruebas unitarias y 137 pruebas de navegador pasaron; lint y compilación correctos.
- Tras acortar la etiqueta a FAQ: lint y compilación correctos. El selector de la prueba de navegación también se actualizó; no se repitió la suite de navegador por este cambio de texto.
- Para pruebas de navegador usar Chrome instalado: `$env:PLAYWRIGHT_CHANNEL='chrome'; npm run e2e`. Requiere build y puerto 3000 libre.
- El helper predeterminado de Git tiene una credencial obsoleta. El push funciona con la sesión autorizada de gh: `git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push origin main`.
- No hace falta forzar el push para cambios normales. El usuario había solicitado un push forzado puntual para reactivar Vercel; se realizó previamente con protección de lease.
