import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Manifesto from "./components/Manifesto.jsx";
import Projects from "./components/Projects.jsx";
import Services from "./components/Services.jsx";
import Process from "./components/Process.jsx";
import Materials from "./components/Materials.jsx";
import Showroom from "./components/Showroom.jsx";
import Faq from "./components/Faq.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-minka-ink focus:px-4 focus:py-2 focus:text-minka-paper"
      >
        Saltar al contenido
      </a>
      <Nav />
      <main id="contenido">
        <Hero />
        <Manifesto />
        <Projects />
        <Services />
        <Process />
        <Materials />
        <Showroom />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
