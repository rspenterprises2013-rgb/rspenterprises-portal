import { motion, useReducedMotion } from 'motion/react';
import { CountUp, Photo, Reveal, RiseText } from '../components/Motion';
import { SAFETY_MEASURES, TEAM_BREAKDOWN, TEAM_STRUCTURE, TEAM_TOTAL } from '../data/company';

export default function TeamSection() {
  const reduced = useReducedMotion();
  return (
    <section className="section section--dark" id="team">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="p" className="eyebrow eyebrow--gold">
            Management, team &amp; structure
          </Reveal>
          <RiseText text="A 60-strong team. Management on every site." className="display display--lg" />
          <Reveal as="p" className="section-head__lead">
            Our management brings 25 years of hands-on excavation experience and stays involved in every project, from
            planning to handover. On site, trained operators and drivers run our own machines, guided by site engineers,
            foremen and supervisors.
          </Reveal>
        </div>

        <div className="team">
          <Reveal className="team__count">
            <span className="team__total">
              <CountUp value={TEAM_TOTAL} />
            </span>
            <ul className="team__bars">
              {TEAM_BREAKDOWN.map((group, index) => (
                <li key={group.label}>
                  <div className="team__bar-label">
                    <span>{group.label}</span>
                    <strong>{group.count}</strong>
                  </div>
                  <div className="team__bar">
                    <motion.span
                      initial={reduced ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: group.count / TEAM_BREAKDOWN[0].count }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 + index * 0.1 }}
                      style={reduced ? { scaleX: group.count / TEAM_BREAKDOWN[0].count } : undefined}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="structure" aria-label="Company structure">
            {TEAM_STRUCTURE.map((tier, tierIndex) => (
              <Reveal className="structure__tier" key={tier.join()} delay={tierIndex * 0.1}>
                {tier.map((role) => (
                  <span className={`structure__role ${tierIndex === 0 ? 'structure__role--top' : ''}`} key={role}>
                    {role}
                  </span>
                ))}
              </Reveal>
            ))}
          </div>
        </div>

        <div className="safety">
          <Reveal className="safety__photo">
            <Photo
              name="toolbox-talk"
              alt="RSP Safety In-charge briefing the crew in helmets and hi-vis vests"
              sizes="(min-width: 960px) 90vw, 150vw"
            />
          </Reveal>
          <div className="safety__text">
            <Reveal as="p" className="eyebrow eyebrow--gold">
              Safety measures
            </Reveal>
            <RiseText text="Safety is the foundation we build on." className="display display--md" />
            <ul className="safety__list">
              {SAFETY_MEASURES.map((measure, index) => (
                <Reveal as="li" key={measure.title} delay={index * 0.06}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z" />
                    <path d="m8.5 12 2.5 2.5 4.5-5" />
                  </svg>
                  <div>
                    <strong>{measure.title}</strong>
                    <span>{measure.text}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
