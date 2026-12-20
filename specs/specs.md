# specs.md: Bitácora de avances y especificaciones

> Registro acumulativo. Cada entrada anota qué se decidió o se construyó, cómo se verificó y qué queda abierto.
> Las especificaciones cerradas de esta página son la referencia para no reabrir decisiones.

---

## Especificaciones vigentes

### Identidad y contenido
- Nombre visible: **Dr. Rafael Bencomo**. Título: **médico ginecólogo-obstetra**.
- Voz: tercera persona para el doctor y trato de «tú» para la paciente.
- Estudios: **solo los nombres** (Ecografía básica, Citología, Biopsia cervical y de endometrio, Tipificación de VPH, Resolución quirúrgica y hospitalaria).
- Sugerencia opcional para la visita: **perfil 21** y examen de orina.
- Fuente única de datos: `MEMORY.md`. Lo que falte se marca como ⏳ pendiente.

### Sistema visual
- Paleta: **azul oscuro + frambuesa**.
  - Base: `#FFFFFF`, `#F4F6F9`. Bordes: `#E3E8EF` y `#CBD3DE`.
  - Oscuros: `ink #0B1220`, `navy #172A4F`, `navy-line #26395F`.
  - Texto: `slate #475569` (claro) y `fog #A9B4C7` (oscuro).
  - Acento: `raspberry #B4235A`, `raspberry-soft #F59AB8` (sobre oscuro), `raspberry-wash #FBEFF3`.
  - Semántico: `live #16A34A`, solo para «consulta abierta».
- Tipografía: **Plus Jakarta Sans** variable (400–800). Escala en `PLAN.md §4`.
- Radios: 24 / 16 / 12 / 10 px. Sin sombras.
- Prohibido: eyebrows, MAYÚSCULAS espaciadas, «→» en botones, cadenas «A · B · C», una frase coloreada dentro del H1, Material Symbols, verde de WhatsApp.

### Técnica
- HTML + Tailwind 3 (CLI, compilado) + JS vanilla con ES modules.
- Imágenes: `images/optimized/dr-bencomo-{640,960}.{avif,webp,jpg}` (recorte 4:5, rotación EXIF corregida y tono frío).
- Export original de solo lectura en `_referencia/index.stitch.html`.

---

## Bitácora

### 2026-12-18: Auditoría y plan
- Se leyeron `AGENTS.md`, `MEMORY.md`, el `index.html` de Stitch y la foto original (4080×3060, EXIF 6, 2,4 MB).
- Hallazgos clave: ruta de imagen rota (`images/image_1.png`), contenido inventado (nombre completo, viñetas del selector, descripciones de estudios, mapa SVG ficticio), horario no dinámico, falta la nota opcional en el asistente, falta el menú móvil, hay tres acentos compitiendo y Tailwind va por CDN.
- Entregable: `PLAN.md` v1.

### 2026-12-18: Decisiones del cliente y plan v2
- Confirmado: azul oscuro + frambuesa; «Dr. Rafael Bencomo», médico ginecólogo-obstetra; perfil 21; estudios solo con nombres; tratamiento de la foto aceptado; enlace del mapa ⏳ más adelante.
- `PLAN.md` pasa a v2. Se añade el token `navy #172A4F` para que el azul oscuro se lea como azul. Se aplica la revisión de la skill *frontend-design*: el H1 va sin frase coloreada, sin cadenas con «·», con una sola animación de entrada y con el estado en vivo como protagonista de la portada.
- Se detecta trabajo previo de Fase 0: dependencias instaladas, imágenes optimizadas, respaldo en `_referencia/` y `scripts/optimize-images.mjs` vacío.
- Se crean `task.md` y `specs.md`. Se sincroniza `MEMORY.md`.
- **Siguiente paso:** aprobación final, luego Fase 0 y Fase 1.

### 2026-12-18: Fase 0 (Preparación) y Fase 1 (Navbar + Portada + Caja del doctor)
- **Fase 0:**
  - `scripts/optimize-images.mjs` implementado con rotación EXIF, recorte 4:5, balance frío y salida en 640, 960 y 1280 px (AVIF, WebP y JPG).
  - `package.json` actualizado con scripts `dev`, `build` e `images`.
  - `tailwind.config.js` y `src/input.css` configurados con la paleta azul oscuro + frambuesa, tipografía Plus Jakarta Sans, foco visible y soporte para `prefers-reduced-motion`.
  - `assets/js/content.js` creado con los datos verificados de `MEMORY.md` y `assets/js/app.js` como punto de entrada ES module.
  - `npm run build` verificado: genera `assets/styles.css` minificado (16,8 KB).
- **Fase 1:**
  - `index.html` reconstruido sin CDN, sin Material Symbols ni atributos de Stitch, con enlace «Saltar al contenido», navbar desktop + menú móvil accesible (`assets/js/modules/nav.js`), portada con estado en vivo destacado (`assets/js/modules/schedule.js`) y caja horizontal protagonista `ink` del doctor con `<picture>` y pestañas ARIA con indicador deslizante `raspberry-soft` (`assets/js/modules/tabs.js`).
  - Lógica de `schedule.js` verificada en Node para los 4 escenarios de prueba (`open`, `today_before`, `closed` entre semana y `closed` en fin de semana).
