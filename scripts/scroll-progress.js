/**
 * Scroll progress bar: fills the gradient bar at the top of the page
 * as the visitor scrolls down.
 */
(function() {
  "use strict";

  const bar = document.querySelector('.scroll-progress');
  if (!bar) return;

  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = progress + '%';
  }

  document.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
})();
