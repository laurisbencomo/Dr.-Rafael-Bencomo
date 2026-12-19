# task.md — Fase 4 (V-04): Asistente de WhatsApp + FAQ + Footer

> Leyenda: `[ ]` pendiente · `[/]` en curso · `[x]` hecho
> Plan de referencia: `specs/V-04/PLAN.md`. Bitácora: `specs/specs.md`.

## Planificación
- [x] Redactar `specs/V-04/PLAN.md` y este checklist
- [x] Aprobación del plan de Fase 4 para editar `index.html`

## Implementación
- [x] Maquetar `#contacto` (Asistente de WhatsApp) en `index.html`:
  - [x] 3 grupos `radiogroup` accesibles (motivo, día con fecha real, acompañante)
  - [x] Nota opcional (`maxlength="280"`) con contador en vivo y aviso de privacidad
  - [x] Panel `navy` con burbuja de vista previa en vivo, «Abrir WhatsApp» y «Copiar mensaje»
- [x] Crear `assets/js/modules/wa-assistant.js` (fechas reales desde `schedule.js`, teclado en `radiogroup`, vista previa con `textContent`, `encodeURIComponent` y copia con fallback)
- [x] Conectar `initWaAssistant()` en `assets/js/app.js`
- [x] Maquetar `#preguntas` con `<details name="faq">` e ícono `+` / `−`, usando solo datos de `MEMORY.md`
- [x] Maquetar `<footer>` minimalista en `navy` con lema, contactos y RIF `V-057932364` discreto

## Verificación y cierre
- [x] Ejecutar `npm run build` y validar el peso de `assets/styles.css`
- [x] QA visual y funcional en Chrome en 360, 768 y 1280 px (0 errores, sin desbordamiento)
- [x] Verificar fechas reales con `?now=`, vista previa, enlace `wa.me`, copiar mensaje y acordeón `<details name="faq">`
- [x] Actualizar `MEMORY.md`, `specs/specs.md`, `specs/V-01/task.md` y este archivo
