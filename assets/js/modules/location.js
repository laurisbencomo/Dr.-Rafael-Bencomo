import { DOCTOR } from '../content.js';
import { getCaracasParts } from './schedule.js';

const CHECKLIST_STORAGE_KEY = 'dr-bencomo-visit-checklist-v1';

const WEEK_DAYS = [
  { weekday: 1, short: 'Lun', mobile: 'L', full: 'Lunes' },
  { weekday: 2, short: 'Mar', mobile: 'M', full: 'Martes' },
  { weekday: 3, short: 'Mié', mobile: 'X', full: 'Miércoles' },
  { weekday: 4, short: 'Jue', mobile: 'J', full: 'Jueves' },
  { weekday: 5, short: 'Vie', mobile: 'V', full: 'Viernes' },
  { weekday: 6, short: 'Sáb', mobile: 'S', full: 'Sábado' },
  { weekday: 0, short: 'Dom', mobile: 'D', full: 'Domingo' },
];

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

function initCopyAddress() {
  const copyBtn = document.querySelector('[data-copy-address]');
  if (!copyBtn) return;

  const labelEl = copyBtn.querySelector('[data-copy-label]');
  const iconCopy = copyBtn.querySelector('[data-copy-icon]');
  const iconCheck = copyBtn.querySelector('[data-check-icon]');
  const statusEl = document.querySelector('[data-copy-status]');

  let resetTimer = null;

  copyBtn.addEventListener('click', async () => {
    try {
      const copied = await copyTextSafe(DOCTOR.location.fullAddress);
      if (!copied) return;

      if (labelEl) labelEl.textContent = 'Dirección copiada';
      if (iconCopy) iconCopy.classList.add('hidden');
      if (iconCheck) iconCheck.classList.remove('hidden');
      if (statusEl) statusEl.textContent = 'Dirección copiada al portapapeles.';

      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        if (labelEl) labelEl.textContent = 'Copiar dirección';
        if (iconCopy) iconCopy.classList.remove('hidden');
        if (iconCheck) iconCheck.classList.add('hidden');
        if (statusEl) statusEl.textContent = '';
      }, 2500);
    } catch {
      if (statusEl) {
        statusEl.textContent = 'No se pudo copiar automáticamente. Puedes seleccionar la dirección.';
      }
    }
  });
}

function initWeekStrip() {
  const stripEl = document.querySelector('[data-week-strip]');
  if (!stripEl) return;

  const { weekday: todayWeekday } = getCaracasParts();
  const consultDays = DOCTOR.schedule.days;

  stripEl.replaceChildren();

  WEEK_DAYS.forEach((day) => {
    const isConsult = consultDays.includes(day.weekday);
    const isToday = day.weekday === todayWeekday;

    const li = document.createElement('li');
    li.className = [
      'flex flex-col items-center justify-between rounded-inner border px-1 py-2.5 text-center sm:px-2 sm:py-3',
      isToday
        ? 'border-raspberry bg-canvas'
        : isConsult
          ? 'border-line-strong bg-canvas'
          : 'border-line bg-mist/60',
    ].join(' ');

    if (isToday) {
      li.setAttribute('aria-current', 'date');
    }

    const srFull = document.createElement('span');
    srFull.className = 'sr-only';
    srFull.textContent = `${day.full}${isConsult ? ', día de consulta' : ', sin consulta'}${isToday ? ', hoy' : ''}`;

    const dayLabel = document.createElement('span');
    dayLabel.setAttribute('aria-hidden', 'true');
    dayLabel.className = [
      'type-ui',
      isConsult || isToday ? 'text-ink' : 'text-slate',
    ].join(' ');

    const mobileSpan = document.createElement('span');
    mobileSpan.className = 'sm:hidden';
    mobileSpan.textContent = day.mobile;

    const desktopSpan = document.createElement('span');
    desktopSpan.className = 'hidden sm:inline';
    desktopSpan.textContent = day.short;

    dayLabel.append(mobileSpan, desktopSpan);

    const indicator = document.createElement('span');
    indicator.setAttribute('aria-hidden', 'true');
    indicator.className = [
      'mt-2 h-1.5 w-1.5 rounded-full',
      isConsult ? 'bg-navy' : 'bg-line-strong',
    ].join(' ');

    const todayTag = document.createElement('span');
    todayTag.setAttribute('aria-hidden', 'true');
    todayTag.className = isToday
      ? 'mt-1.5 text-[0.6875rem] font-semibold leading-none text-raspberry'
      : 'mt-1.5 text-[0.6875rem] leading-none text-transparent select-none';
    todayTag.textContent = isToday ? 'Hoy' : '—';

    li.append(srFull, dayLabel, indicator, todayTag);
    stripEl.appendChild(li);
  });
}

function initVisitChecklist() {
  const listEl = document.querySelector('[data-visit-checklist]');
  if (!listEl) return;

  const checkboxes = Array.from(listEl.querySelectorAll('input[type="checkbox"]'));
  if (!checkboxes.length) return;

  let savedState = {};
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        savedState = parsed;
      }
    }
  } catch {
    savedState = {};
  }

  function persist() {
    const state = {};
    checkboxes.forEach((cb) => {
      if (cb.name) state[cb.name] = cb.checked;
    });
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignora si el navegador restringe localStorage
    }
  }

  checkboxes.forEach((cb) => {
    cb.checked = Boolean(cb.name && savedState[cb.name] === true);
    cb.addEventListener('change', persist);
  });
}

export function initLocation() {
  initCopyAddress();
  initWeekStrip();
  initVisitChecklist();
}
