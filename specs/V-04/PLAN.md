# PLAN.md — Fase 4 (V-04): Asistente de WhatsApp + FAQ + Footer

> **Estado:** Borrador listo para aprobación antes de editar `index.html`.
> **Fuentes:** `AGENTS.md`, `MEMORY.md §1, §2 y §4`, `specs/specs.md` y la línea visual luminosa de las Fases 1–3.
> **Seguimiento:** Checklist operativo en `specs/V-04/task.md`.

---

## 1. Objetivo de la Fase 4
Cerrar el contenido principal de la landing page con tres bloques prácticos, sobrios y 100 % basados en `MEMORY.md`:

1. **Asistente interactivo de WhatsApp (`#contacto`):** permite armar en segundos un mensaje claro eligiendo motivo, día estimado (con fecha real en hora de Venezuela), acompañante y una nota opcional, con vista previa en vivo y botones de «Abrir WhatsApp» y «Copiar mensaje».
2. **Preguntas frecuentes (`#preguntas`):** acordeón nativo (`<details name="faq">`) con respuestas breves y verificadas sobre orden de llegada, preparación, qué llevar, acompañante, costos y contacto.
3. **Footer minimalista (`<footer>`):** cierre limpio en azul marino (`navy #172A4F`) con nombre, título, lema *«Prevenir es Salud»*, canales de contacto y el **RIF `V-057932364` discreto**.

---

## 2. Diseño visual y estructura

### A. Asistente de WhatsApp (`#contacto`, fondo `mist #F4F6F9`)
- **Cabecera:** H2 `Prepara tu mensaje por WhatsApp` (`type-h2 text-ink`) + subtítulo breve (`Elige los detalles de tu consulta y revisa el mensaje antes de enviarlo.`).
- **Cuadrícula 12 columnas (`lg:grid-cols-12 gap-6`):**
  - **Columna izquierda (`lg:col-span-7`, `rounded-hero border border-line bg-canvas p-6 sm:p-8`):**
    4 pasos secuenciales numerados (`01`–`04`):
    1. **01 · Motivo:** `radiogroup` accesible con 5 opciones: `Ginecología`, `Control prenatal`, `Consulta preconcepcional`, `Estudios`, `Consultar costo`.
    2. **02 · Día estimado:** `radiogroup` accesible con 4 opciones: `Lunes`, `Martes`, `Jueves` (mostrando cada uno su **próxima fecha real** en hora de Venezuela, p. ej. `21 dic`, compatible con `?now=`) y `Por definir`.
    3. **03 · Acompañante:** `radiogroup` accesible con 2 opciones: `Sola`, `Acompañada`.
    4. **04 · Nota opcional:** `<textarea maxlength="280">` con contador en vivo (`0 / 280`, `tabular`) y aviso discreto: `Evita compartir datos médicos sensibles.`
    - *Estética de opciones:* botones limpios con borde `1px line`; el seleccionado usa `bg-raspberry-wash border-raspberry text-ink font-semibold` (coherente con Fase 2 y sin exceso de color).
  - **Columna derecha (`lg:col-span-5`, `rounded-hero border border-navy-line bg-navy p-6 sm:p-8 text-canvas`):**
    - Título `Vista previa del mensaje` + etiqueta `WhatsApp 0424 2658267` (`tabular text-fog`).
    - Burbuja limpia (`rounded-bento border border-navy-line bg-ink/40 p-5 text-[0.95rem] leading-relaxed text-canvas`) actualizada en vivo con `textContent`.
    - Acciones:
      - Primario: **«Abrir WhatsApp»** (`bg-canvas text-ink hover:bg-mist rounded-control` con ícono SVG de WhatsApp, sin verde de WhatsApp).
      - Secundario: **«Copiar mensaje»** (`border border-navy-line text-canvas hover:bg-ink/40 rounded-control`) con feedback visual *«Mensaje copiado»* + región `aria-live="polite"`.

### B. Preguntas frecuentes (`#preguntas`, fondo `canvas #FFFFFF`)
- Layout limpio de 12 columnas en desktop: encabezado a la izquierda (`lg:col-span-4`) y lista de `<details name="faq">` a la derecha (`lg:col-span-8`, divisores `1px border-line`, ícono `+` / `−` SVG).
- **6 preguntas estrictamente verificadas con `MEMORY.md`:**
  1. *¿Necesito pedir cita previa?* (Orden de llegada, lunes, martes y jueves de 8:00 am a 12:00 m, hora de Venezuela).
  2. *¿Debo tener alguna preparación previa para la consulta?* (Ninguna).
  3. *¿Qué puedo llevar a mi visita?* (Exámenes anteriores si tienes; opcional y no obligatorio: perfil 21 y examen de orina).
  4. *¿Puedo acudir acompañada?* (Sí, sola o acompañada).
  5. *¿Cuál es el costo de la consulta o de los estudios?* (No se publican precios fijos; se consultan directamente por WhatsApp al `0424 2658267`).
  6. *¿Dónde queda el consultorio y cómo puedo contactar?* (Dirección exacta del Oficentro El Ruedo, WhatsApp `0424 2658267`, Instagram `@dr.rafaelbencomo` y correo `dr.bencomorafael@gmail.com`).

### C. Footer (`<footer>`, fondo `navy #172A4F`)
- Bloque izquierdo: `Dr. Rafael Bencomo`, `Médico ginecólogo-obstetra` y cita `«Prevenir es Salud»`.
- Bloque derecho: enlaces directos a WhatsApp (`0424 2658267`), Instagram (`@dr.rafaelbencomo`) y correo (`dr.bencomorafael@gmail.com`).
- Franja inferior dividida por `1px border-navy-line`: `Guatire, Edo. Miranda, Venezuela` + año actual y **RIF `V-057932364`** en texto pequeño y discreto (`text-fog/80 tabular`).

---

## 3. Arquitectura técnica (`wa-assistant.js`)
- Nuevo módulo `assets/js/modules/wa-assistant.js`, inicializado desde `assets/js/app.js`.
- **Fechas reales de Lunes / Martes / Jueves:** importa `getCaracasParts()` de `./schedule.js` para calcular la próxima fecha real de cada día hábil (si hoy es día de consulta antes de las 12:00 m, incluye hoy; si ya pasó o es otro día, muestra el próximo).
- **Accesibilidad `radiogroup`:** cada grupo soporta clic y flechas (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`) con `aria-checked="true|false"` y `tabindex` rotativo (`0` / `-1`).
- **Seguridad:** la vista previa usa `textContent` (sin `innerHTML`) y el enlace `wa.me` codifica todo el texto con `encodeURIComponent`.
- **Copiar mensaje:** usa `navigator.clipboard.writeText` con fallback seguro y anuncio `aria-live="polite"`.

---

## 4. Criterios de verificación (QA en Chrome)
1. Probar en **1280, 768 y 360 px** que `#contacto`, `#preguntas` y `<footer>` no tienen desbordamiento horizontal y mantienen 0 errores en consola.
2. En el asistente: cambiar motivo, día (verificar fechas reales con `?now=2026-12-21T09:00`), acompañante y escribir una nota; verificar que el contador `N / 280`, la burbuja de vista previa y el `href` de «Abrir WhatsApp» se actualizan al instante.
3. Probar «Copiar mensaje» (feedback visual + `aria-live`).
4. En el FAQ: abrir una pregunta y luego otra para confirmar que `<details name="faq">` cierra la anterior y cambia el ícono `+` / `−`.
5. Verificar en el footer que el RIF `V-057932364` aparece discreto y todos los enlaces de contacto son correctos.
