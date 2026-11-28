import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Photo } from '../components/Motion';
import { PHONE, whatsappLink } from '../data/contact';
import { HERO_SLIDES } from '../data/company';
import { img } from '../lib/assets';

const SLIDE_SECONDS = 6;
const EASE = [0.76, 0, 0.24, 1];

// Short opening: the logo and name on black, then the curtain lifts to show the site.
function OpeningCurtain({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1500);
    return () => clearTimeout(timer);
  }, [onDone]);
  return (
    <motion.div
      className="curtain"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 1, ease: EASE }}
      aria-hidden="true"
    >
      <motion.img
        src={img('brand/logo.jpg')}
        alt=""
        className="curtain__logo"
        initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />
      <div className="curtain__name">
        {'RSP ENTERPRISES'.split('').map((letter, index) => (
          <motion.span
            key={index}
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.25 + index * 0.03 }}
          >
            {letter === ' ' ? ' ' : letter}
          </motion.span>
        ))}
      </div>
      <motion.div
        className="curtain__bar"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1] }}
      />
    </motion.div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const [curtainUp, setCurtainUp] = useState(Boolean(reduced));
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState(null);
  const finishCurtain = useCallback(() => setCurtainUp(true), []);

  // Photo moves slightly against the pointer, which gives the picture depth.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 20 });
  const photoX = useTransform(smoothX, (v) => v * -22);
  const photoY = useTransform(smoothY, (v) => v * -14);
  const textX = useTransform(smoothX, (v) => v * 8);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  useEffect(() => {
    if (reduced || !curtainUp) return undefined;
    const timer = setTimeout(() => goTo((current + 1) % HERO_SLIDES.length), SLIDE_SECONDS * 1000);
    return () => clearTimeout(timer);
  });

  function goTo(index) {
    if (index === current) return;
    setPrevious(current);
    setCurrent(index);
  }

  function handlePointer(event) {
    if (reduced || event.pointerType === 'touch') return;
    pointerX.set(event.clientX / window.innerWidth - 0.5);
    pointerY.set(event.clientY / window.innerHeight - 0.5);
  }

  const showText = curtainUp || reduced;

  return (
    <section className="hero" id="top" ref={sectionRef} onPointerMove={handlePointer}>
      {/* Rendered at the end of <body> so it covers the header too. */}
      {createPortal(
        <AnimatePresence>{!curtainUp && !reduced && <OpeningCurtain onDone={finishCurtain} />}</AnimatePresence>,
        document.body,
      )}

      <motion.div className="hero__stage" style={reduced ? undefined : { scale: stageScale }}>
        <motion.div className="hero__photos" style={reduced ? undefined : { x: photoX, y: photoY }}>
          {previous !== null && (
            <div className="hero__slide" key={`prev-${previous}`}>
              <div className="hero__slide-photo is-settled">
                <Photo name={HERO_SLIDES[previous].photo} alt="" loading="eager" sizes="200vw" />
              </div>
            </div>
          )}
          <motion.div
            className="hero__slide"
            key={`slide-${current}`}
            initial={previous === null || reduced ? false : { clipPath: 'inset(0 0 0 100%)' }}
            animate={{ clipPath: 'inset(0 0 0 0%)' }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            <motion.div
              className="hero__slide-photo is-zooming"
              initial={previous === null || reduced ? false : { x: '18%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.4, ease: EASE }}
            >
              <Photo name={HERO_SLIDES[current].photo} alt={HERO_SLIDES[current].alt} loading="eager" sizes="200vw" />
            </motion.div>
          </motion.div>
        </motion.div>
        <div className="hero__shade" aria-hidden="true" />
        <div className="hero__grain" aria-hidden="true" />
      </motion.div>

      <motion.div
        className="hero__content wrap"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity, x: textX }}
      >
        <motion.p
          className="eyebrow eyebrow--gold"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={showText ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Since 2000 · Bangalore – Hosur
        </motion.p>
        <h1 className="hero__title" aria-label="We move the earth cities are built on.">
          {['We move', 'the earth', 'cities are', 'built on.'].map((line, index) => (
            <span className="hero__line" key={line} aria-hidden="true">
              <motion.span
                initial={reduced ? false : { y: '110%', rotate: 4 }}
                animate={showText ? { y: '0%', rotate: 0 } : undefined}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 + index * 0.09 }}
                className={index === 1 ? 'hero__gold' : undefined}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="hero__lead"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={showText ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, delay: 0.7 }}
        >
          Basement excavation, shoring, rock breaking, demolition and land development. Done with our own 22 machines
          and a 60-strong team, with a Safety In-charge on every job.
        </motion.p>
        <motion.div
          className="hero__actions"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={showText ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, delay: 0.85 }}
        >
          <a href="#contact" className="btn btn--gold">
            Get a quote <span aria-hidden="true">→</span>
          </a>
          <a href={whatsappLink()} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
            WhatsApp {PHONE.primary.short}
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__footer"
        initial={reduced ? false : { opacity: 0 }}
        animate={showText ? { opacity: 1 } : undefined}
        transition={{ duration: 1, delay: 1 }}
      >
        <div className="hero__slides-nav" role="group" aria-label="Site photos">
          {HERO_SLIDES.map((slide, index) => (
            <button
              type="button"
              key={slide.photo}
              className={`slide-tab ${index === current ? 'is-current' : ''}`}
              onClick={() => goTo(index)}
              aria-pressed={index === current}
            >
              <span className="slide-tab__number">{String(index + 1).padStart(2, '0')}</span>
              <span className="slide-tab__label">{slide.label}</span>
              <span className="slide-tab__bar" aria-hidden="true">
                {index === current && curtainUp && !reduced && (
                  <span key={`bar-${current}`} style={{ animationDuration: `${SLIDE_SECONDS}s` }} />
                )}
              </span>
            </button>
          ))}
        </div>
        <a href="#reel" className="scroll-cue">
          <span className="scroll-cue__line" aria-hidden="true" />
          Scroll
        </a>
      </motion.div>
    </section>
  );
}
