import { useState } from 'react';

const NAMES = ["Excavation", "Shoring works", "Rock breaking & blasting", "Land development", "Demolition", "Debris clearing", "Water supply", "Ambulance service"];

const PHOTOS = [
  (
    <picture>
      <img alt="" loading="lazy" decoding="async" src="/img/photos/excavator-cut-edge.webp" />
    </picture>
  ),
  (
    <picture>
      <img alt="" loading="lazy" decoding="async" src="/img/photos/basement-survey.webp" />
    </picture>
  ),
  (
    <div className="service-media__site">
      <img alt="" loading="lazy" src="/img/site/rock-breaker.jpg" />
    </div>
  ),
  (
    <div className="service-media__site">
      <img alt="" loading="lazy" src="/img/site/private-residence.jpg" />
    </div>
  ),
  (
    <div className="service-media__site">
      <img alt="" loading="lazy" src="/img/site/demolition-rubble.jpg" />
    </div>
  ),
  (
    <picture>
      <img alt="" loading="lazy" decoding="async" src="/img/photos/tippers-in-pit.webp" />
    </picture>
  ),
  (
    <div className="service-media__cutout">
      <img alt="" loading="lazy" src="/img/site/water-tanker.jpg" />
    </div>
  ),
  (
    <div className="service-media__cutout">
      <img alt="" loading="lazy" src="/img/site/ambulance.jpg" />
    </div>
  ),
];

