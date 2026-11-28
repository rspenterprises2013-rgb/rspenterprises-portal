import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Photo, Reveal, RiseText } from '../components/Motion';
import { useMediaQuery } from '../lib/useMediaQuery';
import { WORK_STEPS } from '../data/company';
import { img } from '../lib/assets';

// "How we work": on wide screens the section pins in place and the four steps slide
// sideways as you scroll down. On phones the steps simply stack.
export default function ProcessSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const reduced = useReducedMotion();
  const wide = useMediaQuery('(min-width: 960px)');
  const sideways = wide && !reduced;
  const [travel, setTravel] = useState(0);

  useLayoutEffect(() => {
    if (!sideways || !trackRef.current) return undefined;
    const measure = () => setTravel(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    measure();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    observer?.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [sideways]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);
  const barScale = useTransform(scrollYProgress, [0, 1], [0.04, 1]);

  return (
    <section
      className={`process ${sideways ? 'process--sideways' : ''}`}
      id="how-we-work"
      ref={sectionRef}
      style={sideways ? { height: `calc(100vh + ${travel}px)` } : undefined}
    >
      <div className="process__sticky">
        <motion.div className="process__track" ref={trackRef} style={sideways ? { x } : undefined}>
          <div className="process__intro">
            <Reveal as="p" className="eyebrow">
              How we work
            </Reveal>
            <RiseText text="From the first survey to a clean, level pit." className="display display--lg" />
            <Reveal as="p" className="process__note">
              Photos from our own sites, our own machines and our own crew.
            </Reveal>
          </div>
          {WORK_STEPS.map((step, index) => (
            <article className="step" key={step.title}>
              <div className="step__photo">
                {step.photo ? (
                  <Photo name={step.photo} alt={step.alt} sizes="(min-width: 960px) 80vw, 150vw" />
                ) : (
                  <img src={img(step.image)} alt={step.alt} loading="lazy" />
                )}
              </div>
              <div className="step__text">
                <span className="step__number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
        </motion.div>
        {sideways && (
          <div className="process__progress" aria-hidden="true">
            <motion.span style={{ scaleX: barScale }} />
          </div>
        )}
      </div>
    </section>
  );
}
