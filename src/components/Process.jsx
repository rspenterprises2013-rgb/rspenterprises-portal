import { useEffect, useRef, useState } from 'react';

// On wide screens the steps slide sideways while the section is pinned; on phones they stack.
export default function Process() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [sideways, setSideways] = useState(false);
  const [distance, setDistance] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const measure = () => {
      const on = window.innerWidth > 960 && !reduce.matches;
      setSideways(on);
      if (on && trackRef.current) {
        // apply the sideways layout before measuring so the track is laid out in a row
        sectionRef.current.classList.add('process--sideways');
        setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
      }
    };
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const top = -el.getBoundingClientRect().top;
      const span = sideways ? distance : el.offsetHeight - window.innerHeight;
      setProgress(span > 0 ? Math.max(0, Math.min(1, top / span)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sideways, distance]);

  return (
    <section
      ref={sectionRef}
      className={`process${sideways ? ' process--sideways' : ''}`}
      id="how-we-work"
      style={sideways ? { height: `calc(${distance}px + 100vh)` } : undefined}
    >
      <div className="process__sticky">
        <div
          ref={trackRef}
          className="process__track"
          style={sideways ? { transform: `translateX(${-progress * distance}px)` } : undefined}
        >
          <div className="process__intro">
            <p className="eyebrow" data-reveal="">
              How we work
            </p>
            <h2 className="rise-text display display--lg" aria-label="From the first pooja to a clean, level pit.">
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  From
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  the
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  first
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  pooja
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  to
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  a
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  clean,
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  level
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  pit.
                </span>
              </span>
              {" "}
            </h2>
            <p className="process__note" data-reveal="">
              Photos from our recent project. Every person on site in helmet and hi-vis.
            </p>
          </div>
          <article className="step">
            <div className="step__photo">
              <picture>
                <img alt="Bhoomi pooja on a new site, with a JCB backhoe loader and tipper ready behind" loading="lazy" decoding="async" src="/img/photos/bhoomi-pooja.webp" width="660" height="420" />
              </picture>
            </div>
            <div className="step__text">
              <span className="step__number">
                01
              </span>
              <h3>
                Bhoomi pooja & site handover
              </h3>
              <p>
                We start every site the right way, with the owner, our management and the crew together on the ground.
              </p>
            </div>
          </article>
          <article className="step">
            <div className="step__photo">
              <picture>
                <img alt="RSP Safety In-charge briefing the crew in helmets and hi-vis vests" loading="lazy" decoding="async" src="/img/photos/toolbox-talk.webp" width="660" height="420" />
              </picture>
            </div>
            <div className="step__text">
              <span className="step__number">
                02
              </span>
              <h3>
                Safety briefing, every morning
              </h3>
              <p>
                Our Safety In-charge runs a toolbox talk before work begins. Helmets, hi-vis and a plan for the day.
              </p>
            </div>
          </article>
          <article className="step">
            <div className="step__photo">
              <picture>
                <img alt="Hyundai excavator loading a tipper at the edge of a fresh cut" loading="lazy" decoding="async" src="/img/photos/excavator-cut-edge.webp" width="660" height="420" />
              </picture>
            </div>
            <div className="step__text">
              <span className="step__number">
                03
              </span>
              <h3>
                Survey, levels & excavation
              </h3>
              <p>
                Site engineers mark levels while our excavators cut the basement to depth, bench by bench.
              </p>
            </div>
          </article>
          <article className="step">
            <div className="step__photo">
              <picture>
                <img alt="Three tippers working on the floor of a large excavated pit" loading="lazy" decoding="async" src="/img/photos/tippers-in-pit.webp" width="660" height="420" />
              </picture>
            </div>
            <div className="step__text">
              <span className="step__number">
                04
              </span>
              <h3>
                Haul out & hand over
              </h3>
              <p>
                Our own tippers haul the earth away, and we hand over a clean, level pit ready for the foundation.
              </p>
            </div>
          </article>
        </div>
        <div className="process__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>
    </section>
  );
}
