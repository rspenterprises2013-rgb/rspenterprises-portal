import { useEffect, useState } from 'react';

const SLIDE_MS = 6000;

const SLIDES = [
  { label: 'Basement excavation', src: '/img/photos/excavator-cut-edge.webp', alt: 'Excavator cutting a clean basement edge' },
  { label: 'Survey & levels', src: '/img/photos/basement-survey.webp', alt: 'Site engineer in helmet and hi-vis taking levels' },
  { label: 'Bulk excavation', src: '/img/photos/excavation-loading.webp', alt: 'Two RSP excavators loading tippers on a large excavation site' },
  { label: 'Every new site', src: '/img/photos/bhoomi-pooja.webp', alt: 'Bhoomi pooja before work starts on a new site' },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [paused, setPaused] = useState(false);

  const go = (i) => {
    if (i === current) return;
    setPrev(current);
    setCurrent(i);
  };

  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => go((current + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [current, paused]);

  // pause the slideshow while the tab is hidden
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero__stage">
        <div className="hero__photos">
          {SLIDES.map((s, i) => (
            <div
              key={s.src}
              className={`hero__slide${i === current ? ' is-current' : ''}${i === prev ? ' is-prev' : ''}`}
              aria-hidden={i !== current}
            >
              {/* key changes restart the slow-zoom animation on each visit */}
              <div
                key={i === current ? `on-${current}-${prev}` : 'off'}
                className={`hero__slide-photo ${i === current ? 'is-zooming' : 'is-settled'}`}
              >
                <picture>
                  <img
                    alt={s.alt}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    src={s.src}
                    width="1968"
                    height="1021"
                  />
                </picture>
              </div>
            </div>
          ))}
        </div>
        <div className="hero__shade" aria-hidden="true" />
        <div className="hero__grain" aria-hidden="true" />
      </div>
      <div className="hero__content wrap">
        <p className="eyebrow eyebrow--gold" data-reveal="">
          Since 2000 · Bangalore – Hosur
        </p>
        <h1 className="hero__title" aria-label="We move the earth cities are built on.">
          <span className="hero__line" aria-hidden="true">
            <span>We move</span>
          </span>
          <span className="hero__line" aria-hidden="true">
            <span className="hero__gold">the earth</span>
          </span>
          <span className="hero__line" aria-hidden="true">
            <span>cities are</span>
          </span>
          <span className="hero__line" aria-hidden="true">
            <span>built on.</span>
          </span>
        </h1>
        <p className="hero__lead" data-reveal="">
          Basement excavation, shoring, rock breaking, demolition and land development. Done with our own 22
          machines and a 60-strong team, with a Safety In-charge on every job.
        </p>
        <div className="hero__actions" data-reveal="">
          <a href="#contact" className="btn btn--gold">
            {'Get a quote '}
            <span aria-hidden="true">→</span>
          </a>
          <a href="https://wa.me/919901039765" className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
            WhatsApp 99010 39765
          </a>
        </div>
      </div>
      <div className="hero__footer">
        <div className="hero__slides-nav" role="group" aria-label="Site photos">
          {SLIDES.map((s, i) => (
            <button
              key={s.label}
              type="button"
              className={`slide-tab${i === current ? ' is-current' : ''}`}
              aria-pressed={i === current}
              onClick={() => go(i)}
            >
              <span className="slide-tab__number">{String(i + 1).padStart(2, '0')}</span>
              <span className="slide-tab__label">{s.label}</span>
              <span className="slide-tab__bar" aria-hidden="true">
                {i === current && (
                  <span
                    key={`bar-${current}`}
                    style={{ animationDuration: `${SLIDE_MS / 1000}s`, animationPlayState: paused ? 'paused' : 'running' }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
        <a href="#reel" className="scroll-cue">
          <span className="scroll-cue__line" aria-hidden="true" />
          Scroll
        </a>
      </div>
    </section>
  );
}
