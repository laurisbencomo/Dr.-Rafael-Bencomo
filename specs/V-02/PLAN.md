# PLAN.md — Fase 2 (V-02): Selector de etapas y barra de estudios

> **Estado:** Borrador listo para aprobación antes de editar `index.html`.
> **Fuentes:** `AGENTS.md`, `MEMORY.md §3`, `specs/specs.md` y el sistema visual luminoso validado en la Fase 1.
> **Seguimiento:** Checklist operativo en `specs/V-02/task.md`.

---

## 1. Objetivo de la Fase 2
Construir la sección **`#atencion`** con una arquitectura médica clara de **dos niveles** (inspirada en la legibilidad de `ginecoestetica.com` y `drandrevanstraten.com`, manteniendo el lenguaje luminoso azul marino + frambuesa de la Fase 1):

1. **Nivel 1 — Selector interactivo «¿En qué etapa o situación estás?»:** permite a la paciente alternar entre **Ginecología** y **Obstetricia**, elegir su situación concreta y leer los puntos exactos de atención junto con un botón de WhatsApp con mensaje prellenado para esa etapa.
2. **Nivel 2 — Lista de estudios y procedimientos:** bloque limpio y escaneable sobre blanco puro que muestra **únicamente los nombres** de los 5 estudios/procedimientos documentados en `MEMORY.md`, cada uno con acceso directo a WhatsApp.

---

## 2. Contenido verificado (fuente única: `MEMORY.md §3`)

### Nivel 1: Áreas y situaciones (7 en total)
- **Ginecología**
  1. **Adolescentes:** Desarrollo puberal, primera menstruación, irregularidades del ciclo.
  2. **Mujeres en edad fértil:** Chequeos preventivos anuales.
  3. **Diagnóstico y tratamiento:** Infecciones vaginales o ITS, dolor pélvico, SOP, endometriosis, miomas, trastornos hormonales, fertilidad.
  4. **Climaterio y postmenopausia:** Sofocos, resequedad vaginal, vigilancia mamaria, suelo pélvico / incontinencia urinaria.
- **Obstetricia**
  5. **Consulta preconcepcional:** Evaluación previa, suplementación, reducción de riesgos.
  6. **Control prenatal:** Bajo y alto riesgo, monitoreo materno-fetal con ecografía y análisis.
  7. **Atención de partos, puerperio y lactancia:** Atención de partos (natural o cesárea), puerperio, lactancia.

### Nivel 2: Estudios y procedimientos (solo nombres, sin descripciones)
1. Ecografía básica
2. Citología
3. Biopsia cervical y de endometrio
4. Tipificación de VPH
5. Resolución quirúrgica y hospitalaria

Cada estudio enlaza a `https://wa.me/584242658267?text=` con el mensaje codificado:
`Hola, quisiera información sobre {estudio}.`

---

## 3. Diseño visual y estructura (coherente con Fase 1)

- **Fondo de sección:** `mist` (`#F4F6F9`) con borde superior `1px line` (`#E3E8EF`) para crear ritmo limpio respecto a la portada blanca.
- **Cabecera de sección:**
  - Izquierda: H2 `¿En qué etapa o situación estás?` (`type-h2 text-ink`) + una frase breve en trato de «tú» (`Selecciona tu área de consulta para ver qué abarca la evaluación con el Dr. Rafael Bencomo.`).
  - Derecha: **Control segmentado** `Ginecología` / `Obstetricia` en contenedor `bg-canvas border border-line rounded-inner p-1`, con estado activo en `bg-navy text-canvas` (hover suave en inactivo).
- **Contenedor principal del selector (`rounded-hero border border-line bg-canvas`):**
  - **Desktop (12 cols):**
    - **Izquierda (5 cols):** lista vertical de situaciones con divisores `1px border-line`. El ítem activo se marca con una **barra izquierda de 2 px en `raspberry` (`#B4235A`)**, fondo `raspberry-wash` (`#FBEFF3`) y texto `ink` en negrita.
    - **Derecha (7 cols):** panel dinámico sobre blanco puro (`bg-canvas`) que muestra:
      - Nombre del área (`Ginecología` u `Obstetricia`, en `type-ui text-raspberry`, sin mayúsculas espaciadas)
      - Título de la situación (`type-h3 text-ink`)
      - Lista limpia con marcadores sutiles en `raspberry` de los puntos literales de `MEMORY.md §3`
      - Botón directo `Consultar esta etapa por WhatsApp` en `bg-navy hover:bg-ink text-canvas rounded-control` con ícono SVG de WhatsApp (sin verde de WhatsApp, sin `→`).
  - **Móvil (`< 1024px`):**
    - Las situaciones se muestran en una **fila horizontal desplazable con `scroll-snap-x`** para evitar ocupar media pantalla antes de ver el panel dinámico.
    - Debajo, el panel dinámico completo con el botón de WhatsApp a ancho completo.
