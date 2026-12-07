import Navbar from "./sections/Navbar.jsx";
import Footer from "./sections/Footer.jsx"
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useMediaQuery } from "react-responsive";
import PropTypes from 'prop-types';
import { navLinks } from "./constants/index.js";

const Hero = lazy(() => import("./sections/Hero.jsx"));
const About = lazy(() => import("./sections/About.jsx"));
const Projects = lazy(() => import("./sections/Projects.jsx"));
const Contact = lazy(() => import("./sections/Contact.jsx"));
const Experience = lazy(() => import("./sections/Experience.jsx"));
const PersonalProjects = lazy(() => import("./sections/PersonalProjects.jsx"));

const getSectionFromHash = () => {
  const hash = window.location.hash;
  return navLinks.some(({ href }) => href === hash) ? hash : '#Home';
};

const AppLayout = ({ setCurrentSection, currentSection, children }) => (
  <main className="min-h-dvh">
    <Navbar setCurrentSection={setCurrentSection} />
    <div className={`max-w-7xl mx-auto ${currentSection === '#Contact' ? '' : 'pb-20'}`}>
      {children}
    </div>
    <Footer />
  </main>
);

AppLayout.propTypes = {
  setCurrentSection: PropTypes.func.isRequired,
  currentSection: PropTypes.string.isRequired,
  children: PropTypes.node,
};

const App = () => {
  const [currentSection, setCurrentSection] = useState(getSectionFromHash);
  const previousSection = useRef(currentSection);
  const isSmall = useMediaQuery({ maxWidth: 440 });
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

  const navigateToSection = useCallback((section) => {
    if (!navLinks.some(({ href }) => href === section)) {
      return;
    }

    if (window.location.hash !== section) {
      window.history.pushState(null, '', section);
    }

    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const syncSectionFromHash = () => setCurrentSection(getSectionFromHash());
    window.addEventListener('hashchange', syncSectionFromHash);
    window.addEventListener('popstate', syncSectionFromHash);

    return () => {
      window.removeEventListener('hashchange', syncSectionFromHash);
      window.removeEventListener('popstate', syncSectionFromHash);
    };
  }, []);

  useEffect(() => {
    if (previousSection.current === currentSection) {
      return;
    }

    const sectionId = currentSection.slice(1);
    document.getElementById(sectionId)?.querySelector('h1')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    previousSection.current = currentSection;
  }, [currentSection]);

  return (
    <AppLayout setCurrentSection={navigateToSection} currentSection={currentSection}>
      <Suspense fallback={<div className="c-space mt-24 text-white-600" role="status">Loading section…</div>}>
        {currentSection === '#Home' && <Hero setCurrentSection={navigateToSection} isSmall={isSmall} isMobile={isMobile} isTablet={isTablet} />}
        {currentSection === '#About' && <About setCurrentSection={navigateToSection} />}
        {currentSection === '#Work' && <Projects setCurrentSection={navigateToSection} />}
        {currentSection === '#Work' && <Experience />}
        {currentSection === '#Projects' && <PersonalProjects />}
        {currentSection === '#Contact' && <Contact setCurrentSection={navigateToSection} isSmall={isSmall} isMobile={isMobile} isTablet={isTablet} />}
      </Suspense>
    </AppLayout>
  );
}

export default App
