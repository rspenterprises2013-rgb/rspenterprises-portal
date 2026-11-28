import { CountUp, Reveal, RiseText } from '../components/Motion';
import { KEY_NUMBERS } from '../data/company';

export default function AboutSection() {
  return (
    <section className="section section--light" id="about">
      <div className="wrap">
        <div className="about">
          <div className="about__intro">
            <Reveal as="p" className="eyebrow">
              Our story
            </Reveal>
            <RiseText text="25 years of digging deep for India's builders." className="display display--xl" />
          </div>
          <div className="about__text">
            <Reveal as="p" className="lead">
              RSP Enterprises is a full-service engineering and construction firm, specialising in excavation.
            </Reveal>
            <Reveal as="p" delay={0.1}>
              Across Bangalore and Hosur we deliver basement and bulk excavation, shoring, hydraulic rock breaking,
              controlled blasting, demolition, debris clearing and building &amp; land development for corporate
              campuses, residential towers and private clients.
            </Reveal>
            <Reveal as="p" delay={0.15}>
              With a skilled team and our own fleet of 22 machines and vehicles, we plan each site properly and manage
              complex projects from the first dig to the finished building. Our water tankers and on-call ambulances
              keep every site supplied and supported, so you work with one dependable partner from start to finish.
            </Reveal>
            <Reveal className="about__pledges" delay={0.2}>
              <p>
                <strong>Safety</strong> is not just a priority. It's the foundation we build on.
              </p>
              <p>
                <strong>Quality</strong> is never compromised. Every project meets the standard our clients trust.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="numbers" aria-label="RSP in numbers">
          {KEY_NUMBERS.map((item, index) => (
            <Reveal as="li" className="numbers__item" key={item.label} delay={index * 0.08}>
              <span className="numbers__value">
                <CountUp value={item.value} suffix={item.suffix} />
              </span>
              <span className="numbers__label">{item.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
