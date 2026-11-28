import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { MENU_SECTIONS } from '../data/company';
import { PHONE } from '../data/contact';
import { img } from '../lib/assets';

// Fixed header: turns solid after the first scroll, highlights the section on screen
// and shows a thin gold line for how far down the page you are.
export default function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [currentSection, setCurrentSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const sections = MENU_SECTIONS.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrentSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${solid || menuOpen ? 'site-header--solid' : ''}`}>
      <div className="site-header__inner">
        <a href="#top" className="brand" onClick={closeMenu} aria-label="RSP Enterprises – back to top">
          <img src={img('brand/logo.jpg')} alt="" width="44" height="44" />
          <span className="brand__name">
            RSP <span>Enterprises</span>
          </span>
        </a>
        <nav aria-label="Main" className={`main-menu ${menuOpen ? 'main-menu--open' : ''}`} id="main-menu">
          {MENU_SECTIONS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={closeMenu}
              className={currentSection === id ? 'is-current' : undefined}
              aria-current={currentSection === id ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
          <a href={PHONE.primary.tel} className="main-menu__phone">
            Call {PHONE.primary.display}
          </a>
        </nav>
        <a href="#contact" className="btn btn--gold btn--small site-header__quote" onClick={closeMenu}>
          Get a quote
        </a>
        <button
          type="button"
          className={`menu-toggle ${menuOpen ? 'menu-toggle--open' : ''}`}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>
      <motion.div className="scroll-line" style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  );
}
