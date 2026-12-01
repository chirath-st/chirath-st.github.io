// Main edition, home page (redesign v2). The page is complete with JS off; this only adds the header progress line,
// the footer switches ("Ink · Orange", "Turn off animation") and a one-time fade-up for the work rows and CV lines.
import { enableSmoothScroll, initColour, initMotionToggle, initHeader, motionAllowed } from './prefs.js';

initHeader();
enableSmoothScroll();
initColour();

function initRise() {
  const items = [...document.querySelectorAll('.idx__i, .cv__i, .side__row li')];
  if (!items.length || !('IntersectionObserver' in window) || !motionAllowed()) return null;
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }),
    { rootMargin: '0px 0px -8% 0px' }
  );
  items.forEach((el) => {
    // Rows already on screen at load stay put; only rows further down fade up.
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.setAttribute('data-rise', '');
    io.observe(el);
  });
  return { stop: () => { io.disconnect(); items.forEach((el) => el.classList.add('is-in')); } };
}

const rise = initRise();
initMotionToggle((off) => { if (off) rise?.stop(); });
