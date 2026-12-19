# PLAN.md: Landing Dr. Rafael Bencomo

> **Estado:** plan revisado (v2, 18-dic-2026) con las decisiones del cliente. Falta tu aprobación final para empezar la Fase 0 y la Fase 1.
> **Fuentes:** `AGENTS.md`, `MEMORY.md`, `index.html` (export de Stitch, con copia intacta en `_referencia/index.stitch.html`), `images/` y la skill `.agents/skills/frontend-design`.
> **Seguimiento:** el checklist operativo está en `task.md` y la bitácora de avances y especificaciones cerradas en `specs.md`.

---

## 0. Decisiones confirmadas (v2)

| Tema | Decisión |
|---|---|
| Paleta | **Azul oscuro + frambuesa**. El navy es el color estructural y la frambuesa es el único acento. |
| Nombre y título | **«Dr. Rafael Bencomo»**, **médico ginecólogo-obstetra**. No se usan «María», «Molina» ni «Médico Cirujano». |
| Perfil de laboratorio | **Perfil 21** (opcional, junto con el examen de orina). |
| Estudios | **Solo nombres**, sin descripciones. |
| Mapa | El enlace exacto lo entregará el cliente más adelante. Hasta entonces se usa un *embed* por dirección marcado como **pendiente**. |
| Foto | Se acepta el tratamiento: recorte, tono frío y fundido hacia el navy. |
| Stack | HTML + Tailwind 3 compilado + JS vanilla en módulos. Sin React. |

---

## 1. Inventario

| Recurso | Estado |
|---|---|
| `index.html` | Export de Stitch (76 KB): Tailwind por CDN, unos 60 tokens de color y JS en línea. Se reconstruirá sección por sección. |
| `_referencia/index.stitch.html` | Copia de respaldo del export original. **No se edita.** |
| `images/20261218_132803_5b8ade5a.jpg` | Original: 4080×3060, 2,4 MB, EXIF Orientation 6. Se conserva. |
| `images/optimized/dr-bencomo-{640,960}.{avif,webp,jpg}` | Ya existen. Recorte 4:5, rotación corregida y tono frío, entre 15 y 64 KB. ✅ |
| `package.json` | Ya incluye `tailwindcss@3.4` y `sharp` como dependencias de desarrollo. Faltan los scripts `dev` y `build`. |
| `scripts/optimize-images.mjs` | Existe pero está **vacío** (0 bytes). Hay que llenarlo para poder volver a generar las imágenes. |

---

## 2. Diagnóstico del export de Stitch

### ✅ Qué se rescata
- El orden de las secciones (coincide con `MEMORY §4`) y los anchors `#atencion`, `#ubicacion`, `#contacto` y `#preguntas`.
- La base `#FFFFFF`, `#F4F6F9` y `#0B1220`, los bordes de 1px y la casi total ausencia de sombras.
- La idea de la caja panorámica del doctor con pestañas internas.
- La lógica de interacción como punto de partida: pestañas, armado de `wa.me` con `encodeURIComponent`, copiar con feedback, `<details name="">`.
- Los datos factuales: dirección, horario, WhatsApp, Instagram, correo, RIF y formación.

### ❌ Qué se rehace
**A. Contenido no documentado:** el nombre completo y «Médico Cirujano»; las viñetas inventadas del selector; las descripciones de estudios; la FAQ con «estricto» y «ni ayuno»; el perfil 20 (es 21); el mapa SVG con calles ficticias; el checklist con casillas premarcadas. Faltan además la consulta preconcepcional, SOP, endometriosis, fertilidad, ITS, suelo pélvico y lactancia.

**B. Aspecto de plantilla:** píldoras por todas partes, *eyebrow* sobre el H1, tarjetas idénticas de 2×2 repetidas, 6 botones idénticos, Material Symbols en cada elemento, tres turquesas y dos verdes compitiendo, textos de relleno y cadenas separadas por «·».

**C. Problemas técnicos:** el horario no se actualiza en vivo, el asistente no tiene nota opcional, no hay menú móvil, las pestañas no responden al teclado, quedan artefactos de Stitch (`min-h-[1024px]`, `data-*`), se cargan fuentes que no se usan, Tailwind va por CDN y no hay SEO ni favicon.

**Conclusión:** reconstruir el marcado sección por sección usando el export solo como referencia.

---

## 3. Stack y estructura

**HTML + Tailwind 3 compilado + JS vanilla (ES modules).** El motivo es que son 6 interacciones con poco estado, la prioridad es el rendimiento en 4G móvil y el SEO local, el sitio se puede alojar como estático y lo puede mantener cualquiera.

