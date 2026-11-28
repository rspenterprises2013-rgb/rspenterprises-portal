import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import MachineIcon from '../components/MachineIcon';
import { Photo, Reveal, RiseText, TiltCard } from '../components/Motion';
import { SERVICES_OFFERED } from '../data/company';
import { img } from '../lib/assets';

function ServiceMedia({ service, sizes }) {
  if (service.photo) return <Photo name={service.photo} alt="" sizes={sizes} />;
  if (service.image) return <img src={img(service.image)} alt="" loading="lazy" />;
  return (
    <div className="service-media__icon">
      <MachineIcon name={service.icon} className="is-drawn" />
    </div>
  );
}

// List of services. On wide screens, the photo for the service under the pointer
// shows in a framed panel on the right.
export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();
  const active = SERVICES_OFFERED[activeIndex];

  return (
    <section className="section section--dark" id="services">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="p" className="eyebrow eyebrow--gold">
            Services
          </Reveal>
          <RiseText text="Everything your site needs, under one contract." className="display display--lg" />
        </div>

        <div className="services">
          <ol className="service-list">
            {SERVICES_OFFERED.map((service, index) => (
              <Reveal
                as="li"
                key={service.name}
                delay={index * 0.04}
                className={`service-row ${index === activeIndex ? 'is-active' : ''}`}
                onPointerEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                tabIndex={0}
              >
                <span className="service-row__number">{String(index + 1).padStart(2, '0')}</span>
                <span className="service-row__body">
                  <h3 className="service-row__name">{service.name}</h3>
                  <p className="service-row__summary">{service.summary}</p>
                </span>
                <MachineIcon name={service.icon} className="service-row__icon" />
                <div className="service-row__photo" aria-hidden="true">
                  <ServiceMedia service={service} sizes="150vw" />
                </div>
              </Reveal>
            ))}
          </ol>

          <div className="service-media" aria-hidden="true">
            <TiltCard className="service-media__frame" strength={6}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={active.name}
                  className="service-media__layer"
                  initial={reduced ? false : { opacity: 0, scale: 1.08, clipPath: 'inset(0 0 100% 0)' }}
                  animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ServiceMedia service={active} sizes="(min-width: 960px) 70vw, 150vw" />
                </motion.div>
              </AnimatePresence>
              <div className="service-media__label">
                <span>{String(activeIndex + 1).padStart(2, '0')}</span>
                {active.name}
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
