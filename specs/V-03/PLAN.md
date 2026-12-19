# PLAN.md — Fase 3 (V-03): Módulo Bento de ubicación y visita

> **Estado:** Borrador listo para aprobación antes de editar `index.html`.
> **Fuentes:** `AGENTS.md`, `MEMORY.md §2 y §4`, `specs/specs.md` y la línea visual luminosa de las Fases 1 y 2.
> **Seguimiento:** Checklist operativo en `specs/V-03/task.md`.

---

## 1. Objetivo de la Fase 3
Construir la sección **`#ubicacion`** con una **cuadrícula Bento asimétrica** pensada para que una paciente desde su teléfono pueda, en menos de 10 segundos:
1. Ubicar el consultorio en el mapa y abrir indicaciones en Google Maps (**«Cómo llegar»**).
2. **Copiar la dirección** exacta con un toque y confirmación visual/accesible.
3. Ver de un vistazo qué días de la semana hay consulta y **qué día es hoy** en hora de Venezuela.
4. Preparar su visita con afirmaciones claras (*sin preparación previa*, *puede acudir acompañada*) y un **mini checklist interactivo** guardado en `localStorage`.

---

## 2. Datos verificados (fuente única: `MEMORY.md §2`)
- **Dirección completa:** Av. Miranda, sector 4 Esquinas, Edificio Oficentro El Ruedo, Piso 1, Consultorio 1-5, Guatire, Edo. Miranda, Venezuela.
- **Horario:** Lunes, martes y jueves de 8:00 am a 12:00 m (hora de Venezuela, UTC-4).
- **Modalidad:** Por orden de llegada (no requiere cita previa).
- **Preparación previa:** Ninguna.
- **Sugerencias para la visita:**
  - Puedes venir sola o acompañada.
  - Exámenes anteriores *(si tienes)*.
  - Perfil 21 *(opcional)*.
  - Examen de orina *(opcional)*.
- **Mapa:** ⏳ Enlace `<iframe>` exacto pendiente del cliente. Mientras tanto se integra un *embed* funcional por dirección del Edificio Oficentro El Ruedo, Guatire (fácil de reemplazar en una sola constante de `content.js`).

---

## 3. Diseño visual y cuadrícula Bento (12 columnas en desktop)

- **Fondo de sección:** `canvas` (`#FFFFFF`) con borde superior `1px line` (`#E3E8EF`), alternando limpiamente con el fondo `mist` de la Fase 2.
- **Cabecera de sección:** H2 `Ubicación y horario de consulta` (`type-h2 text-ink`) + subtítulo breve en trato de «tú» (`Todo lo que necesitas para llegar al consultorio y preparar tu visita en Guatire.`).

### Fila 1 (12 cols)
1. **Celda Mapa (`lg:col-span-7`, `rounded-bento border border-line bg-mist overflow-hidden`):**
   - `<iframe>` de Google Maps (`loading="lazy"`, `referrerpolicy="no-referrer-when-downgrade"`, altura `h-[280px] sm:h-[320px] lg:h-[340px]`).
   - Pie limpio sobre `bg-canvas border-t border-line px-5 py-4` con referencia breve (`Edificio Oficentro El Ruedo, Guatire`) y botón **«Cómo llegar»** (`bg-navy hover:bg-ink text-canvas rounded-control` con ícono SVG de pin/mapa, sin `→`).
2. **Celda Dirección (`lg:col-span-5`, `rounded-bento bg-navy text-canvas border border-navy-line p-6 sm:p-8`):**
   - Usa **azul marino real (`#172A4F`)** coherente con las Fases 1 y 2 (sin bloque negro pesado).
   - Dirección completa verificada en tipografía clara y legible.
   - Botón **«Copiar dirección»** (`bg-canvas text-ink hover:bg-mist rounded-control`) con ícono SVG de copiar que cambia a check + **«Dirección copiada»** durante 2,5 s, anuncio `aria-live="polite"` y alternativa sin `navigator.clipboard`.

### Fila 2 (12 cols)
3. **Celda «Semana de consulta» (`lg:col-span-6`, `rounded-bento border border-line bg-mist p-6 sm:p-7`):**
   - Título `Días de consulta` + horario `8:00 am a 12:00 m` (`tabular`).
   - **Franja semanal L–D (7 columnas):**
     - Lunes, martes y jueves resaltados en `bg-canvas border-line-strong text-ink` con punto/acento limpio.
     - Miércoles, viernes, sábado y domingo en tono discreto `text-slate`.
     - El día actual (**hoy** en hora de Venezuela, reutilizando `getCaracasParts()` de `schedule.js`, compatible con `?now=`) se destaca con borde `border-raspberry` y etiqueta pequeña **«Hoy»** en `text-raspberry`.
   - Nota factual al pie: `Atención por orden de llegada, sin cita previa.`
