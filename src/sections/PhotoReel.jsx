import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Photo } from '../components/Motion';

// A real site photo that opens up from a small window to full screen as you scroll.
export default function PhotoReel() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const inset = useTransform(scrollYProgress, [0.15, 0.75], [14, 0]);
  const radius = useTransform(scrollYProgress, [0.15, 0.75], [28, 0]);
  const clipPath = useTransform([inset, radius], ([i, r]) => `inset(${i}% ${i}% ${i}% ${i}% round ${r}px)`);
  const scale = useTransform(scrollYProgress, [0.15, 1], [1.12, 1]);
  const captionOpacity = useTransform(scrollYProgress, [0.6, 0.85], [0, 1]);
  const captionY = useTransform(scrollYProgress, [0.6, 0.85], [40, 0]);

  return (
    <section className="reel" id="reel" ref={ref} aria-label="On site">
      <div className="reel__sticky">
        <motion.div className="reel__frame" style={reduced ? undefined : { clipPath }}>
          <motion.div className="reel__photo" style={reduced ? undefined : { scale }}>
            <Photo
              name="excavation-loading"
              alt="Two excavators loading a tipper on a large excavation site"
              loading="eager"
              sizes="200vw"
            />
          </motion.div>
          <div className="reel__shade" aria-hidden="true" />
          <motion.div
            className="reel__caption wrap"
            style={reduced ? undefined : { opacity: captionOpacity, y: captionY }}
          >
            <p className="eyebrow eyebrow--gold">Recent project · Bangalore</p>
            <p className="reel__headline">
              Real sites. Our own machines.
              <br />
              Our own people.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
