import { DOCTOR } from '../content.js';
import { getCaracasParts } from './schedule.js';

const SHORT_MONTHS = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
];

const FULL_MONTHS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

const DAY_META = {
  lunes: { weekday: 1, label: 'lunes' },
  martes: { weekday: 2, label: 'martes' },
  jueves: { weekday: 4, label: 'jueves' },
};

/**
 * Calcula la próxima fecha real en hora de Venezuela para un día de consulta (lunes, martes o jueves).
 * Si hoy coincide con ese día y todavía no son las 12:00 pm, usa la fecha de hoy; si no, la semana siguiente.
 */
function getNextOccurrence(targetWeekday, nowParts) {
  let diff = (targetWeekday - nowParts.weekday + 7) % 7;
  if (diff === 0 && nowParts.hour >= DOCTOR.schedule.closeHour) {
    diff = 7;
  }

  const candidate = new Date(
    Date.UTC(nowParts.year, nowParts.month - 1, nowParts.day + diff, 12, 0, 0)
  );

  const day = candidate.getUTCDate();
  const monthIdx = candidate.getUTCMonth();

  return {
    day,
    shortDate: `${day} ${SHORT_MONTHS[monthIdx]}`,
    fullDate: `${day} de ${FULL_MONTHS[monthIdx]}`,
    isToday: diff === 0,
  };
}

async function copyTextSafe(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } finally {
    document.body.removeChild(textarea);
  }
  return ok;
}

export function initWaAssistant() {
  const formRoot = document.querySelector('[data-wa-assistant]');
  if (!formRoot) return;

  const previewEl = formRoot.querySelector('[data-wa-preview]');
  const openBtn = formRoot.querySelector('[data-wa-open]');
  const copyBtn = formRoot.querySelector('[data-wa-copy]');
  const copyLabel = copyBtn?.querySelector('[data-wa-copy-label]');
  const copyIcon = copyBtn?.querySelector('[data-wa-copy-icon]');
  const checkIcon = copyBtn?.querySelector('[data-wa-check-icon]');
  const copyStatus = formRoot.querySelector('[data-wa-copy-status]');
  const noteInput = formRoot.querySelector('[data-wa-note]');
  const noteCount = formRoot.querySelector('[data-wa-note-count]');

  if (!previewEl || !openBtn) return;

  const nowParts = getCaracasParts();
  const dayDates = {};

  Object.entries(DAY_META).forEach(([key, meta]) => {
    const occurrence = getNextOccurrence(meta.weekday, nowParts);
    dayDates[key] = occurrence;

    const dateBadge = formRoot.querySelector(`[data-wa-day-date="${key}"]`);
    if (dateBadge) {
      dateBadge.textContent = occurrence.isToday
        ? `Hoy, ${occurrence.shortDate}`
        : occurrence.shortDate;
    }
  });

  const state = {
    motivo: 'Ginecología',
    dia: 'lunes',
    acompanante: 'Sola',
    nota: '',
  };

  function buildMessage() {
    const lines = [];

    if (state.motivo === 'Consultar costo') {
      lines.push('Hola, quisiera consultar el costo de la consulta con el Dr. Rafael Bencomo.');
    } else if (state.motivo === 'Estudios') {
      lines.push('Hola, quisiera información sobre estudios y procedimientos en el consultorio del Dr. Rafael Bencomo.');
    } else {
      lines.push(`Hola, quisiera información para acudir a consulta de ${state.motivo} con el Dr. Rafael Bencomo.`);
    }

    if (state.dia === 'por-definir') {
      lines.push('Día estimado de visita: por definir.');
    } else if (dayDates[state.dia]) {
      const meta = DAY_META[state.dia];
      const occ = dayDates[state.dia];
      lines.push(`Día estimado de visita: ${meta.label} ${occ.fullDate} (8:00 am a 12:00 pm).`);
    }

    lines.push(
      state.acompanante === 'Acompañada'
        ? 'Acudiría acompañada.'
        : 'Acudiría sola.'
    );

    const trimmedNote = state.nota.trim();
    if (trimmedNote) {
      lines.push(`Nota adicional: ${trimmedNote}`);
    }

    return lines.join('\n');
  }

  function updatePreview() {
    const message = buildMessage();
    previewEl.textContent = message;
    openBtn.href = `${DOCTOR.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
  }

  function initRadioGroup(groupName) {
    const groupEl = formRoot.querySelector(`[data-wa-group="${groupName}"]`);
    if (!groupEl) return;

    const radios = Array.from(groupEl.querySelectorAll('[role="radio"]'));
    if (!radios.length) return;

    function selectRadio(targetRadio, { focus = false } = {}) {
      radios.forEach((radio) => {
        const isChecked = radio === targetRadio;
        radio.setAttribute('aria-checked', String(isChecked));
        radio.tabIndex = isChecked ? 0 : -1;

        radio.classList.toggle('border-raspberry', isChecked);
        radio.classList.toggle('bg-raspberry-wash', isChecked);
        radio.classList.toggle('text-ink', isChecked);
        radio.classList.toggle('font-semibold', isChecked);

        radio.classList.toggle('border-line', !isChecked);
        radio.classList.toggle('bg-canvas', !isChecked);
        radio.classList.toggle('text-slate', !isChecked);
      });

      state[groupName] = targetRadio.dataset.waValue ?? state[groupName];
      updatePreview();

      if (focus) {
        targetRadio.focus();
      }
    }

    radios.forEach((radio, index) => {
      radio.addEventListener('click', () => selectRadio(radio));

      radio.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          nextIndex = (index + 1) % radios.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          nextIndex = (index - 1 + radios.length) % radios.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = radios.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          selectRadio(radios[nextIndex], { focus: true });
        }
      });
    });

    const initial =
      radios.find((r) => r.getAttribute('aria-checked') === 'true') ?? radios[0];
    selectRadio(initial);
  }

  initRadioGroup('motivo');
  initRadioGroup('dia');
  initRadioGroup('acompanante');

  if (noteInput) {
    const maxLen = Number(noteInput.getAttribute('maxlength')) || 280;
    const syncNote = () => {
      state.nota = noteInput.value.slice(0, maxLen);
      if (noteCount) {
        noteCount.textContent = `${state.nota.length} / ${maxLen}`;
      }
      updatePreview();
    };
    noteInput.addEventListener('input', syncNote);
    syncNote();
  }

  if (copyBtn) {
    let resetTimer = null;
    copyBtn.addEventListener('click', async () => {
      try {
        const ok = await copyTextSafe(buildMessage());
        if (!ok) return;

        if (copyLabel) copyLabel.textContent = 'Mensaje copiado';
        if (copyIcon) copyIcon.classList.add('hidden');
        if (checkIcon) checkIcon.classList.remove('hidden');
        if (copyStatus) copyStatus.textContent = 'Mensaje copiado al portapapeles.';

        if (resetTimer) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          if (copyLabel) copyLabel.textContent = 'Copiar mensaje';
          if (copyIcon) copyIcon.classList.remove('hidden');
          if (checkIcon) checkIcon.classList.add('hidden');
          if (copyStatus) copyStatus.textContent = '';
        }, 2500);
      } catch {
        if (copyStatus) {
          copyStatus.textContent = 'No se pudo copiar automáticamente. Puedes usar el botón Abrir WhatsApp.';
        }
      }
    });
  }

  // Año actual en footer
  const yearEl = document.querySelector('[data-current-year]');
  if (yearEl) {
    yearEl.textContent = String(nowParts.year);
  }
}
