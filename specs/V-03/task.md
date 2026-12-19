# task.md — Fase 3 (V-03): Módulo Bento de ubicación y visita

> Leyenda: `[ ]` pendiente · `[/]` en curso · `[x]` hecho · `⏳` pendiente de dato del cliente
> Plan de referencia: `specs/V-03/PLAN.md`. Bitácora: `specs/specs.md`.

## Planificación
- [x] Redactar `specs/V-03/PLAN.md` y este checklist
- [x] Aprobación del plan de Fase 3 para editar `index.html`

## Implementación de `#ubicacion`
- [x] Añadir `mapsEmbedUrl` (⏳ provisional por dirección) y `mapsDirectionsUrl` en `assets/js/content.js`
- [x] Maquetar la cuadrícula Bento asimétrica de `#ubicacion` en `index.html`:
  - [x] Celda grande con `<iframe>` de Google Maps (`loading="lazy"`) + botón «Cómo llegar»
  - [x] Celda `navy` con dirección completa + botón «Copiar dirección» y región `aria-live`
  - [x] Celda «Días de consulta» con franja semanal L–D y marcador de «Hoy»
  - [x] Celda «Para tu visita» con afirmaciones claras + checklist de 3 ítems (perfil 21 y orina opcionales) sin marcar por defecto
- [x] Crear `assets/js/modules/location.js`:
  - [x] Copiar dirección con `navigator.clipboard` + fallback seguro y feedback visual de 2,5 s
  - [x] Resaltado dinámico de «Hoy» en la franja semanal reutilizando `getCaracasParts()` de `schedule.js`
  - [x] Persistencia del checklist en `localStorage` con `try/catch`
- [x] Conectar `initLocation()` en `assets/js/app.js`

## Verificación y cierre
- [x] Ejecutar `npm run build` y validar el peso de `assets/styles.css`
- [x] QA visual y funcional en Chrome en 360, 768 y 1280 px (0 errores, sin desbordamiento)
- [x] Verificar copiar dirección, franja semanal con `?now=` y persistencia del checklist tras recargar
- [x] Actualizar `MEMORY.md`, `specs/specs.md`, `specs/V-01/task.md` y este archivo
