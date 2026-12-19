import { AREAS, DOCTOR, STUDIES } from '../content.js';

function buildWhatsAppUrl(message) {
  return `${DOCTOR.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Fase 2: Selector interactivo de etapas (Ginecología / Obstetricia)
 * y lista de estudios y procedimientos (solo nombres, con enlace directo a WhatsApp).
 * Todo el render dinámico usa nodos DOM y textContent (sin innerHTML con datos).
 */
export function initStages() {
  const areaButtons = Array.from(document.querySelectorAll('[data-area-tab]'));
  const listEl = document.querySelector('[data-stages-list]');
  const areaLabelEl = document.querySelector('[data-stage-area]');
  const titleEl = document.querySelector('[data-stage-title]');
  const itemsEl = document.querySelector('[data-stage-items]');
  const waLinkEl = document.querySelector('[data-stage-wa]');
  const studiesListEl = document.querySelector('[data-studies-list]');

  if (!areaButtons.length || !listEl || !titleEl || !itemsEl || !waLinkEl) {
    return;
  }

  let currentAreaKey = 'ginecologia';
  let currentSituationId = AREAS.ginecologia.situations[0].id;

  function renderPanel(areaKey, situation) {
    if (areaLabelEl) {
      areaLabelEl.textContent = AREAS[areaKey].label;
    }
    titleEl.textContent = situation.title;

    itemsEl.replaceChildren();
    situation.items.forEach((itemText) => {
      const li = document.createElement('li');
      li.className = 'flex items-start gap-3 text-slate';

      const dot = document.createElement('span');
      dot.setAttribute('aria-hidden', 'true');
      dot.className = 'mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-raspberry';

      const text = document.createElement('span');
      text.textContent = itemText;

      li.append(dot, text);
      itemsEl.appendChild(li);
    });

    waLinkEl.href = buildWhatsAppUrl(situation.waPrompt);
  }

  function renderSituationList(areaKey) {
    const area = AREAS[areaKey];
    listEl.replaceChildren();

    area.situations.forEach((situation, index) => {
      const isSelected = situation.id === currentSituationId;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.situationId = situation.id;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.className = [
        'snap-start shrink-0 whitespace-nowrap rounded-control px-4 py-2.5 text-left type-body-sm transition-colors',
        'lg:w-full lg:whitespace-normal lg:rounded-none lg:px-6 lg:py-4 lg:border-0 lg:border-b lg:border-b-line lg:last:border-b-0 lg:border-l-2',
        isSelected
          ? 'bg-raspberry-wash font-semibold text-ink border border-raspberry/30 lg:border-l-raspberry'
          : 'bg-mist text-slate border border-transparent hover:bg-mist hover:text-ink lg:bg-canvas lg:border-l-transparent lg:hover:bg-mist',
      ].join(' ');

      btn.textContent = situation.title;

      btn.addEventListener('click', () => {
        if (currentSituationId === situation.id) return;
        currentSituationId = situation.id;
        renderSituationList(currentAreaKey);
        renderPanel(currentAreaKey, situation);
      });

      btn.addEventListener('keydown', (event) => {
        const buttons = Array.from(listEl.querySelectorAll('button'));
        let nextIndex = null;

        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          nextIndex = (index + 1) % buttons.length;
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          nextIndex = (index - 1 + buttons.length) % buttons.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = buttons.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          const nextSit = area.situations[nextIndex];
          currentSituationId = nextSit.id;
          renderSituationList(currentAreaKey);
          renderPanel(currentAreaKey, nextSit);
          const refreshedButtons = Array.from(listEl.querySelectorAll('button'));
          refreshedButtons[nextIndex]?.focus();
        }
      });

      listEl.appendChild(btn);
    });
  }

  function selectArea(areaKey, { focus = false } = {}) {
    if (!AREAS[areaKey]) return;
    currentAreaKey = areaKey;
    currentSituationId = AREAS[areaKey].situations[0].id;

    areaButtons.forEach((btn) => {
      const isSelected = btn.dataset.areaTab === areaKey;
      btn.setAttribute('aria-selected', String(isSelected));
      btn.tabIndex = isSelected ? 0 : -1;

      btn.classList.toggle('bg-navy', isSelected);
      btn.classList.toggle('text-canvas', isSelected);
      btn.classList.toggle('text-slate', !isSelected);
      btn.classList.toggle('hover:text-ink', !isSelected);

      if (isSelected && focus) {
        btn.focus();
      }
    });

    renderSituationList(areaKey);
    renderPanel(areaKey, AREAS[areaKey].situations[0]);
  }

  areaButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      selectArea(btn.dataset.areaTab);
    });

    btn.addEventListener('keydown', (event) => {
      let targetIndex = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        targetIndex = (index + 1) % areaButtons.length;
      } else if (event.key === 'Home') {
        targetIndex = 0;
      } else if (event.key === 'End') {
        targetIndex = areaButtons.length - 1;
      }

      if (targetIndex !== null) {
        event.preventDefault();
        selectArea(areaButtons[targetIndex].dataset.areaTab, { focus: true });
      }
    });
  });

  // Render de la lista de estudios (solo nombres, sin descripciones)
  if (studiesListEl) {
    studiesListEl.replaceChildren();
    STUDIES.forEach((studyName, idx) => {
      const li = document.createElement('li');
      li.className = idx === STUDIES.length - 1 ? 'bg-canvas md:col-span-2' : 'bg-canvas';

      const link = document.createElement('a');
      link.href = buildWhatsAppUrl(`Hola, quisiera información sobre ${studyName}.`);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className =
        'group flex h-full min-h-[52px] items-center justify-between gap-4 bg-canvas px-6 py-4 transition-colors hover:bg-mist';

      const nameSpan = document.createElement('span');
      nameSpan.className = 'text-[0.975rem] font-medium text-ink';
      nameSpan.textContent = studyName;

      const actionSpan = document.createElement('span');
      actionSpan.className =
        'shrink-0 type-ui text-slate transition-colors group-hover:text-raspberry group-focus-visible:text-raspberry';
      actionSpan.textContent = 'Consultar';

      link.append(nameSpan, actionSpan);
      li.appendChild(link);
      studiesListEl.appendChild(li);
    });
  }

  selectArea(currentAreaKey);
}