```
index.html
src/input.css            ← @tailwind + capa de componentes mínima
assets/styles.css        ← generado por la CLI (no se edita a mano)
assets/js/app.js         ← entrada (type="module")
assets/js/modules/       ← schedule.js · tabs.js · stages.js · location.js · wa-assistant.js · nav.js
assets/js/content.js     ← textos de etapas, estudios y FAQ (transcritos de MEMORY.md)
images/optimized/        ← AVIF/WebP/JPG
scripts/optimize-images.mjs
tailwind.config.js · package.json
_referencia/             ← export original (solo lectura)
```
Scripts npm: `dev` (Tailwind `--watch`), `build` (Tailwind `--minify`) e `images` (`node scripts/optimize-images.mjs`).
Íconos: unos 8 **SVG en línea** de trazo de 1,5px (WhatsApp, mapa, copiar, check, reloj, menú, cerrar, más/menos). Se elimina Material Symbols.

---

## 4. Sistema visual

### Concepto
**«Ficha clínica nocturna»:** una página blanca y fría, muy ordenada, donde el único momento de alto contraste es la caja navy del doctor, con su foto real fundida en el azul y un indicador frambuesa que se desliza entre pestañas. Todo lo demás es silencioso. El protagonismo se concentra en un solo lugar.

### Paleta: azul oscuro + frambuesa

| Token | Hex | Uso |
|---|---|---|
| `canvas` | `#FFFFFF` | Fondo base |
| `mist` | `#F4F6F9` | Secciones alternas y celdas Bento claras |
| `line` | `#E3E8EF` | Bordes de 1px |
| `line-strong` | `#CBD3DE` | Hover de bordes |
| `ink` | `#0B1220` | Texto principal y **bloques protagonistas** (caja del doctor, asistente, footer) |
| **`navy`** | **`#172A4F`** | **Azul oscuro visible**: superficies elevadas sobre `ink` (riel de pestañas, burbuja de chat, celdas oscuras del Bento) y hover de botones primarios. Es lo que hace que el navy se lea como *azul* y no como negro. |
| `navy-line` | `#26395F` | Bordes de 1px sobre fondos oscuros |
| `slate` | `#475569` | Texto secundario sobre claro (7,5:1) |
| `fog` | `#A9B4C7` | Texto secundario sobre `ink` o `navy` |
| **`raspberry`** | **`#B4235A`** | **Único acento** sobre claro: enlaces, foco, ítem activo, indicadores. Contraste de 6,3:1 sobre blanco. |
| `raspberry-soft` | `#F59AB8` | El acento sobre `ink` o `navy` (unos 9:1): indicador de pestañas e hitos de la línea de tiempo |
| `raspberry-wash` | `#FBEFF3` | Solo el fondo del ítem seleccionado en el selector |
| `live` | `#16A34A` | Semántico: solo el punto «Consulta abierta ahora» |

- Los botones de WhatsApp van en `ink` (hover en `navy`) con el ícono oficial. **No se usa el verde de WhatsApp.**
- Radios con jerarquía: 24px en bloques protagonistas, 16px en celdas Bento, 12px en elementos internos y 10px en botones e inputs. **No hay sombras.**

### Tipografía: Plus Jakarta Sans (variable, 400–800)

| Rol | Tamaño | Peso | Tracking | Interlineado |
|---|---|---|---|---|
| Display (H1) | `clamp(2.25rem, 1.2rem + 4vw, 4rem)` | 700 | `-0.04em` | 1.02 |
| H2 de sección | `clamp(1.75rem, 1.2rem + 2vw, 2.5rem)` | 700 | `-0.03em` | 1.1 |
| H3 o panel | `1.375rem` | 600 | `-0.02em` | 1.25 |
| Cita del lema | `clamp(1.75rem, 1.2rem + 2.4vw, 2.75rem)` | 600 | `-0.03em` | 1.1 |
| Cuerpo | `1.0625rem` | 400 | 0 | 1.6 (máx. 68ch) |
| Cuerpo pequeño | `0.9375rem` | 400 | 0 | 1.55 |
| Etiqueta o UI | `0.8125rem` | 600 | `-0.005em` | 1.3 |

`tabular-nums` en horarios, fechas, teléfono y RIF. Respaldo: `ui-sans-serif, system-ui, "Segoe UI", Roboto`.

