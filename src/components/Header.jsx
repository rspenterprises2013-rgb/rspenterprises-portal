import { useEffect, useState } from 'react';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'how-we-work', label: 'How we work' },
  { id: 'fleet', label: 'Fleet' },
  { id: 'projects', label: 'Projects' },
  { id: 'team', label: 'Team & safety' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState(null);

  // solid background + scroll progress line
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setSolid(window.scrollY > 24);
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // highlight the section in view
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // lock page scroll while the mobile menu is open; close on Escape
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${solid || open ? ' site-header--solid' : ''}`}>
      <div className="site-header__inner">
        <a href="#top" className="brand" aria-label="RSP Enterprises – back to top" onClick={close}>
          <img alt="" width="44" height="44" src="/img/brand/logo.jpg" />
          <span className="brand__name">
            {'RSP '}
            <span>Enterprises</span>
          </span>
        </a>
        <nav aria-label="Main" className={`main-menu${open ? ' main-menu--open' : ''}`} id="main-menu">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={current === l.id ? 'is-current' : undefined}
              aria-current={current === l.id ? 'location' : undefined}
              onClick={close}
            >
              {l.label}
            </a>
          ))}
          <a href="tel:+919901039765" className="main-menu__phone">
            Call +91 99010 39765
          </a>
        </nav>
        <a href="#contact" className="btn btn--gold btn--small site-header__quote" onClick={close}>
          Get a quote
        </a>
        <button
          type="button"
          className={`menu-toggle${open ? ' menu-toggle--open' : ''}`}
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>
      <div className="scroll-line" aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}
