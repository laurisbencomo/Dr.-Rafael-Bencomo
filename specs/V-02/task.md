# task.md — Fase 2 (V-02): Selector de etapas y barra de estudios

> Leyenda: `[ ]` pendiente · `[/]` en curso · `[x]` hecho
> Plan de referencia: `specs/V-02/PLAN.md`. Bitácora: `specs/specs.md`.

## Planificación
- [x] Agregar `npm run preview` (`scripts/preview.mjs`) para pruebas locales con ES modules
- [x] Redactar `specs/V-02/PLAN.md` y este checklist
- [x] Aprobación del plan de Fase 2 para editar `index.html`

## Implementación de `#atencion`
- [x] Revisar `assets/js/content.js` y confirmar las 7 situaciones y 5 estudios literales de `MEMORY.md §3`
- [x] Maquetar la estructura semántica de `#atencion` en `index.html` (cabecera, control segmentado, contenedor del selector y bloque de estudios)
- [x] Crear `assets/js/modules/stages.js` usando solo DOM + `textContent` (sin `innerHTML` con datos)
- [x] Conectar `initStages()` en `assets/js/app.js`
- [x] Control segmentado Ginecología / Obstetricia accesible (`aria-selected` + teclado)
- [x] Lista de situaciones: vertical con barra `2px raspberry` + `raspberry-wash` en desktop; fila desplazable con `scroll-snap` en móvil
- [x] Panel dinámico con los puntos literales de cada etapa y botón de WhatsApp con mensaje prellenado (`encodeURIComponent`)
- [x] Bloque de estudios: solo los 5 nombres, divisores de `1px` y enlace individual a WhatsApp

## Verificación y cierre
- [x] Ejecutar `npm run build` y validar el peso de `assets/styles.css`
- [x] QA visual y funcional en Chrome en 360, 768 y 1280 px (0 errores en consola, sin desbordamiento)
- [x] Verificar los 7 enlaces `wa.me` de etapas y los 5 enlaces `wa.me` de estudios
- [x] Actualizar `MEMORY.md`, `specs/specs.md`, `specs/V-01/task.md` y este archivo
