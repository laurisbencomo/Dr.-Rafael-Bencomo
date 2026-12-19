/**
 * Barra inferior fija en móvil (< 1024px):
 * - Acceso rápido a WhatsApp y Cómo llegar
 * - Se oculta suavemente cuando el usuario llega a #contacto o <footer>
 */
export function initMobileBar() {
  const bar = document.querySelector('[data-mobile-bar]');
  if (!bar) return;

  const hideTargets = [
    document.getElementById('contacto'),
    document.querySelector('footer'),
  ].filter(Boolean);

  if (!hideTargets.length || typeof IntersectionObserver === 'undefined') return;

  const visibleSet = new Set();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleSet.add(entry.target);
        } else {
          visibleSet.delete(entry.target);
        }
      });

      const shouldHide = visibleSet.size > 0;
      bar.classList.toggle('translate-y-full', shouldHide);
      bar.classList.toggle('opacity-0', shouldHide);
      bar.classList.toggle('pointer-events-none', shouldHide);
      bar.setAttribute('aria-hidden', String(shouldHide));
    },
    { threshold: 0.12 }
  );

  hideTargets.forEach((el) => observer.observe(el));
}
