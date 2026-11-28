import { Reveal, RiseText, TiltCard } from '../components/Motion';
import { BUSINESS_FOCUS, STRENGTHS } from '../data/company';

export default function StrengthsSection() {
  return (
    <section className="section section--light" id="why-rsp">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">
            Why RSP
          </Reveal>
          <RiseText text="Six reasons developers keep calling us back." className="display display--lg" />
        </div>
        <ul className="strengths">
          {STRENGTHS.map((strength, index) => (
            <Reveal as="li" key={strength.title} delay={(index % 3) * 0.08}>
              <TiltCard className="strength-card" strength={5}>
                <span className="strength-card__index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{strength.title}</h3>
                <p>{strength.text}</p>
              </TiltCard>
            </Reveal>
          ))}
        </ul>

        <div className="focus">
          <div className="focus__title">
            <Reveal as="p" className="eyebrow">
              Key business focus
            </Reveal>
            <RiseText text="Where we're headed." className="display display--lg" />
            <Reveal as="p" className="focus__note">
              Excavation stays at our core. Around it, we keep growing our building and land development work.
            </Reveal>
          </div>
          <ol className="focus__list">
            {BUSINESS_FOCUS.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 0.05}>
                <span className="focus__number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