4. **Celda «Para tu visita» (`lg:col-span-6`, `rounded-bento border border-line bg-canvas p-6 sm:p-7`):**
   - Título `Para tu visita`.
   - Dos afirmaciones destacadas con ícono check sutil (no son casillas interactivas):
     - `No necesitas preparación previa.`
     - `Puedes venir sola o acompañada.`
   - Separador `1px border-line` + subtítulo `Opcional si deseas llevarlos`:
   - **Checklist interactivo (3 casillas sin marcar por defecto, guardadas en `localStorage`):**
     - `Exámenes anteriores (si tienes)`
     - `Perfil 21 (opcional)`
     - `Examen de orina (opcional)`

### Wireframe (desktop)
```
┌────────────────────────────────────────────────────────────────────┐
│ Ubicación y horario de consulta                                    │
│ Todo lo que necesitas para llegar y preparar tu visita en Guatire. │
│                                                                    │
│ ┌──────────────────────────────────────┬─────────────────────────┐ │
│ │                                      │ Dirección exacta        │ │
│ │       Google Maps <iframe>           │ Av. Miranda, sector 4   │ │
│ │       (Oficentro El Ruedo)           │ Esquinas, Oficentro...  │ │
│ │                                      │                         │ │
│ ├──────────────────────────────────────┤ [ Copiar dirección ]    │ │
│ │ Oficentro El Ruedo    [Cómo llegar]  │                         │ │
│ └──────────────────────────────────────┴─────────────────────────┘ │
│                                                                    │
│ ┌──────────────────────────────────┬─────────────────────────────┐ │
│ │ Días de consulta   8:00–12:00 m  │ Para tu visita              │ │
│ │ [Lun] [Mar] [Mié] [Jue] ...      │ ✓ No necesitas preparación  │ │
│ │  Hoy                             │ ✓ Puedes venir acompañada   │ │
│ │                                  │ ─────────────────────────── │ │
│ │ Por orden de llegada, sin cita.  │ [ ] Exámenes anteriores     │ │
│ │                                  │ [ ] Perfil 21 (opcional)    │ │
│ │                                  │ [ ] Examen de orina (opc.)  │ │
│ └──────────────────────────────────┴─────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────┘
```

---

## 4. Arquitectura técnica (`location.js`)
- **Datos centralizados:** añadir `mapsEmbedUrl` (marcado con comentario `// ⏳ Provisional hasta recibir enlace exacto del cliente`) y `mapsDirectionsUrl` en `DOCTOR.location` dentro de `assets/js/content.js`.
- **Nuevo módulo:** `assets/js/modules/location.js`, inicializado desde `assets/js/app.js`:
  - **Copiar dirección:** usa `navigator.clipboard.writeText(...)` con fallback seguro (`textarea` temporal + `document.execCommand('copy')`), feedback visual de 2,5 s y anuncio en `<span class="sr-only" aria-live="polite">`.
  - **Franja semanal L–D:** importa `getCaracasParts` de `./schedule.js` para resaltar el día actual en hora de Venezuela (y responder automáticamente a `?now=`).
  - **Checklist «Para tu visita»:** guarda y restaura el estado de las 3 casillas en `localStorage` (clave `dr-bencomo-visit-checklist-v1`) con manejo seguro `try/catch` por si el navegador bloquea almacenamiento.

---

## 5. Criterios de verificación (QA en Chrome)
1. Verificar en **1280, 768 y 360 px** que la cuadrícula Bento mantiene buena proporción, bordes limpios de 1 px y 0 desbordamiento horizontal.
2. Probar el botón **«Copiar dirección»**: cambia texto/ícono a «Dirección copiada» y anuncia el cambio en `aria-live`.
3. Probar la franja semanal con `?now=2026-12-21T09:00` (marca **Lun** como Hoy) y `?now=2026-12-26T10:00` (marca **Sáb** como Hoy).
4. Marcar casillas en «Para tu visita», recargar la página y comprobar que `localStorage` conserva exactamente las casillas marcadas (y que en primera visita todas arrancan sin marcar).
5. Comprobar que el `<iframe>` de Google Maps carga con `loading="lazy"` y que «Cómo llegar» abre la dirección en una pestaña nueva.
