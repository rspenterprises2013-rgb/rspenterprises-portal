import { useEffect } from 'react';

// Fades sections in as they scroll into view, and staggers the words of big headings.
export default function useReveal() {
  useEffect(() => {
    document.querySelectorAll('.rise-text').forEach((h) => {
      h.querySelectorAll('.rise-text__word').forEach((w, i) => {
        w.style.transitionDelay = `${i * 0.05}s`;
      });
    });
    const els = document.querySelectorAll('[data-reveal], .rise-text');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