### Principios (revisados con la skill *frontend-design*)
1. **El protagonismo va en un solo lugar:** la caja del doctor. El resto usa blanco, gris frío y bordes de 1px.
2. **El H1 va entero en `ink`**, sin colorear una palabra ni una frase *(cambio respecto a la v1, donde el lema iba en frambuesa dentro del H1)*. El lema aparece como cita propia en la pestaña *Enfoque médico* y en el footer.
3. **Sin *eyebrows*, MAYÚSCULAS espaciadas, «→» al final de botones ni cadenas «A · B · C»** *(cambio respecto a la v1: el export y el primer borrador las usaban)*. La información se escribe en frases o en listas con divisores.
4. **Numeración solo donde hay una secuencia real:** la línea de tiempo de formación y los pasos del asistente.
5. **Una sola animación no provocada por la paciente:** la entrada de la caja del doctor al cargar la página. El resto de la motion responde a acciones (pestaña, selector, copiar, acordeón). Se respeta `prefers-reduced-motion`.
6. **La portada abre con lo más útil para la paciente:** *¿hay consulta hoy?* El estado en vivo se muestra grande en la portada además de en la navbar.

### Wireframe de la Fase 1 (desktop)
```
┌────────────────────────────────────────────────────────────────────┐
│ RB Dr. Rafael Bencomo   Atención Especialista Ubicación FAQ  [WA]  │ ← navbar + estado en vivo
├────────────────────────────────────────────────────────────────────┤
│ Ginecología y Obstetricia                     ● Consulta abierta   │
│ en Guatire                                      hasta las 12:00 m  │
│ Consulta por orden de llegada, sin cita…       (o próxima fecha)   │
│ [Planifica tu visita] [Escribir por WhatsApp]                      │
│ ┌──────────────┬───────────────────────────────────────────────┐   │
│ │              │ Dr. Rafael Bencomo                            │   │
│ │  FOTO real   │ Médico ginecólogo-obstetra                    │   │
│ │  fundida al  │ [Perfil|Formación|Enfoque médico] ▁▁ frambuesa│   │
│ │  navy        │ contenido de la pestaña (distinto en cada una)│   │
│ └──────────────┴───────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────────┘
Móvil: navbar con menú → H1 → estado en vivo → CTAs → foto (16:10) → pestañas
```

---

## 5. Plan por fases

> Cada fase termina así: **(1)** se actualizan `MEMORY.md §7`, `task.md` y `specs.md`; **(2)** se explica qué cambió y cómo probarlo; **(3)** se espera tu visto bueno antes de seguir.

### Fase 0: Preparación
- `tailwind.config.js` con los tokens de §4, `src/input.css` y los scripts `dev`, `build` e `images` en `package.json`.
- Llenar `scripts/optimize-images.mjs` para que reproduzca las imágenes de `images/optimized/` (que ya existen) y añadir un tamaño de 1280px.
- Dejar `index.html` con el esqueleto semántico: `<header>`, `<main>` con sus secciones, `<footer>` y el enlace «Saltar al contenido». Se carga `assets/styles.css` y `app.js`. Se eliminan el CDN, Material Symbols y los atributos de Stitch.

### Fase 1: Navbar + Portada + Caja horizontal del doctor
- **Navbar:** monograma «RB» con el nombre, enlaces de navegación, botón de WhatsApp (`ink`). En móvil, menú de ancho completo que se cierra con Esc y devuelve el foco.
- **Estado en vivo (`schedule.js`):** usa `Intl` con `America/Caracas`. Estados:
  - Lunes, martes o jueves entre 8:00 y 12:00 → «Consulta abierta hasta las 12:00 m»
  - Esos días antes de las 8:00 → «Hoy hay consulta desde las 8:00 am»
  - Resto → «Próxima consulta: jueves 24 de diciembre, 8:00 am»
  
  Se refresca cada minuto. El parámetro `?now=` sirve solo para pruebas.
- **Portada:** el H1 «Ginecología y Obstetricia en Guatire», un subtítulo factual (orden de llegada, sin cita, días y horario, Oficentro El Ruedo) y dos CTAs: «Planifica tu visita» y «Escribir por WhatsApp».
- **Caja del doctor (`ink`, radio de 24px):** la foto `<picture>` (AVIF/WebP) con degradado hacia `ink`, «Dr. Rafael Bencomo» y «Médico ginecólogo-obstetra». Las pestañas tienen un indicador deslizante `raspberry-soft` sobre un riel `navy` y siguen el patrón ARIA Tabs (flechas, Inicio y Fin). Cada panel tiene una composición propia:
  - **Perfil:** una frase grande sobre los 33 años de servicio en Guatire y una lista corta de áreas.
  - **Formación:** línea de tiempo de 2 hitos (Universidad de Los Andes, extensión Valera → IVSS Clínica Maternidad Santa Ana).
  - **Enfoque médico:** la cita «Prevenir es Salud» y Ginecología y Obstetricia en una lista con divisores.
