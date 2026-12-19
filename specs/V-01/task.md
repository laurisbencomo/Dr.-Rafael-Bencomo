# task.md: Checklist operativo

> Leyenda: `[ ]` pendiente · `[/]` en curso · `[x]` hecho · `⏳` bloqueado por un dato del cliente
> Plan de referencia: `PLAN.md` (v2). Bitácora de avances: `specs.md`.

## Planificación
- [x] Auditar `AGENTS.md`, `MEMORY.md`, `index.html` e `images/`
- [x] Redactar `PLAN.md` v1
- [x] Resolver las decisiones del cliente (paleta, nombre, perfil 21, estudios, foto)
- [x] Actualizar `PLAN.md` a v2, crear `task.md` y `specs.md` y sincronizar `MEMORY.md`
- [x] Aprobación final del plan v2

## Fase 0: Preparación
- [x] Respaldo del export en `_referencia/index.stitch.html`
- [x] Instalar `tailwindcss@3` y `sharp` (devDependencies)
- [x] Imágenes optimizadas en `images/optimized/` (640, 960 y 1280 px, AVIF, WebP y JPG)
- [x] Llenar `scripts/optimize-images.mjs` y añadir el tamaño de 1280 px
- [x] Scripts npm: `dev`, `build`, `images`
- [x] `tailwind.config.js` con los tokens de PLAN §4
- [x] `src/input.css` (base, fuentes, foco y componentes mínimos)
- [x] Esqueleto semántico de `index.html` (sin CDN, sin Material Symbols, sin `data-*` de Stitch)
- [x] `assets/js/app.js` + `assets/js/content.js`
- [x] Verificar que `npm run build` genera `assets/styles.css`

## Fase 1: Navbar + Portada + Caja del doctor
- [x] Navbar desktop (monograma, enlaces, botón de WhatsApp)
- [x] Menú móvil accesible (Esc, foco, `aria-expanded`)
- [x] `schedule.js`: estado en vivo en hora de Venezuela, con `?now=` para pruebas
- [x] Portada: H1, subtítulo factual, estado en vivo grande y 2 CTAs
- [x] Caja `ink` con `<picture>` y degradado hacia el navy
- [x] `tabs.js`: pestañas ARIA con indicador deslizante y teclado
- [x] Paneles: Perfil, Formación (línea de tiempo) y Enfoque médico (cita del lema)
- [x] QA en 360, 768 y 1280 px (verificado en Chrome con 0 errores; `MEMORY.md`, `specs.md` y este archivo actualizados)

## Fase 2: Selector de etapas y estudios
- [x] `content.js`: 7 situaciones con texto literal de MEMORY §3
- [x] Control segmentado Ginecología / Obstetricia
- [x] Lista de situaciones (desktop) y fila con *scroll-snap* (móvil)
- [x] Panel dinámico + WhatsApp prellenado por etapa
- [x] Barra de estudios, solo con los nombres, cada uno con enlace a WhatsApp
- [x] QA y actualización de documentos (ver `specs/V-02/task.md`)

## Fase 3: Bento de ubicación
- [x] Cuadrícula Bento asimétrica
- [x] ⏳ `<iframe>` provisional por dirección/sector cercano (fácil de reemplazar si luego hay enlace exacto)
- [x] Botón «Cómo llegar»
- [x] Copiar dirección con feedback y `aria-live`
- [x] Franja semanal con «hoy» marcado
- [x] Checklist «Para tu visita» (perfil 21 opcional) en `localStorage`
- [x] QA y actualización de documentos (ver `specs/V-03/task.md`)

## Fase 4: Asistente de WhatsApp + FAQ + Footer
- [x] Grupos de opciones accesibles (motivo, día con fecha real, acompañante)
- [x] Nota opcional con contador y aviso de privacidad
- [x] Burbuja de vista previa en vivo + «Abrir WhatsApp» + «Copiar mensaje»
- [x] FAQ con `<details name>`, solo con datos de MEMORY
- [x] Footer `navy` con el RIF discreto
- [x] QA y actualización de documentos (ver `specs/V-04/task.md`)

## Fase 5: Pulido y optimización
- [x] QA en 360, 390, 768, 1024, 1280 y 1440 px
- [x] Barra inferior fija en móvil (WhatsApp + Cómo llegar)
- [x] `srcset`, `sizes`, `fetchpriority` y dimensiones de imágenes (4 fotos reales en carrusel horizontal con anonimización de monitor)
- [x] SEO: meta, Open Graph, JSON-LD `Physician` y favicon «RB»
- [x] Accesibilidad: foco, contraste y `prefers-reduced-motion`
- [x] `npm run build` minificado (`assets/styles.css` 24,6 KB, ~5,5 KB gzip)
- [x] Limpieza final y entrega (ver `specs/V-05/task.md`)