export default function Services() {
  const [active, setActive] = useState(0);
  const rowProps = (i) => ({
    className: `service-row${i === active ? ' is-active' : ''}`,
    onMouseEnter: () => setActive(i),
    onFocus: () => setActive(i),
    onClick: () => setActive(i),
  });

  return (
    <section className="section section--dark" id="services">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow eyebrow--gold" data-reveal="">
            Services
          </p>
          <h2 className="rise-text display display--lg" aria-label="Everything your site needs, under one contract.">
            <span className="rise-text__mask" aria-hidden="true">
              <span className="rise-text__word">
                Everything
              </span>
            </span>
            {" "}
            <span className="rise-text__mask" aria-hidden="true">
              <span className="rise-text__word">
                your
              </span>
            </span>
            {" "}
            <span className="rise-text__mask" aria-hidden="true">
              <span className="rise-text__word">
                site
              </span>
            </span>
            {" "}
            <span className="rise-text__mask" aria-hidden="true">
              <span className="rise-text__word">
                needs,
              </span>
            </span>
            {" "}
            <span className="rise-text__mask" aria-hidden="true">
              <span className="rise-text__word">
                under
              </span>
            </span>
            {" "}
            <span className="rise-text__mask" aria-hidden="true">
              <span className="rise-text__word">
                one
              </span>
            </span>
            {" "}
            <span className="rise-text__mask" aria-hidden="true">
              <span className="rise-text__word">
                contract.
              </span>
            </span>
            {" "}
          </h2>
        </div>
        <div className="services">
          <ol className="service-list">
            <li {...rowProps(0)} tabIndex="0" data-reveal="">
              <span className="service-row__number">
                01
              </span>
              <span className="service-row__body">
                <h3 className="service-row__name">
                  Excavation
                </h3>
                <p className="service-row__summary">
                  Basement and bulk earth excavation, trenching and earth haulage.
                </p>
              </span>
              <svg viewBox="0 0 120 72" className="line-art service-row__icon" aria-hidden="true" focusable="false">
                <rect x="8" y="52" width="54" height="14" rx="7" pathLength="1" />
                <circle cx="18" cy="59" r="3" pathLength="1" />
                <circle cx="52" cy="59" r="3" pathLength="1" />
                <path d="M14 52V36h38v16" pathLength="1" />
                <path d="M32 36V20h16v16" pathLength="1" />
                <path d="M50 38 78 12l22 18" pathLength="1" />
                <path d="m100 30 6 16-14-2z" pathLength="1" />
              </svg>
              <div className="service-row__photo" aria-hidden="true">
                {PHOTOS[0]}
              </div>
            </li>
            <li {...rowProps(1)} tabIndex="0" data-reveal="">
              <span className="service-row__number">
                02
              </span>
              <span className="service-row__body">
                <h3 className="service-row__name">
                  Shoring works
                </h3>
                <p className="service-row__summary">
                  Shoring for deep basements and trenches, keeping cuts and neighbouring structures safe.
                </p>
              </span>
              <svg viewBox="0 0 120 72" className="line-art service-row__icon" aria-hidden="true" focusable="false">
                <path d="M6 18h108" pathLength="1" />
                <path d="M38 18v50M82 18v50" pathLength="1" />
                <path d="M38 32h44M38 50h44" pathLength="1" />
                <path d="M10 26l20 20M10 44l20 20M90 26l20 20M90 44l20 20" pathLength="1" />
              </svg>
              <div className="service-row__photo" aria-hidden="true">
                {PHOTOS[1]}
              </div>
            </li>
            <li {...rowProps(2)} tabIndex="0" data-reveal="">
              <span className="service-row__number">
                03
              </span>
              <span className="service-row__body">
                <h3 className="service-row__name">
                  Rock breaking & blasting
                </h3>
                <p className="service-row__summary">
                  Hydraulic breakers and controlled blasting led by our own foreman.
                </p>
              </span>
              <svg viewBox="0 0 120 72" className="line-art service-row__icon" aria-hidden="true" focusable="false">
                <path d="M20 64 14 42l14-18 26-6 24 10 12 22-8 14z" pathLength="1" />
                <path d="m54 18-6 18 10 8-4 20" pathLength="1" />
                <path d="M60 6v14M54 6h12" pathLength="1" />
              </svg>
              <div className="service-row__photo" aria-hidden="true">
                {PHOTOS[2]}
              </div>
            </li>
            <li {...rowProps(3)} tabIndex="0" data-reveal="">
              <span className="service-row__number">
                04
              </span>
              <span className="service-row__body">
                <h3 className="service-row__name">
                  Land development
                </h3>
                <p className="service-row__summary">
                  Building and layout works: private homes, G+5 buildings, compound walls, drains and layouts.
                </p>
              </span>
              <svg viewBox="0 0 120 72" className="line-art service-row__icon" aria-hidden="true" focusable="false">
                <path d="M30 66V14h44v52" pathLength="1" />
                <path d="M30 26h44M30 38h44M30 50h44" pathLength="1" />
                <path d="M44 66V56h16v10" pathLength="1" />
                <path d="M10 66h100" pathLength="1" />
                <path d="M80 66V40h20v26" pathLength="1" />
              </svg>
              <div className="service-row__photo" aria-hidden="true">
                {PHOTOS[3]}
              </div>
            </li>
            <li {...rowProps(4)} tabIndex="0" data-reveal="">
              <span className="service-row__number">
                05
              </span>
              <span className="service-row__body">
                <h3 className="service-row__name">
                  Demolition
                </h3>
                <p className="service-row__summary">
                  Machine demolition of old buildings and structures by our trained operators.
                </p>
              </span>
              <svg viewBox="0 0 120 72" className="line-art service-row__icon" aria-hidden="true" focusable="false">
                <path d="M20 66V20h26v14l8 6-6 8 8 6v12" pathLength="1" />
                <path d="M62 66l6-10 14 2 10 8" pathLength="1" />
                <path d="M8 66h104" pathLength="1" />
                <circle cx="96" cy="24" r="10" pathLength="1" />
                <path d="M96 14V4" pathLength="1" />
              </svg>
              <div className="service-row__photo" aria-hidden="true">
                {PHOTOS[4]}
              </div>
            </li>
            <li {...rowProps(5)} tabIndex="0" data-reveal="">
              <span className="service-row__number">
                06
              </span>
              <span className="service-row__body">
                <h3 className="service-row__name">
                  Debris clearing
                </h3>
                <p className="service-row__summary">
                  Complete debris removal and haulage, leaving the site clean and ready for work.
                </p>
              </span>
              <svg viewBox="0 0 120 72" className="line-art service-row__icon" aria-hidden="true" focusable="false">
                <circle cx="28" cy="58" r="7" pathLength="1" />
                <circle cx="78" cy="58" r="7" pathLength="1" />
                <circle cx="94" cy="58" r="7" pathLength="1" />
                <path d="M12 50h96" pathLength="1" />
                <path d="M86 50V26h14l8 12v12" pathLength="1" />
                <path d="M14 46 20 20h60v26" pathLength="1" />
                <path d="M28 20l4-6h36l4 6" pathLength="1" />
              </svg>
              <div className="service-row__photo" aria-hidden="true">
                {PHOTOS[5]}
              </div>
            </li>
            <li {...rowProps(6)} tabIndex="0" data-reveal="">
              <span className="service-row__number">
                07
              </span>
              <span className="service-row__body">
                <h3 className="service-row__name">
                  Water supply
                </h3>
                <p className="service-row__summary">
                  Tanker water for construction, curing and dust control.
                </p>
              </span>
              <svg viewBox="0 0 120 72" className="line-art service-row__icon" aria-hidden="true" focusable="false">
                <circle cx="30" cy="58" r="7" pathLength="1" />
                <circle cx="78" cy="58" r="7" pathLength="1" />
                <circle cx="94" cy="58" r="7" pathLength="1" />
                <path d="M12 50h96" pathLength="1" />
                <path d="M86 50V28h14l8 10v12" pathLength="1" />
                <rect x="12" y="22" width="68" height="26" rx="13" pathLength="1" />
                <path d="M46 22v-6" pathLength="1" />
              </svg>
              <div className="service-row__photo" aria-hidden="true">
                {PHOTOS[6]}
              </div>
            </li>
            <li {...rowProps(7)} tabIndex="0" data-reveal="">
              <span className="service-row__number">
                08
              </span>
              <span className="service-row__body">
                <h3 className="service-row__name">
                  Ambulance service
                </h3>
                <p className="service-row__summary">
                  Ambulances on call for site emergencies and medical transfers.
                </p>
              </span>
              <svg viewBox="0 0 120 72" className="line-art service-row__icon" aria-hidden="true" focusable="false">
                <path d="M8 54V26c0-4 3-6 6-6h62l20 14h10v20z" pathLength="1" />
                <circle cx="30" cy="56" r="8" pathLength="1" />
                <circle cx="86" cy="56" r="8" pathLength="1" />
                <path d="M46 28v16M38 36h16" pathLength="1" />
                <path d="M78 24 92 34H78z" pathLength="1" />
              </svg>
              <div className="service-row__photo" aria-hidden="true">
                {PHOTOS[7]}
              </div>
            </li>
          </ol>
          <div className="service-media" aria-hidden="true">
            <div className="tilt-card service-media__frame">
              <div key={active} className="service-media__layer service-media__layer--in">
                {PHOTOS[active]}
              </div>
              <div className="service-media__label">
                <span>{String(active + 1).padStart(2, '0')}</span>
                {NAMES[active]}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
