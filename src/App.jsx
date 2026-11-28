import { useEffect } from 'react';
import SiteHeader from './components/SiteHeader';
import Hero from './sections/Hero';
import PhotoReel from './sections/PhotoReel';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProcessSection from './sections/ProcessSection';
import FleetSection from './sections/FleetSection';
import StrengthsSection from './sections/StrengthsSection';
import ProjectsSection from './sections/ProjectsSection';
import ClientsSection from './sections/ClientsSection';
import TeamSection from './sections/TeamSection';
import ContactSection from './sections/ContactSection';
import SiteFooter from './sections/SiteFooter';

// Smooth, weighted scrolling (Lenis). Skipped when the visitor asks for reduced motion.
function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof requestAnimationFrame === 'undefined' || navigator.userAgent.includes('jsdom')) {
      return undefined;
    }
    let lenis;
    let frame = 0;
    let stopped = false;
    import('lenis').then(({ default: Lenis }) => {
      if (stopped) return;
      lenis = new Lenis({ anchors: { offset: -72 }, lerp: 0.11 });
      const raf = (time) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    });
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);
}

export default function App() {
  useSmoothScroll();
  return (
    <>
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <PhotoReel />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <FleetSection />
        <StrengthsSection />
        <ProjectsSection />
        <ClientsSection />
        <TeamSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