- **Prueba:** `npm run dev`, abrir con Live Server y probar `?now=2026-12-21T09:00`, `?now=2026-12-22T13:00` y `?now=2026-12-26T10:00`. Recorrer las pestañas con el teclado y revisar en 360px.

### Fase 2: Selector de etapas y estudios
- Control segmentado *Ginecología* / *Obstetricia* y, debajo, las situaciones:
  - Ginecología: Adolescencia · Edad fértil · Diagnóstico y tratamiento · Climaterio y postmenopausia
  - Obstetricia: Consulta preconcepcional · Control prenatal · Parto, puerperio y lactancia
- Panel dinámico con **solo los puntos de MEMORY §3** y un botón de WhatsApp con mensaje prellenado. El ítem activo se marca con una barra de 2px `raspberry` y fondo `raspberry-wash`. En móvil, fila desplazable con *scroll-snap*.
- **Estudios, solo con los nombres:** Ecografía básica, Citología, Biopsia cervical y de endometrio, Tipificación de VPH, Resolución quirúrgica y hospitalaria. Lista horizontal con divisores de 1px; cada nombre abre WhatsApp con «Quisiera información sobre {estudio}».
- El render usa `textContent` (sin `innerHTML` con datos).

### Fase 3: Bento de ubicación
- **Celda grande:** `<iframe>` de Google Maps (`loading="lazy"`). Mientras tanto se usa un *embed* por dirección (⏳ pendiente del enlace exacto) y el botón «Cómo llegar».
- **Celda `ink`:** dirección y botón «Copiar dirección» con feedback (cambia a check y «Dirección copiada», anuncio `aria-live` y alternativa si no hay `navigator.clipboard`).
- **Celda «Semana»:** franja L–D con lunes, martes y jueves resaltados y hoy marcado (reutiliza `schedule.js`).
- **Celda «Para tu visita»:** «No necesitas preparación previa» y «Puedes venir sola o acompañada» como afirmaciones. Checklist **sin marcar** guardado en `localStorage`: exámenes anteriores (si tienes), perfil 21 *(opcional)* y examen de orina *(opcional)*.

### Fase 4: Asistente de WhatsApp + FAQ + Footer
- **Asistente:**
  1. Motivo: Ginecología, Control prenatal, Consulta preconcepcional, Estudios o Consultar costo.
  2. Día: Lunes, Martes, Jueves o Por definir, mostrando la próxima fecha real.
  3. Acompañante: Sola o Acompañada.
  4. Nota opcional: hasta 280 caracteres, con contador y el aviso «Evita compartir datos médicos sensibles».
  
  Burbuja de vista previa en vivo sobre `navy`, con «Abrir WhatsApp» y «Copiar mensaje». Los grupos de opciones son `radiogroup` accesibles.
- **FAQ:** `<details name="faq">` con ícono +/−. Solo respuestas que salen de MEMORY: orden de llegada y horario, preparación, qué llevar (perfil 21 y orina opcionales), ir acompañada, costos por WhatsApp, ubicación y contacto.
- **Footer `ink`:** nombre, título, la cita «Prevenir es Salud», WhatsApp, Instagram, correo y año. El RIF va pequeño y en `fog`.

### Fase 5: Pulido responsive y optimización
- QA en 360, 390, 768, 1024, 1280 y 1440 px. Barra inferior fija en móvil (WhatsApp + Cómo llegar) que se oculta cerca del asistente.
- CSS minificado (menos de 15 KB gzip), `srcset` y `sizes`, `fetchpriority="high"` en la foto y `width/height` para evitar CLS.
- SEO: `title`, `description`, Open Graph y JSON-LD `Physician` solo con datos verificados. Favicon «RB».
- Accesibilidad: `:focus-visible` en `raspberry`, contraste AA y textos `alt` en tercera persona.
- Lighthouse móvil ≥ 95 en las cuatro categorías.

---

## 6. Pendientes abiertos
- [ ] Enlace exacto de Google Maps del Oficentro El Ruedo (lo enviará el cliente).
- [ ] Aprobación final de este plan v2 para empezar la Fase 0 y la Fase 1.
