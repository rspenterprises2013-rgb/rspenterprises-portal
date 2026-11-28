import { useState } from 'react';

const WHATSAPP = '919901039765';

// No server is needed: the enquiry opens in WhatsApp, pre-filled, ready to send.
export default function Contact() {
  const [status, setStatus] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get('website')) return; // spam trap
    const lines = [
      'Hello RSP Enterprises, I would like a quote.',
      `Name: ${f.get('name')}`,
      f.get('company') && `Company: ${f.get('company')}`,
      `Phone: ${f.get('phone')}`,
      f.get('email') && `Email: ${f.get('email')}`,
      `Service: ${f.get('service')}`,
      f.get('location') && `Site location: ${f.get('location')}`,
      f.get('details') && `Details: ${f.get('details')}`,
    ].filter(Boolean);
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    setStatus('WhatsApp has opened with your enquiry. Press send there and we will reply shortly.');
    e.currentTarget.reset();
  };

  return (
    <section className="section section--light contact" id="contact">
      <div className="wrap contact__grid">
        <div className="contact__details">
          <p className="eyebrow" data-reveal="">
            Contact us
          </p>
          <h2 className="rise-text display display--lg" aria-label="Tell us about your site.">
            <span className="rise-text__mask" aria-hidden="true">
              <span className="rise-text__word">
                Tell
              </span>
            </span>
            {" "}
            <span className="rise-text__mask" aria-hidden="true">
              <span className="rise-text__word">
                us
              </span>
            </span>
            {" "}
            <span className="rise-text__mask" aria-hidden="true">
              <span className="rise-text__word">
                about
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
                site.
              </span>
            </span>
            {" "}
          </h2>
          <p className="lead" data-reveal="">
            Send the location and a rough size. We'll call you back the same day with a plan and a quote.
          </p>
          <div className="contact__person" data-reveal="">
            <span className="contact__label">
              Talk to
            </span>
            <strong>
              R. Saravanaperumal
            </strong>
            <a href="tel:+919901039765">
              +91 99010 39765
            </a>
            <a href="tel:+919524580969">
              +91 95245 80969
            </a>
          </div>
          <div className="contact__rows" data-reveal="">
            <div>
              <span className="contact__label">
                Email
              </span>
              <a href="mailto:pm@rspenterprises.net">
                pm@rspenterprises.net
              </a>
              <a href="mailto:rspenterprises2013@gmail.com">
                rspenterprises2013@gmail.com
              </a>
            </div>
            <div>
              <span className="contact__label">
                Office
              </span>
              <address>
                No. 17, Diya Bhavan, 4th Main, Annapoorneshwari Layout, Near Mother Theresa School, Varanasi, Bangalore – 560036, Karnataka
              </address>
              <span className="contact__small">
                GSTIN 29BWOPS8261A2Z1
              </span>
            </div>
          </div>
          <div data-reveal="">
            <a className="btn btn--whatsapp" href="https://wa.me/919901039765" target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="contact__form" data-reveal="">
          <form aria-label="Enquiry form" className="enquiry-form" onSubmit={onSubmit}>
            <div role="status" aria-live="polite" className="form-status">
              {status}
            </div>
            <h2 className="form-title">
              Request a quote
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px" }}>
              <div className="form-field">
                <label htmlFor="f-name" className="form-label">
                  Full name
                </label>
                <input id="f-name" required autoComplete="name" className="form-input" type="text" name="name" />
              </div>
              <div className="form-field">
                <label htmlFor="f-company" className="form-label">
                  Company
                </label>
                <input id="f-company" autoComplete="organization" className="form-input" type="text" name="company" />
              </div>
              <div className="form-field">
                <label htmlFor="f-phone" className="form-label">
                  Phone / WhatsApp
                </label>
                <input id="f-phone" required autoComplete="tel" pattern={"[0-9+\\s\\-]{10,16}"} title="A 10-digit mobile number, e.g. 98450 12345" className="form-input" type="tel" name="phone" />
              </div>
              <div className="form-field">
                <label htmlFor="f-email" className="form-label">
                  Email
                </label>
                <input id="f-email" autoComplete="email" className="form-input" type="email" name="email" />
              </div>
              <div className="form-field">
                <label htmlFor="f-service" className="form-label">
                  Service needed
                </label>
                <select id="f-service" name="service" className="form-input">
                  <option>
                    Excavation & rock breaking
                  </option>
                  <option>
                    Shoring works
                  </option>
                  <option>
                    Demolition & debris clearing
                  </option>
                  <option>
                    Building construction
                  </option>
                  <option>
                    Layout development
                  </option>
                  <option>
                    Water supply
                  </option>
                  <option>
                    Ambulance service
                  </option>
                  <option>
                    Equipment hire
                  </option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="f-loc" className="form-label">
                  Site location
                </label>
                <input id="f-loc" className="form-input" type="text" name="location" />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="f-msg" className="form-label">
                Project details
              </label>
              <textarea id="f-msg" name="details" rows={5} className="form-input" />
            </div>
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor="f-website">
                Leave this empty
              </label>
              <input id="f-website" tabIndex={-1} autoComplete="off" type="text" name="website" />
            </div>
            <button type="submit" className="btn btn--primary">
              Send enquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
