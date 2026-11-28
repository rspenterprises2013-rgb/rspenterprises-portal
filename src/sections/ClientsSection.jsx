import { Reveal } from '../components/Motion';
import { CLIENTS } from '../data/clients';
import { img } from '../lib/assets';

// Two rows of client logos sliding in opposite directions. Pauses when you point at it.
export default function ClientsSection() {
  const half = Math.ceil(CLIENTS.length / 2);
  const rows = [CLIENTS.slice(0, half), CLIENTS.slice(half)];
  return (
    <section className="clients" id="clients" aria-labelledby="clients-title">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">
          Our clients
        </Reveal>
        <Reveal as="h2" className="display display--md" id="clients-title">
          Leading developers, contractors, architects and businesses trust RSP with their sites.
        </Reveal>
      </div>
      <ul className="visually-hidden">
        {CLIENTS.map((client) => (
          <li key={client.name}>{client.name}</li>
        ))}
      </ul>
      {rows.map((row, rowIndex) => (
        <div className={`logo-belt ${rowIndex === 1 ? 'logo-belt--reverse' : ''}`} key={rowIndex} aria-hidden="true">
          <div className="logo-belt__track">
            {[...row, ...row, ...row].map((client, index) => (
              <div className="logo-tile" key={`${client.name}-${index}`}>
                <img src={img(client.logo)} alt="" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
