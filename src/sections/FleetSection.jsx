import { CountUp, Reveal, RiseText, TiltCard } from '../components/Motion';
import { AVAILABLE_THIS_WEEK, FLEET, UPDATED_ON } from '../data/fleet';
import { whatsappLink } from '../data/contact';
import { img } from '../lib/assets';

const FLEET_TOTAL = FLEET.reduce((sum, machine) => sum + machine.total, 0);

export default function FleetSection() {
  return (
    <section className="section section--dark fleet" id="fleet">
      <div className="wrap">
        <div className="fleet__head">
          <div>
            <Reveal as="p" className="eyebrow eyebrow--gold">
              Portfolio of assets
            </Reveal>
            <RiseText text="Our own fleet, ready to move to your site." className="display display--lg" />
          </div>
          <Reveal className="fleet__total">
            <span className="fleet__total-number">
              <CountUp value={FLEET_TOTAL} />
            </span>
            <span>machines &amp; vehicles, all company-owned. No waiting on hire.</span>
          </Reveal>
        </div>

        <ul className="fleet__grid">
          {FLEET.map((machine, index) => {
            const free = AVAILABLE_THIS_WEEK[machine.key];
            const askText = `Hi RSP, I'd like to book ${machine.one}. Is one free this week?`;
            return (
              <Reveal as="li" key={machine.key} delay={index * 0.07}>
                <TiltCard className="fleet-card">
                  <div className="fleet-card__photo">
                    <img src={img(machine.img)} alt={machine.alt} loading="lazy" />
                  </div>
                  <div className="fleet-card__count">
                    <CountUp value={machine.total} />
                  </div>
                  <h3 className="fleet-card__name">{machine.name}</h3>
                  <p className="fleet-card__availability">
                    {free === null || free === undefined ? (
                      <a href={whatsappLink(askText)} target="_blank" rel="noopener noreferrer">
                        Ask for this week →
                      </a>
                    ) : (
                      <span>
                        <i className="dot" aria-hidden="true" /> {free} of {machine.total} free this week
                      </span>
                    )}
                  </p>
                </TiltCard>
              </Reveal>
            );
          })}
        </ul>
        {UPDATED_ON && <p className="fleet__updated">Availability updated {UPDATED_ON}</p>}
      </div>
    </section>
  );
}
