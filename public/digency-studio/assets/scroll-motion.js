(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;
  const groups = [
    ['.feature .two > div:first-child', 'rise'],
    ['.feature .desk', 'desk'],
    ['.section-head > div:first-child, .contact-inner > div:first-child', 'rise'],
    ['.reviews-grid > figure', 'review'],
    ['.offer-list > a, .work-grid > article', 'rise'],
    ['.service-detail > div, .case-study > div:not(.flow-card):not(.test-card)', 'rise'],
    ['.case-study > .flow-card, .case-study > .test-card, .video-testimonial > figcaption', 'rise'],
  ];
  const items = new Map();
  for (const [selector, kind] of groups) {
    for (const el of document.querySelectorAll(selector)) {
      items.set(el, kind);
    }
  }
  const observer = new IntersectionObserver(entries => {
    const intersecting = entries.filter(e => e.isIntersecting)
      .sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
    let groupStart = -Infinity;
    let order = 0;
    for (const entry of intersecting) {
      const el = entry.target;
      observer.unobserve(el);
      if (motion.matches || el.matches(':focus-within')) continue;
      const top = entry.boundingClientRect.top;
      if (Math.abs(top - groupStart) > 24) { order = 0; groupStart = top; }
      el.style.setProperty('--scroll-delay', `${Math.min(order++, 2) * 70}ms`);
      el.dataset.scrollEnter = items.get(el);
    }
  }, {rootMargin: '0px 0px -7% 0px', threshold: 0});
  for (const el of items.keys()) {
    // Above-the-fold and already visible content stay still on load.
    if (el.getBoundingClientRect().top >= window.innerHeight) observer.observe(el);
  }
  motion.addEventListener?.('change', (event) => {
    if (event.matches) {
      observer.disconnect();
      for (const el of items.keys()) el.removeAttribute('data-scroll-enter');
    }
  });
})();
