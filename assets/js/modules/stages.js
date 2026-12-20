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

  // Render de la cuadrícula de tarjetas de estudios (imagen 4:3 + solo nombre + acceso a WhatsApp)
  if (studiesListEl) {
    studiesListEl.replaceChildren();
    STUDIES.forEach((study) => {
      const li = document.createElement('li');
      li.className = 'flex';

      const link = document.createElement('a');
      link.href = buildWhatsAppUrl(`Hola, quisiera información sobre ${study.name}.`);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className =
        'group flex w-full flex-col overflow-hidden rounded-bento border border-white/15 bg-canvas transition-colors hover:border-raspberry-soft';

      const mediaWrap = document.createElement('div');
      mediaWrap.className = 'aspect-[4/3] w-full overflow-hidden bg-mist';

      const picture = document.createElement('picture');

      const avifSource = document.createElement('source');
      avifSource.type = 'image/avif';
      avifSource.srcset = `images/optimized/${study.image}-480.avif 480w, images/optimized/${study.image}-800.avif 800w`;
      avifSource.sizes = '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 240px';

      const webpSource = document.createElement('source');
      webpSource.type = 'image/webp';
      webpSource.srcset = `images/optimized/${study.image}-480.webp 480w, images/optimized/${study.image}-800.webp 800w`;
      webpSource.sizes = '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 240px';

      const img = document.createElement('img');
      img.src = `images/optimized/${study.image}-480.jpg`;
      img.srcset = `images/optimized/${study.image}-480.jpg 480w, images/optimized/${study.image}-800.jpg 800w`;
      img.sizes = '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 240px';
      img.width = 480;
      img.height = 360;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = study.alt;
      img.className = 'h-full w-full object-cover';

      picture.append(avifSource, webpSource, img);
      mediaWrap.appendChild(picture);

      const body = document.createElement('div');
      body.className = 'flex flex-1 flex-col justify-between gap-3 p-4';

      const textGroup = document.createElement('div');

      const nameSpan = document.createElement('span');
      nameSpan.className = 'block text-[0.95rem] font-semibold leading-snug tracking-tight text-ink';
      nameSpan.textContent = study.name;

      const descSpan = document.createElement('p');
      descSpan.className = 'mt-1.5 text-xs leading-relaxed text-slate';
      descSpan.textContent = study.description;

      textGroup.append(nameSpan, descSpan);

      const actionSpan = document.createElement('span');
      actionSpan.className =
        'inline-flex items-center gap-1.5 type-ui text-slate transition-colors group-hover:text-raspberry group-focus-visible:text-raspberry';

      const waIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      waIcon.setAttribute('aria-hidden', 'true');
      waIcon.setAttribute('viewBox', '0 0 24 24');
      waIcon.setAttribute('fill', 'none');
      waIcon.setAttribute('stroke', 'currentColor');
      waIcon.setAttribute('stroke-width', '1.5');
      waIcon.setAttribute('stroke-linecap', 'round');
      waIcon.setAttribute('stroke-linejoin', 'round');
      waIcon.setAttribute('class', 'h-3.5 w-3.5 shrink-0');

      const p1 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p1.setAttribute('d', 'M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21');
      const p2 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p2.setAttribute(
        'd',
        'M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1'
      );
      waIcon.append(p1, p2);

      const actionLabel = document.createElement('span');
      actionLabel.textContent = 'Consultar';

      actionSpan.append(waIcon, actionLabel);

      body.append(textGroup, actionSpan);
      link.append(mediaWrap, body);
      li.appendChild(link);
      studiesListEl.appendChild(li);
    });
  }

  selectArea(currentAreaKey);
}
