import { useEffect, useRef, useState } from 'react';

// Full-bleed photo that opens up from an inset frame as you scroll, then shows its caption.
export default function Reel() {
  const ref = useRef(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const v = total > 0 ? (window.innerHeight - r.top) / (total + window.innerHeight) : 1;
      setP(Math.max(0, Math.min(1, v)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const open = Math.min(1, p / 0.5); // frame fully open half-way through
  const inset = (1 - open) * 12;

  return (
    <section className="reel" id="reel" aria-label="On site" ref={ref}>
      <div className="reel__sticky">
        <div className="reel__frame" style={{ clipPath: `inset(${inset}% ${inset}% round ${inset ? 16 : 0}px)` }}>
          <div className="reel__photo">
            <picture>
              <img
                alt="Two RSP excavators loading tippers on a large excavation site"
                loading="lazy"
                decoding="async"
                src="/img/photos/excavation-loading.webp"
                width="1920"
                height="947"
                style={{ transform: `scale(${1.12 - open * 0.12})` }}
              />
            </picture>
          </div>
          <div className="reel__shade" aria-hidden="true" />
          <div className="reel__caption wrap" style={{ opacity: open >= 1 ? 1 : 0, transition: 'opacity .8s' }}>
            <p className="eyebrow eyebrow--gold">Recent project · Bangalore</p>
            <p className="reel__headline">
              Real sites. Our own machines.
              <br />
              Our own people.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
