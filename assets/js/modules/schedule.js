import { DOCTOR } from '../content.js';

const { days: CONSULT_DAYS, openHour: OPEN_HOUR, closeHour: CLOSE_HOUR, timeZone: TIME_ZONE } =
  DOCTOR.schedule;

const WEEKDAY_NAMES = [
  'domingo',
  'lunes',
  'martes',
  'miércoles',
  'jueves',
  'viernes',
  'sábado',
];

const MONTH_NAMES = [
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

/**
 * Obtiene la fecha/hora actual en Venezuela (UTC-4) o la fecha simulada con ?now=YYYY-MM-DDTHH:MM.
 * Venezuela no usa horario de verano (UTC-4 fijo).
 */
export function getCaracasParts(customDate = null) {
  let sourceDate = customDate;

  if (!sourceDate && typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const nowParam = params.get('now');
    if (nowParam) {
      // Interpreta ?now=2026-12-21T09:00 directamente como hora de Venezuela (-04:00)
      const normalized = /[zZ]|[+-]\d{2}:?\d{2}$/.test(nowParam)
        ? nowParam
        : `${nowParam}-04:00`;
      const parsed = new Date(normalized);
      if (!Number.isNaN(parsed.getTime())) {
        sourceDate = parsed;
      }
    }
  }

  const date = sourceDate ?? new Date();

  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });

  const parts = Object.fromEntries(
    formatter
      .formatToParts(date)
      .filter((p) => p.type !== 'literal')
      .map((p) => [p.type, Number(p.value)])
  );

  // Calcula el día de la semana de forma determinista con UTC sobre la fecha local de Caracas
  const localNoonUtc = new Date(Date.UTC(parts.year, parts.month - 1, parts.day, 12, 0, 0));
  const weekday = localNoonUtc.getUTCDay();

  return {
    year: parts.year,
    month: parts.month, // 1..12
    day: parts.day,
    hour: parts.hour,
    minute: parts.minute,
    weekday, // 0=domingo .. 6=sábado
  };
}

/**
 * Encuentra el próximo día de consulta (lunes, martes o jueves) a partir de una fecha en Caracas.
 */
export function getNextConsultDate(parts, includeToday = false) {
  const startOffset = includeToday ? 0 : 1;

  for (let offset = startOffset; offset <= 7; offset += 1) {
    const candidate = new Date(
      Date.UTC(parts.year, parts.month - 1, parts.day + offset, 12, 0, 0)
    );
    const weekday = candidate.getUTCDay();
    if (CONSULT_DAYS.includes(weekday)) {
      return {
        year: candidate.getUTCFullYear(),
        month: candidate.getUTCMonth() + 1,
        day: candidate.getUTCDate(),
        weekday,
        weekdayName: WEEKDAY_NAMES[weekday],
        monthName: MONTH_NAMES[candidate.getUTCMonth()],
      };
    }
  }

  return null;
}

/**
 * Calcula el estado en vivo del consultorio.
 * Estados posibles: 'open' | 'today_before' | 'closed'
 */
export function getScheduleStatus(customDate = null) {
  const now = getCaracasParts(customDate);
  const isConsultDay = CONSULT_DAYS.includes(now.weekday);
  const minutesNow = now.hour * 60 + now.minute;
  const openMinutes = OPEN_HOUR * 60;
  const closeMinutes = CLOSE_HOUR * 60;

  if (isConsultDay && minutesNow >= openMinutes && minutesNow < closeMinutes) {
    return {
      state: 'open',
      headline: 'Consulta abierta hasta las 12:00 pm',
      shortLabel: 'Consulta abierta hasta las 12:00 pm',
      detail: 'Atención hoy por orden de llegada en el Oficentro El Ruedo.',
      now,
    };
  }

  if (isConsultDay && minutesNow < openMinutes) {
    return {
      state: 'today_before',
      headline: 'Hoy hay consulta desde las 8:00 am',
      shortLabel: 'Hoy hay consulta desde las 8:00 am',
      detail: 'De 8:00 am a 12:00 pm por orden de llegada, sin cita previa.',
      now,
    };
  }

  const next = getNextConsultDate(now, false);
  const formattedNext = next
    ? `${next.weekdayName} ${next.day} de ${next.monthName}, 8:00 am`
    : 'próximo día hábil, 8:00 am';

  return {
    state: 'closed',
    headline: `Próxima consulta: ${formattedNext}`,
    shortLabel: `Próxima consulta: ${next ? `${next.weekdayName} ${next.day}, 8:00 am` : '8:00 am'}`,
    detail: 'Consulta lunes, martes y jueves de 8:00 am a 12:00 pm, por orden de llegada.',
    now,
    next,
  };
}

function renderSchedule() {
  const status = getScheduleStatus();

  const dots = document.querySelectorAll('[data-schedule-dot]');
  dots.forEach((dot) => {
    dot.classList.remove('bg-live', 'bg-raspberry', 'bg-slate');
    if (status.state === 'open') {
      dot.classList.add('bg-live');
    } else if (status.state === 'today_before') {
      dot.classList.add('bg-raspberry');
    } else {
      dot.classList.add('bg-slate');
    }
  });

  document.querySelectorAll('[data-schedule-headline]').forEach((el) => {
    el.textContent = status.headline;
  });

  document.querySelectorAll('[data-schedule-short]').forEach((el) => {
    el.textContent = status.shortLabel;
  });

  document.querySelectorAll('[data-schedule-detail]').forEach((el) => {
    el.textContent = status.detail;
  });
}

export function initSchedule() {
  renderSchedule();

  // Refresca cada minuto si no estamos en modo de prueba fija con ?now=
  const hasTestParam =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).has('now');

  if (!hasTestParam) {
    window.setInterval(renderSchedule, 60_000);
  }
}
