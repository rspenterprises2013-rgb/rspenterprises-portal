import EnquiryForm from '../components/EnquiryForm';
import { Reveal, RiseText } from '../components/Motion';
import { EMAIL, PHONE, whatsappLink } from '../data/contact';

export const ADDRESS =
  'No. 17, Diya Bhavan, 4th Main, Annapoorneshwari Layout, Near Mother Theresa School, Varanasi, Bangalore – 560036, Karnataka';
export const GSTIN = '29BWOPS8261A2Z1';

export default function ContactSection() {
  return (
    <section className="section section--light contact" id="contact">
      <div className="wrap contact__grid">
        <div className="contact__details">
          <Reveal as="p" className="eyebrow">
            Contact us
          </Reveal>
          <RiseText text="Tell us about your site." className="display display--lg" />
          <Reveal as="p" className="lead">
            Send the location and a rough size. We'll call you back the same day with a plan and a quote.
          </Reveal>

          <Reveal className="contact__person">
            <span className="contact__label">Talk to</span>
            <strong>R. Saravanaperumal</strong>
            <a href={PHONE.primary.tel}>{PHONE.primary.display}</a>
            <a href={PHONE.secondary.tel}>{PHONE.secondary.display}</a>
          </Reveal>
          <Reveal className="contact__rows" delay={0.05}>
            <div>
              <span className="contact__label">Email</span>
              <a href={`mailto:${EMAIL.enquiries}`}>{EMAIL.enquiries}</a>
              <a href={`mailto:${EMAIL.gmail}`}>{EMAIL.gmail}</a>
            </div>
            <div>
              <span className="contact__label">Office</span>
              <address>{ADDRESS}</address>
              <span className="contact__small">GSTIN {GSTIN}</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <a className="btn btn--whatsapp" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </Reveal>
        </div>
        <Reveal className="contact__form" delay={0.1}>
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
