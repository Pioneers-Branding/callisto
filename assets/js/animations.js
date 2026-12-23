/* ==========================================================================
   Dr. Manish Jain · Callisto — Motion & Scroll Choreography (Lenis + GSAP)
   ========================================================================== */
(function () {
  'use strict';

  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);

  const bindSmoothAnchors = (scrollFn) => {
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = hash === '#top' ? document.body : document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      scrollFn(target === document.body ? 0 : target);
      if (target !== document.body) {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        history.replaceState(null, '', hash);
      }
    });
  };

  if (reducedMotion || !hasGsap) {
    root.classList.remove('js-anim');
    bindSmoothAnchors((t) => (t === 0 ? window.scrollTo({ top: 0 }) : t.scrollIntoView()));
    return;
  }

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'power3.out', duration: 0.85 });

  let lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({
      lerp: 0.095,
      wheelMultiplier: 0.95,
      smoothWheel: true,
    });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const getHeaderHeight = () => {
    const base = parseFloat(getComputedStyle(root).getPropertyValue('--header-h')) || 78;
    const tocBar = document.querySelector('.proc-toc-bar');
    return base + (tocBar ? tocBar.offsetHeight : 0);
  };
  bindSmoothAnchors((target) => {
    if (lenis) {
      lenis.scrollTo(target, { offset: target === 0 ? 0 : -getHeaderHeight() + 2, duration: 1.1 });
    } else if (target === 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });

  const splitWords = (el, outerClass, innerClass) => {
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(' '));
              return;
            }
            const outer = document.createElement('span');
            outer.className = outerClass;
            if (innerClass) {
              const inner = document.createElement('span');
              inner.className = innerClass;
              inner.textContent = part;
              outer.appendChild(inner);
            } else {
              outer.textContent = part;
            }
            frag.appendChild(outer);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    };
    walk(el);
  };

  const startMotion = () => {
    window.__siteReady = true;

    gsap.utils.toArray('[data-reveal], [data-split]').forEach((el) => {
      gsap.set(el, { opacity: 1, y: 0, clearProps: 'transform' });
    });

    window.addEventListener('load', () => ScrollTrigger.refresh());
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startMotion);
  } else {
    startMotion();
  }
})();
