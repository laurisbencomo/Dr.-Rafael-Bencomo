# task.md — Fase 5 (V-05): Carrusel en portada, balance de color, barra móvil y SEO

> Leyenda: `[ ]` pendiente · `[/]` en curso · `[x]` hecho
> Plan de referencia: `specs/V-05/PLAN.md`. Bitácora: `specs/specs.md`.

## Planificación
- [x] Revisar las 4 fotos nuevas y detectar datos de paciente en pantalla del ecógrafo
- [x] Redactar `specs/V-05/PLAN.md` y este checklist
- [x] Aprobación del plan de Fase 5

## Imágenes y privacidad
- [x] Copiar las fotos seleccionadas a `images/` con nombres limpios
- [x] Actualizar `scripts/optimize-images.mjs` para optimizar las 4 fotos del carrusel (640, 960 y 1280 px; AVIF, WebP, JPG) y difuminar la barra de nombre de paciente en el monitor del ecógrafo
- [x] Ejecutar `npm run images` y revisar visualmente las imágenes generadas para confirmar anonimización completa

## Carrusel horizontal y balance de color
- [x] Reemplazar la foto estática de la portada por un carrusel horizontal accesible con las 4 fotos reales
- [x] Crear `assets/js/modules/carousel.js` (scroll-snap, botones prev/next, indicadores frambuesa, teclado, pausa en hover/foco y `prefers-reduced-motion`)
- [x] Aplicar el nuevo ritmo de fondos (`mist` / `canvas` alternos + barra `navy` de estado en vivo y consultorio en portada) para reducir el exceso de blanco

## Pulido móvil, SEO y entrega
- [x] Implementar barra inferior fija en móvil (WhatsApp + Cómo llegar) con `IntersectionObserver` para ocultarse en `#contacto` y `<footer>`
- [x] Añadir Open Graph y JSON-LD `Physician` verificado en `index.html`
- [x] Conectar nuevos módulos en `assets/js/app.js` y compilar con `npm run build`
- [x] QA final en Chrome en 360, 390, 768, 1024, 1280 y 1440 px (0 errores, 0 desbordamiento)
- [x] Actualizar `MEMORY.md`, `specs/specs.md`, `specs/V-01/task.md` y este archivo