- **Pendiente:** revisión visual en navegador (360, 768 y 1280 px) y visto bueno del cliente para iniciar la Fase 2.

### 2026-12-18: Rediseño luminoso de Fase 1 y QA visual en Chrome
- **Ajuste de dirección tras feedback del cliente y revisión de referencias (`ginecoestetica.com` y `drandrevanstraten.com`):**
  - Se eliminó la caja negra pesada (`#0B1220`) con degradado oscuro sobre la foto; ahora la portada abre sobre blanco limpio con el retrato luminoso del doctor a la derecha, línea editorial frambuesa junto al subtítulo y franja limpia de horario en vivo + consultorio sin tarjetas SaaS.
  - El módulo horizontal del especialista (`#especialista`) combina una columna izquierda en azul marino real (`#172A4F`) para las pestañas ARIA con un panel derecho en blanco puro (`#FFFFFF`), manteniendo alto contraste sin sensación oscura.
- **QA en Chrome (1280, 768 y 360 px):** 0 errores en consola y red; estados `?now=` (`open` y `closed`), pestañas con teclado y menú móvil con `Esc` verificados.
- **Microajustes aplicados tras QA:** `scroll-margin-top: 92px` para anclas bajo el header fijo, alineación de línea base en la franja inferior de portada, `max-w-md` centrado en la foto para tablet y `whitespace-nowrap` en «33 años» para móvil 360 px.
- **Siguiente paso:** visto bueno del cliente sobre la nueva portada para pasar a la Fase 2 (selector de etapas y estudios).

### 2026-12-18: Fase 2 (V-02) — Selector de etapas y barra de estudios
- **Herramienta local:** se creó `scripts/preview.mjs` y el comando `npm run preview` (`http://127.0.0.1:4173`) para pruebas locales con ES modules.
- **Implementación:**
  - Sección `#atencion` en `index.html` con control segmentado accesible *Ginecología / Obstetricia*, selector de las 7 situaciones literales de `MEMORY.md §3` (lista vertical con barra `2px raspberry` + `raspberry-wash` en desktop; fila horizontal con `scroll-snap` en móvil), panel dinámico `aria-live="polite"` con botón de WhatsApp prellenado, y bloque inferior con solo los 5 nombres de estudios enlazados a WhatsApp.
  - Nuevo módulo `assets/js/modules/stages.js` conectado en `assets/js/app.js`, renderizando 100 % con nodos DOM y `textContent` (sin `innerHTML`).
  - `npm run build` compilado: `assets/styles.css` en 19,8 KB minificado.
- **QA en Chrome (1280, 768 y 360 px):** 0 errores en consola ni en red. Se detectaron y corrigieron dos detalles CSS (colisión de `divide-line` sobre `border-l-raspberry` en ítems 2–4 y altura de celda en la rejilla de estudios en 768 px), re-verificados con PASS completo.
- **Siguiente paso:** visto bueno del cliente sobre la Fase 2 y planificación de la Fase 3 (`specs/V-03/`, Bento de ubicación).

### 2026-12-18: Fase 3 (V-03) — Módulo Bento de ubicación y visita
- **Implementación:**
  - Sección `#ubicacion` en `index.html` con cuadrícula Bento asimétrica: mapa interactivo de Google Maps (`loading="lazy"`, provisional por sector 4 Esquinas / Av. Miranda, Guatire) + botón «Cómo llegar»; tarjeta `navy` con dirección exacta + botón «Copiar dirección» con feedback visual y `aria-live`; tarjeta «Días de consulta» con franja semanal L–D y marcador de «Hoy»; tarjeta «Para tu visita» con afirmaciones y checklist de 3 ítems opcionales en `localStorage`.
  - Nuevo módulo `assets/js/modules/location.js` (conectado en `assets/js/app.js`) y URLs de mapa centralizadas en `assets/js/content.js`.
  - `npm run build` compilado: `assets/styles.css` en 21,5 KB minificado.
- **QA en Chrome (1280, 768 y 360 px):** PASS completo con 0 errores de consola y 0 desbordamiento horizontal; copiar dirección, franja semanal con `?now=` (lunes y sábado) y persistencia del checklist tras recargar verificados.
- **Siguiente paso:** visto bueno del cliente sobre la Fase 3 y planificación de la Fase 4 (`specs/V-04/`, Asistente de WhatsApp + FAQ + Footer).

