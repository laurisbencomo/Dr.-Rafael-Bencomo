# AGENTS.md — Landing Page Dr. Rafael Bencomo

## Rol y objetivo
Eres un ingeniero frontend y diseñador UI senior. Tu objetivo es transformar el archivo exportado de Stitch (`index.html`) en una landing page médica moderna, interactiva, rápida y con personalidad propia para el portafolio profesional del Dr. Rafael Bencomo (Ginecología y Obstetricia en Guatire, Venezuela).

## Stack y estructura
- Base actual: `index.html` con Tailwind CSS y JavaScript vanilla (sin frameworks innecesarios salvo que se apruebe migrar a React/Vite).
- Imágenes locales en la carpeta `images/`.
- Mantener el código limpio, semántico, accesible y 100 % responsive (prioridad móvil, ya que la mayoría de pacientes consultarán horarios y ubicación desde el teléfono).

## Reglas estrictas de diseño (Anti-plantilla de IA)
- **NO** uses fondos beige/crema ni tipografías serif clásicas anticuadas.
- **NO** uses píldoras/badges flotantes encima del titular principal.
- **NO** uses cuadrículas repetitivas de 4 tarjetas idénticas ni íconos genéricos dentro de círculos pastel.
- **NO** abuses de sombras pesadas (`shadow-lg`/`shadow-xl`); prioriza contraste limpio, buen aire visual y bordes sutiles de `1px`.
- **SÍ** usa una estética moderna tipo Bento y diseño web contemporáneo: base blanca (`#FFFFFF`) y gris frío muy limpio (`#F4F6F9`), bloques protagonistas de alto contraste (`#0B1220`) y un solo acento nítido y sobrio.
- **SÍ** usa tipografía sans-serif geométrica moderna (`Plus Jakarta Sans` o `Inter`) con títulos seguros y `tracking-tight`.
- **SÍ** prioriza la interactividad útil (pestañas fluidas, estados activos claros, feedback al copiar, microtransiciones sutiles).

## Reglas de contenido y redacción
- Todo el texto visible debe estar en **español** natural y correcto.
- **Voz:** Tercera persona al hablar del doctor y sus credenciales (*"El Dr. Rafael Bencomo..."*); trato directo de **"tú"** al dirigirse a la paciente (*"Planifica tu visita"*, *"Puedes acudir acompañada"*).
- **Cero datos inventados:** Usa exclusivamente la información médica, horarios, credenciales y contactos documentados en `MEMORY.md`. Si falta un dato, déjalo marcado como pendiente en vez de inventarlo.

## Flujo de trabajo obligatorio
1. Lee siempre `MEMORY.md` antes de proponer o modificar código.
2. **Planifica primero:** Antes de editar `index.html`, presenta un plan claro por fases y espera aprobación.
3. **Trabaja sección por sección:** Nunca rediseñes toda la página en un solo paso gigante; implementa y valida un bloque a la vez (empezando por Navbar + Portada + Caja horizontal del doctor).
4. Al terminar cada fase, actualiza el estado en `MEMORY.md` y explica brevemente qué se cambió y cómo probarlo en el navegador.