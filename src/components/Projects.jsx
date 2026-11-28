import { useState } from 'react';

const COMPLETED = [
  { name: "Embassy East Avenue", type: "excavation", place: "Bangalore" },
  { name: "Embassy Varde I", type: "bulk excavation", place: "Bangalore" },
  { name: "Embassy Paradiso", type: "plotted development", place: "Bangalore" },
  { name: "HSK Logistics (Maple Tree)", type: "site works", place: "Bangalore" },
  { name: "Adarsh RMZ Drain Works", type: "civil · drains", place: "Bangalore" },
  { name: "RMZ Underpass", type: "civil · underpass", place: "Bangalore" },
  { name: "UrbanUp – G+3", type: "building", place: "Bangalore" },
  { name: "Private PG Building G+5", type: "building", place: "Bangalore" },
  { name: "Glowwell – Compound Wall", type: "civil · walls", place: "Chennai" },
  { name: "Tuticorin Airport", type: "pavement works", place: "Tuticorin, Tamil Nadu" },
  { name: "Private Buildings", type: "residential", place: "Bangalore & Tamil Nadu" },
];

const CITIES = ["Bangalore", "Hosur", "Chennai", "Tuticorin"];

export default function Projects() {
  const [city, setCity] = useState('All');
  const shown = city === 'All' ? COMPLETED : COMPLETED.filter((p) => p.place.includes(city));

  return (
    <section className="section section--light" id="projects">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow" data-reveal="">
              Key projects
            </p>
            <h2 className="rise-text display display--lg" aria-label="On the ground right now.">
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  On
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  the
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  ground
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  right
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  now.
                </span>
              </span>
              {" "}
            </h2>
          </div>
          <p className="section-head__side" data-reveal="">
            4 projects running, 11 completed, across Bangalore, Hosur, Chennai and Tuticorin.
          </p>
        </div>
        <ul className="ongoing">
          <li data-reveal="">
            <div className="tilt-card project-card">
              <div className="project-card__photo">
                <img alt="Survey team setting out levels at Embassy Greenshore" loading="lazy" src="/img/projects/embassy-greenshore.jpg" />
              </div>
              <div className="project-card__text">
                <span className="pill pill--live">
                  <i className="dot" aria-hidden="true" />
                  {" Ongoing"}
                </span>
                <h3>
                  Embassy Greenshore
                </h3>
                <p>
                  site works · Bangalore
                </p>
              </div>
            </div>
          </li>
          <li data-reveal="">
            <div className="tilt-card project-card">
              <div className="project-card__photo">
                <img alt="Excavator and tippers working a deep cut at Embassy Varde II" loading="lazy" src="/img/projects/embassy-varde-2.jpg" />
              </div>
              <div className="project-card__text">
                <span className="pill pill--live">
                  <i className="dot" aria-hidden="true" />
                  {" Ongoing"}
                </span>
                <h3>
                  Embassy Varde II
                </h3>
                <p>
                  excavation · Bangalore
                </p>
              </div>
            </div>
          </li>
          <li data-reveal="">
            <div className="tilt-card project-card">
              <div className="project-card__photo">
                <img alt="Excavator loading broken rock into a tipper at Hical Technologies" loading="lazy" src="/img/projects/hical-technologies.jpg" />
              </div>
              <div className="project-card__text">
                <span className="pill pill--live">
                  <i className="dot" aria-hidden="true" />
                  {" Ongoing"}
                </span>
                <h3>
                  Hical Technologies
                </h3>
                <p>
                  excavation · Hosur, Tamil Nadu
                </p>
              </div>
            </div>
          </li>
          <li data-reveal="">
            <div className="tilt-card project-card">
              <div className="project-card__photo">
                <img alt="Excavators and tippers on rocky ground at Ascent Circuits" loading="lazy" src="/img/projects/ascent-circuits.jpg" />
              </div>
              <div className="project-card__text">
                <span className="pill pill--live">
                  <i className="dot" aria-hidden="true" />
                  {" Ongoing"}
                </span>
                <h3>
                  Ascent Circuits
                </h3>
                <p>
                  rock excavation · Sultanpet, Hosur, Tamil Nadu
                </p>
              </div>
            </div>
          </li>
        </ul>
        <div className="completed">
          <div className="completed__head">
            <h3 className="display display--md">Completed</h3>
            <div className="filters" role="group" aria-label="Filter completed projects by city">
              {['All', ...CITIES].map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`filter${city === c ? ' is-on' : ''}`}
                  aria-pressed={city === c}
                  onClick={() => setCity(c)}
                >
                  {`${c} `}
                  <span>{c === 'All' ? COMPLETED.length : COMPLETED.filter((p) => p.place.includes(c)).length}</span>
                </button>
              ))}
            </div>
          </div>
          <ul className="completed__list">
            {shown.map((p) => (
              <li className="completed-row" key={p.name}>
                <span className="completed-row__name">{p.name}</span>
                <span className="completed-row__type">{p.type}</span>
                <span className="completed-row__place">{p.place}</span>
              </li>
            ))}
            {shown.length === 0 && (
              <li className="completed-row">
                <span className="completed-row__type">No completed projects listed here yet. Ongoing work is shown above.</span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