### 2026-12-18: Fase 4 (V-04) — Asistente de WhatsApp + FAQ + Footer
- **Implementación:**
  - `#contacto` en `index.html` y nuevo módulo `assets/js/modules/wa-assistant.js` (conectado en `assets/js/app.js`): 3 `radiogroup` accesibles (motivo, día con próxima fecha real en hora de Venezuela, acompañante), nota opcional con contador `0 / 280` y aviso de privacidad, burbuja de vista previa en vivo (`textContent`), botón «Abrir WhatsApp» (`encodeURIComponent`) y botón «Copiar mensaje» con `aria-live`.
  - `#preguntas` con acordeón nativo `<details name="faq">` (6 preguntas 100 % verificadas en `MEMORY.md`) e ícono `+` / `−`.
  - `<footer>` minimalista en `navy` (`#172A4F`) con nombre, título, lema *«Prevenir es Salud»*, enlaces de WhatsApp, Instagram y correo, año dinámico y RIF `V-057932364` discreto.
  - `npm run build` compilado: `assets/styles.css` en 23,1 KB minificado.
- **QA en Chrome (1280, 768 y 360 px):** PASS total (0 errores, 0 desbordamiento horizontal; fechas reales con `?now=`, vista previa, enlace `wa.me`, copia al portapapeles y `<details name="faq">` verificados).
- **Siguiente paso:** visto bueno del cliente sobre la Fase 4 y planificación de la Fase 5 (`specs/V-05/`, pulido final, barra fija móvil, SEO/JSON-LD y optimización).

### 2026-12-18: Fase 5 (V-05) — Carrusel en portada, balance de color, barra móvil y SEO (Entrega)
- **Imágenes y privacidad:** se integraron las 3 fotos reales en consulta (`consulta-ecografia`, `consulta-doppler`, `consulta-doctor`) junto al retrato oficial (`dr-bencomo`) en `scripts/optimize-images.mjs` (640, 960 y 1280 px en AVIF, WebP y JPG), con máscaras de privacidad ajustadas dentro de las pantallas de los monitores de ecografía para ocultar cualquier dato de paciente.
- **Carrusel horizontal y ritmo visual:** nuevo módulo `assets/js/modules/carousel.js` con deslizamiento táctil, flechas, indicadores frambuesa y respeto a `prefers-reduced-motion`. Portada sobre `mist` (`#F4F6F9`) con barra ancla en `navy` (`#172A4F`) para horario en vivo y consultorio, más alternancia `mist` / `canvas` en toda la página para eliminar el exceso de blanco.
- **Móvil y SEO:** barra inferior fija (`assets/js/modules/mobile-bar.js`, WhatsApp + Cómo llegar) con `IntersectionObserver` para ocultarse en `#contacto` y `<footer>`, más metadatos Open Graph y JSON-LD `Physician` verificado en `index.html`.
- **Compilación y QA final:** `assets/styles.css` en 24,6 KB minificado (~5,5 KB gzip). QA en Chrome en **360, 390, 768, 1024, 1280 y 1440 px**: **PASS completo** (0 errores de consola/red, 0 desbordamiento, anonimización verificada).
- **Pendiente opcional futuro:** reemplazar `mapsEmbedUrl` si el cliente desea un pin exacto distinto en Google Maps.

### 2026-12-18: Ajuste visual de portada en Navy (`#172A4F`)
- A petición del cliente, se aplicó fondo azul marino (`#172A4F`) en la franja superior de la portada con titular blanco, línea editorial en `raspberry-soft`, botón primario blanco y el carrusel horizontal luminoso en marco blanco; la franja de horario en vivo y consultorio pasó a blanco limpio sobre `mist` para crear una transición natural hacia `#especialista`. CSS recompilado (`assets/styles.css`, 24,8 KB).

### 2026-12-19: Logo oficial, copy orientado a solución, tarjetas de estudios con imagen y portada split automática
- **Identidad y textos:** se integró el logo oficial «33a RB» recortado y optimizado (`favicon-32.png`, `favicon-180.png`, `logo-rb-{160,512}.{webp,png}`) en favicon, navbar, footer y JSON-LD. Se corrigió `12:00 m` → `12:00 pm` y «Prevenir es Salud» → «Prevenir es salud» en todo el sitio.
- **Copy y conversión:** portada y secciones reescritas con enfoque problema → solución (*«Atiende tus síntomas, tu control anual y tu embarazo con respuestas claras»*, *«¿Qué necesitas resolver hoy?»*, *«Ven a consulta sin complicaciones»*).
- **Portada editorial split:** corte limpio 7/5 sobre azul marino (`#172A4F`) con botón de WhatsApp en frambuesa (`#B4235A`) y carrusel horizontal automático a sangre completa (cada 4 s, sin flechas) a la derecha.
- **Estudios y procedimientos:** cuadrícula de 5 tarjetas visuales (`4:3` AVIF/WebP/JPG) dentro de una franja azul marino `.hero-navy-surface`, usando la nueva foto del monitor de ecografía anonimizada y 4 imágenes clínicas coherentes, con descripción breve pendiente de revisión final del doctor.
- **Íconos SVG:** añadidos íconos limpios de trazo `1,5 px` (WhatsApp oficial, Instagram, correo, pin, reloj, portapapeles y pestañas del especialista). CSS final: `assets/styles.css` (25,3 KB minificado).
