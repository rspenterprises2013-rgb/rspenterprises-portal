// Small motion helpers used across the page. All of them switch off when the visitor's
// device asks for reduced motion.
import { Fragment, useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';

const EASE_OUT = [0.16, 1, 0.3, 1];

// Fades and lifts its content into place the first time it scrolls into view.
export function Reveal({ children, delay = 0, y = 36, as = 'div', className, ...rest }) {
  const reduced = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Heading whose words rise one after another from behind a mask.
export function RiseText({ text, as = 'h2', className, delay = 0 }) {
  const reduced = useReducedMotion();
  const Tag = motion[as];
  const words = text.split(' ');
  return (
    <Tag
      className={`rise-text ${className ?? ''}`}
      initial={reduced ? false : 'hidden'}
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      aria-label={text}
    >
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="rise-text__mask" aria-hidden="true">
            <motion.span
              className="rise-text__word"
              variants={{ hidden: { y: '110%' }, shown: { y: '0%' } }}
              transition={{ duration: 0.85, ease: EASE_OUT, delay: delay + index * 0.06 }}
            >
              {word}
            </motion.span>
          </span>{' '}
        </Fragment>
      ))}
    </Tag>
  );
}

// Counts up from 0 to `value` when it first comes into view.
export function CountUp({ value, suffix = '', duration = 1.8 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(reduced ? value : 0);
  useEffect(() => {
    if (!inView || reduced) return undefined;
    const controls = animate(0, value, {
      duration,
      ease: EASE_OUT,
      onUpdate: (latest) => setShown(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduced, value, duration]);
  return (
    <span ref={ref} aria-label={`${value}${suffix}`}>
      <span aria-hidden="true">
        {shown}
        {suffix}
      </span>
    </span>
  );
}

// Card that tilts in 3D towards the pointer.
export function TiltCard({ children, className, strength = 8, ...rest }) {
  const reduced = useReducedMotion();
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const springX = useSpring(pointerX, { stiffness: 160, damping: 18 });
  const springY = useSpring(pointerY, { stiffness: 160, damping: 18 });
  const rotateY = useTransform(springX, [0, 1], [-strength, strength]);
  const rotateX = useTransform(springY, [0, 1], [strength, -strength]);
  const glareX = useTransform(springX, (v) => `${v * 100}%`);
  const glareY = useTransform(springY, (v) => `${v * 100}%`);

  function handleMove(event) {
    if (reduced || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  }
  function handleLeave() {
    pointerX.set(0.5);
    pointerY.set(0.5);
  }

  return (
    <motion.div
      className={`tilt-card ${className ?? ''}`}
      style={reduced ? undefined : { rotateX, rotateY, '--glare-x': glareX, '--glare-y': glareY }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

// Responsive photo from public/img/photos (960 / 1600 / 2400 wide, WebP with JPEG fallback).
// Photos smaller than 2400 px wide list their real sizes here.
// `sizes` should be generous where a frame crops the photo (object-fit: cover), so the browser
// loads a file with enough height and the picture stays sharp.
const PHOTO_WIDTHS = {
  'excavation-loading': [960, 1600, 2125],
  'basement-survey': [960, 1600, 2125],
  'toolbox-talk': [960, 1600, 1985],
};

export function Photo({ name, alt, sizes = '100vw', className, loading = 'lazy' }) {
  const widths = PHOTO_WIDTHS[name] ?? [960, 1600, 2400];
  const base = `${import.meta.env.BASE_URL}img/photos/${name}`;
  const set = (ext) => widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(', ');
  return (
    <picture>
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        className={className}
        src={`${base}-960.jpg`}
        srcSet={set('jpg')}
        sizes={sizes}
        alt={alt}
        loading={loading}
        decoding="async"
      />
    </picture>
  );
}
