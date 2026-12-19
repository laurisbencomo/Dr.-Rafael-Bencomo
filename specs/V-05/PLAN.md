# PLAN.md — Fase 5 (V-05): Carrusel horizontal en portada, balance de color, barra móvil y SEO

> **Estado:** Borrador listo para aprobación antes de editar `index.html`.
> **Fuentes:** `AGENTS.md`, `MEMORY.md`, `specs/specs.md`, `specs/V-01/PLAN.md` y el feedback del cliente (integrar fotos reales en consulta, carrusel horizontal en portada y reducir el exceso de blanco).
> **Seguimiento:** Checklist operativo en `specs/V-05/task.md`.

---

## 1. Privacidad y tratamiento de las 4 fotos nuevas
Al revisar las 4 fotos enviadas del Dr. Rafael Bencomo en consulta:
- Son muy auténticas y humanas (control prenatal con ecografía, monitoreo Doppler y trabajo en consultorio).
- **Detalle importante de privacidad médica:** en las 3 fotos donde se ve de cerca la pantalla del ecógrafo Mindray aparece en la barra superior el nombre/cédula de una paciente real.
- **Solución en `scripts/optimize-images.mjs`:** al optimizar las imágenes con `sharp` (AVIF, WebP y JPG), aplicaremos un **difuminado limpio sobre esa franja superior del monitor** para anonimizar por completo cualquier dato de paciente antes de publicarlas.

### Fotos a guardar en `images/` y optimizar en `images/optimized/`
1. `dr-bencomo` *(ya existente)* — Retrato oficial del Dr. Rafael Bencomo con bata clínica.
2. `consulta-ecografia` — Dr. Rafael Bencomo realizando ecografía prenatal en consulta.
3. `consulta-doppler` — Evaluación ecográfica Doppler en pantalla Mindray *(cabecera del monitor anonimizada)*.
4. `consulta-doctor` — Dr. Rafael Bencomo en su consultorio *(cabecera del monitor anonimizada)*.

*(Nota: la foto `b61e4748` y `d06cf784` tienen un encuadre casi idéntico; usamos `d06cf784` con la onda Doppler porque es visualmente más rica y distinta, logrando 4 diapositivas variadas sin repetir tomas).*

---

## 2. Carrusel horizontal en la portada (`carousel.js`)
- Reemplaza la foto fija de la portada por un **carrusel horizontal moderno y fluido** (`rounded-hero`, relación de aspecto limpia `4:3` / `16:10` o `4:5` equilibrada) con las 4 fotos reales del doctor y su consulta.
- **Interactividad:**
  - Deslizamiento horizontal táctil (`scroll-snap-x`) en móvil + botones discretos «Anterior» / «Siguiente» en desktop.
  - Indicadores de progreso en la parte inferior (barra activa en `raspberry #B4235A`).
  - Pie dinámico con la ficha del doctor (`Dr. Rafael Bencomo`, `Médico ginecólogo-obstetra`, `33 años de servicio`) + pie descriptivo breve de la foto actual (ej. *«Consulta y ecografía obstétrica»*).
  - Avance automático suave opcional (pausa al pasar el cursor, enfocar o interactuar) y desactivado automáticamente si `prefers-reduced-motion: reduce`.
  - Accesible: `aria-roledescription="carousel"`, botones con `aria-label` claros y soporte de flechas de teclado.

---

## 3. Balance de color (menos blanco plano, más profundidad sin volverla oscura)
Para eliminar la sensación de «demasiado blanco» manteniendo la frescura médica y nuestra paleta (`mist #F4F6F9`, `navy #172A4F`, `raspberry #B4235A`, `raspberry-wash #FBEFF3`):
1. **Portada (`#inicio`):** pasa de blanco plano a **`bg-mist` (`#F4F6F9`)** con una franja/base arquitectónica más rica:
   - La franja de **Horario en vivo + Consultorio** se presenta como una **barra protagonista en `navy` (`#172A4F`)** justo debajo del titular y el carrusel (similar a la banda de anclaje inmediato de `ginecoestetica.com`), rompiendo el blanco desde el primer pantallazo con alto contraste limpio.
2. **Alternancia real de fondos en toda la página (sin dos secciones blancas seguidas):**
   - Portada (`#inicio`) → `bg-mist` (`#F4F6F9`) + banda `navy` + módulo `#especialista` en `navy` + `canvas`.
   - Atención (`#atencion`) → `bg-canvas` (`#FFFFFF`) con el selector enmarcado sobre `bg-mist` / `bg-canvas` y barra frambuesa.
   - Ubicación (`#ubicacion`) → `bg-mist` (`#F4F6F9`) con tarjetas Bento blancas y tarjeta `navy` (hace que las tarjetas blancas destaquen mucho más).
   - Asistente de WhatsApp (`#contacto`) → `bg-canvas` (`#FFFFFF`) con el panel derecho en `navy` (`#172A4F`).
   - Preguntas frecuentes (`#preguntas`) → `bg-mist` (`#F4F6F9`) con el acordeón dentro de una caja blanca limpia (`bg-canvas rounded-hero border border-line`).
   - Footer → `bg-navy` (`#172A4F`).

---

## 4. Cierre técnico de la Fase 5 (pulido y optimización)
- **Barra inferior fija en móvil (`< lg`):** dos botones de acceso rápido (**WhatsApp** en `navy` + **Cómo llegar** en `canvas` con borde) fija abajo con `pb-[env(safe-area-inset-bottom)]`, que se oculta automáticamente mediante `IntersectionObserver` cuando la paciente llega a `#contacto` o al `<footer>`.
- **SEO y metadatos verificados:**
  - Etiquetas `Open Graph` (`og:title`, `og:description`, `og:type`, `og:locale="es_VE"`, `og:image` apuntando a `images/optimized/dr-bencomo-1280.jpg`).
  - Datos estructurados **JSON-LD `Physician`** con solo los datos verificados de `MEMORY.md` (nombre, especialidad, dirección, horario `Mo,Tu,Th 08:00-12:00`, teléfono WhatsApp, email, Instagram y afiliación académica).
- **Rendimiento y QA final:**
  - `width`, `height`, `srcset`, `sizes`, `fetchpriority="high"` en la primera foto del carrusel y `loading="lazy"` en las demás.
  - `npm run build` minificado (< 15 KB gzip).
  - QA completo en Chrome en **360, 390, 768, 1024, 1280 y 1440 px**, 0 errores en consola y 0 desbordamiento horizontal.
