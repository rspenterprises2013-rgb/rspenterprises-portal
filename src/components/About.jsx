export default function About() {
  return (
    <section className="section section--light" id="about">
      <div className="wrap">
        <div className="about">
          <div className="about__intro">
            <p className="eyebrow" data-reveal="">
              Our story
            </p>
            <h2 className="rise-text display display--xl" aria-label="25 years of digging deep for India's builders.">
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  25
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  years
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  of
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  digging
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  deep
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  for
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  India's
                </span>
              </span>
              {" "}
              <span className="rise-text__mask" aria-hidden="true">
                <span className="rise-text__word">
                  builders.
                </span>
              </span>
              {" "}
            </h2>
          </div>
          <div className="about__text">
            <p className="lead" data-reveal="">
              RSP Enterprises is a full-service engineering and construction firm, specialising in excavation.
            </p>
            <p data-reveal="">
              Across Bangalore and Hosur we deliver basement and bulk excavation, shoring, hydraulic rock breaking, controlled blasting, demolition, debris clearing and building & land development for corporate campuses, residential towers and private clients.
            </p>
            <p data-reveal="">
              With a skilled team and our own fleet of 22 machines and vehicles, we plan each site properly and manage complex projects from the first dig to the finished building. Our water tankers and on-call ambulances keep every site supplied and supported, so you work with one dependable partner from start to finish.
            </p>
            <div className="about__pledges" data-reveal="">
              <p>
                <strong>
                  Safety
                </strong>
                {" is not just a priority. It's the foundation we build on."}
              </p>
              <p>
                <strong>
                  Quality
                </strong>
                {" is never compromised. Every project meets the standard our clients trust."}
              </p>
            </div>
          </div>
        </div>
        <ul className="numbers" aria-label="RSP in numbers">
          <li className="numbers__item" data-reveal="">
            <span className="numbers__value">
              <span aria-label="25">
                <span aria-hidden="true">
                  25
                </span>
              </span>
            </span>
            <span className="numbers__label">
              Years in excavation
            </span>
          </li>
          <li className="numbers__item" data-reveal="">
            <span className="numbers__value">
              <span aria-label="22">
                <span aria-hidden="true">
                  22
                </span>
              </span>
            </span>
            <span className="numbers__label">
              Own machines & vehicles
            </span>
          </li>
          <li className="numbers__item" data-reveal="">
            <span className="numbers__value">
              <span aria-label="60">
                <span aria-hidden="true">
                  60
                </span>
              </span>
            </span>
            <span className="numbers__label">
              People on our team
            </span>
          </li>
          <li className="numbers__item" data-reveal="">
            <span className="numbers__value">
              <span aria-label="25+">
                <span aria-hidden="true">
                  25+
                </span>
              </span>
            </span>
            <span className="numbers__label">
              Clients served
            </span>
          </li>
          <li className="numbers__item" data-reveal="">
            <span className="numbers__value">
              <span aria-label="15">
                <span aria-hidden="true">
                  15
                </span>
              </span>
            </span>
            <span className="numbers__label">
              Key projects
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
