# MEMORY.md — Proyecto Dr. Rafael Bencomo

## 1. Datos verificados del especialista
- **Nombre completo:** Dr. Rafael Bencomo 
- **Especialidad:** Ginecología y Obstetricia
- **Título a mostrar:** Médico ginecólogo-obstetra (no usar «María», «Molina» ni «Médico Cirujano»)
- **Experiencia:** 33 años de servicio
- **Lema:** «Prevenir es salud»
- **Pregrado:** Universidad de Los Andes (ULA), extensión Valera
- **Especialización:** IVSS Clínica Maternidad Santa Ana
- **RIF:** V-057932364 (mostrar solo de forma discreta en el footer)

## 2. Consultorio, horario y contacto (única sede)
- **Dirección:** Av. Miranda, sector 4 Esquinas, Edificio Oficentro El Ruedo, Piso 1, Consultorio 1-5, Guatire, Edo. Miranda, Venezuela.
- **Horario:** Lunes, martes y jueves de 8:00 am a 12:00 pm (hora de Venezuela, UTC-4).
- **Modalidad:** Por orden de llegada (no requiere cita previa).
- **Preparación previa:** Ninguna.
- **Sugerencias para la visita:**
  - Puede acudir sola o acompañada.
  - Si tiene exámenes anteriores, puede llevarlos.
  - Opcional (no obligatorio): llevar perfil 21 y examen de orina.
- **WhatsApp:** `0424 2658267` (enlace `https://wa.me/584242658267`)
- **Instagram:** `@dr.rafaelbencomo`
- **Correo:** `dr.bencomorafael@gmail.com`
- **Costos:** No se publican precios fijos; se consultan directamente por WhatsApp.

## 3. Áreas de atención y estudios
- **Ginecología:**
  - Adolescentes (desarrollo puberal, primera menstruación, irregularidades del ciclo).
  - Mujeres en edad fértil (chequeos preventivos anuales).
  - Diagnóstico y tratamiento (infecciones vaginales o ITS, dolor pélvico, SOP, endometriosis, miomas, trastornos hormonales, fertilidad).
  - Climaterio y postmenopausia (sofocos, resequedad vaginal, vigilancia mamaria, suelo pélvico / incontinencia urinaria).
- **Obstetricia:**
  - Consulta preconcepcional (evaluación previa, suplementación, reducción de riesgos).
  - Control prenatal (bajo y alto riesgo, monitoreo materno-fetal con ecografía y análisis).
  - Atención de partos (natural o cesárea), puerperio y lactancia.
- **Estudios y procedimientos:** Ecografía básica, Citología, Biopsia cervical y de endometrio, Tipificación de VPH, Resolución quirúrgica y hospitalaria. *(Mostrar solo los nombres, sin descripciones.)*

## 4. Arquitectura e interactividad acordada
1. **Navbar + Indicador de horario en vivo:** Detecta día/hora actual en Venezuela (UTC-4) para indicar si hoy hay consulta o cuál es el próximo día hábil + acceso directo a WhatsApp.
2. **Portada + Caja horizontal protagonista del doctor:** Contenedor widescreen de alto contraste con la foto real integrada y pestañas internas interactivas (*Perfil*, *Formación*, *Enfoque médico*).
3. **Selector interactivo "¿En qué etapa o situación estás?":** Panel dinámico donde la paciente elige su situación y ve el enfoque + botón directo a WhatsApp, acompañado de la barra de estudios/procedimientos.
4. **Módulo Bento de Ubicación:** Mapa interactivo real de Google Maps (`<iframe>`), botón de "Cómo llegar", botón de "Copiar dirección" con feedback visual y mini checklist interactivo de preparación.
5. **Asistente interactivo de WhatsApp:** Selector de motivo, día estimado (Lun/Mar/Jue/Por definir), acompañante y nota opcional, con vista previa en vivo estilo burbuja de chat que arma el enlace `wa.me`.
6. **Preguntas frecuentes (Acordeón) + Footer minimalista** con RIF discreto.

## 5. Referencias visuales
- `drandrevanstraten.com` (claridad, sobriedad médica independiente).
- `ginecoestetica.com` (acabado moderno y femenino contemporáneo).

## 6. Pendientes por confirmar / integrar
- [x] Perfil confirmado: **Perfil 21**.
- [x] Integrar la foto profesional real del doctor (optimizada en `images/optimized/` en 640, 960 y 1280 px, AVIF/WebP/JPG; recorte 4:5, tono frío y fundido al `ink`).
- [x] Reemplazar el mapa por el `<iframe>` real de Google Maps del Oficentro El Ruedo (`https://maps.app.goo.gl/PEpNQcKPeWyYcApq7`).
- [x] Stack definido: **HTML + Tailwind 3 compilado + JS vanilla (ES modules)**. Sin React.
- [x] Paleta definida: **azul oscuro + frambuesa** (`#0B1220` / `#172A4F` + acento `#B4235A`). Tipografía: Plus Jakarta Sans.

## 7. Estado actual
- **Fase:** Todas las fases (0 a 5) completadas y verificadas en Chrome en 360, 390, 768, 1024, 1280 y 1440 px con 0 errores (`assets/styles.css` 24,6 KB minificado). Carrusel horizontal de 4 fotos reales en portada (con monitores de ecógrafo anonimizados), balance de color `mist`/`canvas`/`navy`, barra inferior fija móvil y SEO técnico listo para indexación (`robots.txt`, `sitemap.xml`, `canonical`, `og:url` y URLs absolutas en JSON-LD `Physician` apuntando a `https://dr-rafael-bencomo.vercel.app/`).
- **Documentos de seguimiento:** `specs/V-01/` a `specs/V-05/` (planes y checklists), `specs/specs.md` (bitácora).
- **Respaldo:** export original en `_referencia/index.stitch.html`.