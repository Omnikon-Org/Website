// Lightweight, reduced-motion-safe UI enhancements:
// 1. Single scroll-reveal via IntersectionObserver (fade + 12px rise, once)
// 2. Proof-strip count-up once with reduced-motion fallback

(function initMotion() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = document.querySelectorAll('.reveal-on-scroll');

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
})();
