/**
 * Pestañas ARIA del módulo del doctor:
 * - Flechas izquierda/derecha/arriba/abajo, Inicio (Home) y Fin (End)
 * - Indicador deslizante en raspberry-soft (horizontal en móvil, vertical en desktop)
 * - Paneles independientes con atributo hidden
 */
export function initTabs() {
  const tablist = document.querySelector('[data-doctor-tablist]');
  if (!tablist) return;

  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const indicator = tablist.querySelector('[data-tab-indicator]');
  if (!tabs.length) return;

  const isDesktopVertical = () => window.matchMedia('(min-width: 1024px)').matches;

  function positionIndicator(activeTab) {
    if (!indicator || !activeTab) return;
    const listRect = tablist.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();

    if (isDesktopVertical()) {
      const offsetY = tabRect.top - listRect.top;
      indicator.style.width = '3px';
      indicator.style.height = `${tabRect.height}px`;
      indicator.style.transform = `translate(0px, ${offsetY}px)`;
    } else {
      const offsetX = tabRect.left - listRect.left;
      indicator.style.width = `${tabRect.width}px`;
      indicator.style.height = '2px';
      indicator.style.transform = `translate(${offsetX}px, 0px)`;
    }
  }

  function activateTab(nextTab, { focus = false } = {}) {
    tabs.forEach((tab) => {
      const isSelected = tab === nextTab;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;

      tab.classList.toggle('text-canvas', isSelected);
      tab.classList.toggle('bg-canvas/10', isSelected);
      tab.classList.toggle('text-fog', !isSelected);

      const panelId = tab.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (panel) {
        panel.hidden = !isSelected;
      }
    });

    positionIndicator(nextTab);

    if (focus) {
      nextTab.focus();
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      activateTab(tab);
    });

    tab.addEventListener('keydown', (event) => {
      let targetIndex = null;

      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        targetIndex = (index + 1) % tabs.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        targetIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === 'Home') {
        targetIndex = 0;
      } else if (event.key === 'End') {
        targetIndex = tabs.length - 1;
      }

      if (targetIndex !== null) {
        event.preventDefault();
        activateTab(tabs[targetIndex], { focus: true });
      }
    });
  });

  const initialActive =
    tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') ?? tabs[0];
  activateTab(initialActive);

  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(() => {
      const current = tabs.find(
        (tab) => tab.getAttribute('aria-selected') === 'true'
      );
      positionIndicator(current);
    });
    observer.observe(tablist);
  } else {
    window.addEventListener('resize', () => {
      const current = tabs.find(
        (tab) => tab.getAttribute('aria-selected') === 'true'
      );
      positionIndicator(current);
    });
  }
}
