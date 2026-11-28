import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Reel from './components/Reel.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Process from './components/Process.jsx';
import Fleet from './components/Fleet.jsx';
import WhyRsp from './components/WhyRsp.jsx';
import Projects from './components/Projects.jsx';
import Clients from './components/Clients.jsx';
import Team from './components/Team.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import useReveal from './hooks/useReveal.js';

export default function App() {
  useReveal();
  return (
    <>
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Reel />
        <About />
        <Services />
        <Process />
        <Fleet />
        <WhyRsp />
        <Projects />
        <Clients />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
