/**
 * Carrusel horizontal de la portada:
 * - Deslizamiento horizontal táctil (scroll-snap) + botones Anterior / Siguiente
 * - Indicadores de progreso con barra activa en raspberry
 * - Pie dinámico sincronizado con la diapositiva activa
 * - Avance automático suave con pausa al interactuar y desactivado en prefers-reduced-motion
 */
export function initCarousel() {
  const root = document.querySelector('[data-hero-carousel]');
  if (!root) return;

  const track = root.querySelector('[data-carousel-track]');
  const slides = Array.from(root.querySelectorAll('[data-carousel-slide]'));
  const prevBtn = root.querySelector('[data-carousel-prev]');
  const nextBtn = root.querySelector('[data-carousel-next]');
  const dots = Array.from(root.querySelectorAll('[data-carousel-dot]'));
  const captionEl = root.querySelector('[data-carousel-caption]');

  if (!track || !slides.length) return;

  let activeIndex = 0;
  let autoplayTimer = null;
  let scrollRaf = null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function syncUI(index) {
    activeIndex = index;

    dots.forEach((dot, idx) => {
      const isActive = idx === activeIndex;
      dot.setAttribute('aria-current', isActive ? 'true' : 'false');
      dot.classList.toggle('w-6', isActive);
      dot.classList.toggle('bg-raspberry', isActive);
      dot.classList.toggle('w-2', !isActive);
      dot.classList.toggle('bg-line-strong', !isActive);
    });

    if (captionEl) {
      const nextCaption = slides[activeIndex]?.dataset.caption;
      if (nextCaption) {
        captionEl.textContent = nextCaption;
      }
    }
  }

  function goTo(index, { instant = false } = {}) {
    const wrapped = (index + slides.length) % slides.length;
    const targetLeft = wrapped * track.clientWidth;

    track.scrollTo({
      left: targetLeft,
      behavior: instant || prefersReducedMotion ? 'auto' : 'smooth',
    });

    syncUI(wrapped);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      window.clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function startAutoplay() {
    if (prefersReducedMotion || autoplayTimer) return;
    autoplayTimer = window.setInterval(() => {
      goTo(activeIndex + 1);
    }, 4000);
  }

  prevBtn?.addEventListener('click', () => {
    stopAutoplay();
    goTo(activeIndex - 1);
    startAutoplay();
  });

  nextBtn?.addEventListener('click', () => {
    stopAutoplay();
    goTo(activeIndex + 1);
    startAutoplay();
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      stopAutoplay();
      goTo(idx);
      startAutoplay();
    });
  });

  track.addEventListener(
    'scroll',
    () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = null;
        const width = track.clientWidth;
        if (!width) return;
        const nextIndex = Math.round(track.scrollLeft / width);
        if (nextIndex !== activeIndex && nextIndex >= 0 && nextIndex < slides.length) {
          syncUI(nextIndex);
        }
      });
    },
    { passive: true }
  );

  root.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      stopAutoplay();
      goTo(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stopAutoplay();
      goTo(activeIndex - 1);
    }
  });

  root.addEventListener('mouseenter', stopAutoplay);
  root.addEventListener('mouseleave', startAutoplay);
  root.addEventListener('focusin', stopAutoplay);
  root.addEventListener('focusout', () => {
    if (!root.contains(document.activeElement)) {
      startAutoplay();
    }
  });
  track.addEventListener('touchstart', stopAutoplay, { passive: true });

  syncUI(0);
  startAutoplay();
}
