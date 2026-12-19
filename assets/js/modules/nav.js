/**
 * Menú móvil accesible:
 * - Toggle con aria-expanded
 * - Cierra con Escape, al hacer clic en un enlace o al pasar a desktop
 * - Devuelve el foco al botón al cerrarse
 */
export function initNav() {
  const toggleBtn = document.querySelector('[data-nav-toggle]');
  const menu = document.querySelector('[data-nav-menu]');
  if (!toggleBtn || !menu) return;

  const iconOpen = toggleBtn.querySelector('[data-nav-icon-open]');
  const iconClose = toggleBtn.querySelector('[data-nav-icon-close]');
  const menuLinks = Array.from(menu.querySelectorAll('a'));

  let isOpen = false;

  function setOpen(nextState, { restoreFocus = false } = {}) {
    isOpen = nextState;
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );

    menu.hidden = !isOpen;

    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
    }

    if (isOpen && menuLinks[0]) {
      menuLinks[0].focus();
    } else if (!isOpen && restoreFocus) {
      toggleBtn.focus();
    }
  }

  toggleBtn.addEventListener('click', () => {
    setOpen(!isOpen, { restoreFocus: isOpen });
  });

  menuLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (isOpen) {
        setOpen(false);
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      setOpen(false, { restoreFocus: true });
    }
  });

  const desktopMq = window.matchMedia('(min-width: 1024px)');
  const handleBreakpoint = (event) => {
    if (event.matches && isOpen) {
      setOpen(false);
    }
  };

  if (typeof desktopMq.addEventListener === 'function') {
    desktopMq.addEventListener('change', handleBreakpoint);
  }
}
