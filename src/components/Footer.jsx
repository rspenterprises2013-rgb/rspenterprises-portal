export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <img alt="RSP Enterprises logo" width="64" height="64" loading="lazy" src="/img/brand/logo.jpg" />
            <p>
              Excavation · Demolition · Development. Bangalore – Hosur, since 2000.
            </p>
          </div>
          <nav aria-label="Footer" className="site-footer__menu">
            <a href="#about">
              About
            </a>
            <a href="#services">
              Services
            </a>
            <a href="#how-we-work">
              How we work
            </a>
            <a href="#fleet">
              Fleet
            </a>
            <a href="#projects">
              Projects
            </a>
            <a href="#team">
              Team & safety
            </a>
            <a href="#contact">
              Contact
            </a>
          </nav>
          <div className="site-footer__contact">
            <a href="tel:+919901039765">
              +91 99010 39765
            </a>
            <a href="mailto:pm@rspenterprises.net">
              pm@rspenterprises.net
            </a>
          </div>
        </div>
        <svg className="site-footer__wordmark" viewBox="0 0 1000 132" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="logo-gold" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0.12" stopColor="#F2C46A" />
              <stop offset="0.5" stopColor="#DDA03A" />
              <stop offset="1" stopColor="#A8680A" />
            </linearGradient>
          </defs>
          <text x="0" y="118" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#logo-gold)">
            RSP ENTERPRISES
          </text>
        </svg>
        <div className="site-footer__bottom">
          <span>
            © 2026 RSP Enterprises. All rights reserved.
          </span>
          <a href="#top">
            Back to top ↑
          </a>
        </div>
      </div>
      <a className="whatsapp-float" href="https://wa.me/919901039765" target="_blank" rel="noopener noreferrer" aria-label="Chat with RSP on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.3Z" />
        </svg>
      </a>
    </footer>
  );
}