- **Bloque inferior de estudios y procedimientos:**
  - Tarjeta limpia en `bg-canvas border border-line rounded-bento` con encabezado `Estudios y procedimientos` y nota breve (`Toca cualquiera para consultar disponibilidad por WhatsApp.`).
  - En desktop, lista horizontal/rejilla limpia con divisores de `1px border-line` (sin tarjetas repetitivas con sombras ni íconos en círculos pastel); en móvil, lista vertical con divisores `1px` y buena área táctil (`min-h-[48px]`).
  - Cada fila muestra únicamente el nombre del estudio y la acción discreta `Consultar` en `text-raspberry` al hacer hover/focus.

### Wireframe (desktop)
```
┌────────────────────────────────────────────────────────────────────┐
│ ¿En qué etapa o situación estás?         [ Ginecología | Obstetricia ]
│ Selecciona tu área de consulta...                                  │
│                                                                    │
│ ┌──────────────────────┬─────────────────────────────────────────┐ │
│ │▎Adolescentes         │ Ginecología                             │ │
│ │──────────────────────│ Adolescentes                            │ │
│ │ Mujeres en edad...   │ • Desarrollo puberal                    │ │
│ │──────────────────────│ • Primera menstruación                  │ │
│ │ Diagnóstico y...     │ • Irregularidades del ciclo             │ │
│ │──────────────────────│                                         │ │
│ │ Climaterio y...      │ [ (WA) Consultar esta etapa por WhatsApp] │
│ └──────────────────────┴─────────────────────────────────────────┘ │
│                                                                    │
│ Estudios y procedimientos                                          │
│ ┌────────────────────────────────────────────────────────────────┐ │
│ │ Ecografía básica          │ Citología        │ Biopsia...      │ │
│ │ Tipificación de VPH       │ Resolución quirúrgica y hosp.      │ │
│ └────────────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────┘
```

---

## 4. Arquitectura técnica e interactividad (`stages.js`)
- **Fuente de datos:** `AREAS` y `STUDIES` ya transcritos en `assets/js/content.js`.
- **Nuevo módulo:** `assets/js/modules/stages.js`, inicializado desde `assets/js/app.js`.
- **Render seguro:** todo el contenido dinámico se construye con `document.createElement` y `textContent` (cero `innerHTML` con datos).
- **Accesibilidad:**
  - Control segmentado con `role="tablist"` y `aria-selected`.
  - Lista de situaciones con `aria-pressed="true|false"` y soporte de teclado (`ArrowUp`/`ArrowDown` en desktop, `ArrowLeft`/`ArrowRight` en móvil).
  - Panel dinámico con `aria-live="polite"` para anunciar el cambio de etapa sin interrumpir.
- **Enlaces WhatsApp:** construidos con `encodeURIComponent(texto)` apuntando a `https://wa.me/584242658267?text=...` con `target="_blank" rel="noopener noreferrer"`.

---

## 5. Criterios de verificación (QA en Chrome)
1. Alternar entre **Ginecología** (4 etapas) y **Obstetricia** (3 etapas) actualiza la lista y selecciona automáticamente la primera etapa del área.
2. Al elegir cada una de las 7 etapas, el panel muestra los puntos literales de `MEMORY.md §3` y actualiza el enlace `wa.me` con el mensaje correcto.
3. Los 5 estudios muestran solo sus nombres (cero descripciones inventadas) y sus enlaces `wa.me` contienen el nombre exacto del estudio codificado.
4. Revisión visual en Chrome en **360 px** (scroll-snap horizontal sin desbordamiento de página), **768 px** y **1280 px**, con 0 errores de consola.
