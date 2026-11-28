import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { Reveal, RiseText, TiltCard } from '../components/Motion';
import { CITIES, PROJECTS, cityOf } from '../data/projects';
import { img } from '../lib/assets';

const ONGOING = PROJECTS.filter((project) => project.status === 'Ongoing');
const COMPLETED = PROJECTS.filter((project) => project.status === 'Completed');
const CITY_FILTERS = [{ id: 'all', name: 'All' }, ...CITIES].map((city) => ({
  ...city,
  count: city.id === 'all' ? COMPLETED.length : COMPLETED.filter((p) => cityOf(p) === city.id).length,
}));

export default function ProjectsSection() {
  const [city, setCity] = useState('all');
  const [preview, setPreview] = useState(null);
  const reduced = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const previewX = useSpring(pointerX, { stiffness: 220, damping: 26 });
  const previewY = useSpring(pointerY, { stiffness: 220, damping: 26 });
  const shown = COMPLETED.filter((project) => city === 'all' || cityOf(project) === city);

  function followPointer(event) {
    pointerX.set(event.clientX);
    pointerY.set(event.clientY);
  }

  return (
    <section className="section section--light" id="projects">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div>
            <Reveal as="p" className="eyebrow">
              Key projects
            </Reveal>
            <RiseText text="On the ground right now." className="display display--lg" />
          </div>
          <Reveal as="p" className="section-head__side">
            {ONGOING.length} projects running, {COMPLETED.length} completed, across Bangalore, Hosur, Chennai and
            Tuticorin.
          </Reveal>
        </div>

        <ul className="ongoing">
          {ONGOING.map((project, index) => (
            <Reveal as="li" key={project.name} delay={(index % 2) * 0.1}>
              <TiltCard className="project-card" strength={4}>
                <div className="project-card__photo">
                  <img src={img(project.img)} alt={project.alt} loading="lazy" />
                </div>
                <div className="project-card__text">
                  <span className="pill pill--live">
                    <i className="dot" aria-hidden="true" /> Ongoing
                  </span>
                  <h3>{project.name}</h3>
                  <p>
                    {project.type.toLowerCase()} · {project.place}
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </ul>

        <div className="completed">
          <div className="completed__head">
            <h3 className="display display--md">Completed</h3>
            <div className="filters" role="group" aria-label="Filter completed projects by city">
              {CITY_FILTERS.map((filter) => (
                <button
                  type="button"
                  key={filter.id}
                  className={`filter ${city === filter.id ? 'is-on' : ''}`}
                  aria-pressed={city === filter.id}
                  onClick={() => setCity(filter.id)}
                >
                  {filter.name} <span>{filter.count}</span>
                </button>
              ))}
            </div>
          </div>
          <ul className="completed__list" onPointerMove={followPointer} onPointerLeave={() => setPreview(null)}>
            <AnimatePresence initial={false}>
              {shown.map((project) => (
                <motion.li
                  layout={!reduced}
                  key={project.name}
                  className="completed-row"
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  onPointerEnter={() => setPreview(project.img ? project : null)}
                >
                  <span className="completed-row__name">{project.name}</span>
                  <span className="completed-row__type">{project.type.toLowerCase()}</span>
                  <span className="completed-row__place">{project.place}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>

      <AnimatePresence>
        {preview && !reduced && (
          <motion.div
            className="cursor-preview"
            style={{ x: previewX, y: previewY }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25 }}
            aria-hidden="true"
          >
            <img key={preview.img} src={img(preview.img)} alt="" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
