import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { calculateSizes } from "../constants";
import { navLinks } from '../constants';
import PropTypes from 'prop-types';
import SceneErrorBoundary from '../components/SceneErrorBoundary';

const HeroCanvas = lazy(() => import('./HeroCanvas.jsx'));

const getPrefersReducedMotion = () => (
  typeof window.matchMedia === 'function'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches
);

const SceneLoading = () => (
  <div className="absolute inset-0 flex items-center justify-center bg-black" role="status" aria-live="polite">
    <p className="text-center text-white-600">Preparing the interactive 3D scene…</p>
  </div>
);

const SceneFallback = ({ setCurrentSection }) => (
  <div className="absolute inset-0 flex items-center justify-center bg-black px-6 text-center" role="alert">
    <div>
      <h2 className="text-xl font-semibold text-white">The 3D experience is unavailable.</h2>
      <p className="mt-3 text-white-600">You can still explore the portfolio using these links.</p>
      <nav aria-label="Portfolio sections" className="mt-5">
        <ul className="flex flex-wrap justify-center gap-4">
          {navLinks.map(({ id, href, name }) => (
            <li key={id}>
              <a
                href={href}
                className="text-[#ff851b] underline underline-offset-4 focus-visible:outline"
                onClick={(event) => {
                  event.preventDefault();
                  setCurrentSection(href);
                }}>
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </div>
);

SceneFallback.propTypes = {
  setCurrentSection: PropTypes.func.isRequired,
};

const Hero = ({ setCurrentSection, isSmall, isMobile, isTablet }) => {
  const sizes = calculateSizes(isSmall, isMobile, isTablet);
  const [activeSpline, setActiveSpline] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [sceneUnavailable, setSceneUnavailable] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(getPrefersReducedMotion);

  const handleSceneError = useCallback((error) => {
    console.error('The 3D portfolio scene failed to load:', error);
    setSceneUnavailable(true);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionPreferenceChange = (event) => setPrefersReducedMotion(event.matches);

    mediaQuery.addEventListener('change', handleMotionPreferenceChange);
    return () => mediaQuery.removeEventListener('change', handleMotionPreferenceChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion && activeSpline) {
      setIsAnimating(false);
      setCurrentSection(`#${activeSpline}`);
    }
  }, [activeSpline, prefersReducedMotion, setCurrentSection]);

  useEffect(() => {
    let idleCallbackId;
    let timeoutId;
    const mountCanvas = () => setCanvasReady(true);

    if (typeof window.requestIdleCallback === 'function') {
      idleCallbackId = window.requestIdleCallback(mountCanvas, { timeout: 1500 });
    } else {
      timeoutId = window.setTimeout(mountCanvas, 250);
    }

    return () => {
      if (idleCallbackId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleCallbackId);
      }
      window.clearTimeout(timeoutId);
    };
  }, []);

  const onScreenClick = (target) => {
    if (prefersReducedMotion) {
      setCurrentSection(`#${target.name}`);
      return;
    }

    setActiveSpline(target.name);
    setIsAnimating(true);
  };

  return (
    <section id="Home" className="min-h-dvh w-full flex flex-col relative">
      <div className="relative z-10 w-full mx-auto flex flex-col mt-20 c-space gap-3 pointer-events-none">
      <h1 tabIndex={-1} className="sm:text-3xl text-2xl font-medium text-white text-center font-generalsans">
          Hi, I am Ludovic <span className="waving-hand">👋</span>
      </h1>
      </div>
      <div className="w-full h-full absolute inset-0 z-0">
        {sceneUnavailable ? (
          <SceneFallback setCurrentSection={setCurrentSection} />
        ) : !canvasReady ? (
          <SceneLoading />
        ) : (
          <SceneErrorBoundary fallback={<SceneFallback setCurrentSection={setCurrentSection} />}>
            <Suspense fallback={<SceneLoading />}>
              <HeroCanvas
                sizes={sizes}
                activeSpline={activeSpline}
                setCurrentSection={setCurrentSection}
                isMobile={isMobile}
                isAnimating={isAnimating}
                prefersReducedMotion={prefersReducedMotion}
                onScreenClick={onScreenClick}
                onAnimatingChange={setIsAnimating}
                onSceneError={handleSceneError}
              />
            </Suspense>
          </SceneErrorBoundary>
        )}
      </div>
    </section>
  );
};

Hero.propTypes = {
  setCurrentSection: PropTypes.func.isRequired,
  isSmall: PropTypes.bool,
  isMobile: PropTypes.bool,
  isTablet: PropTypes.bool,
};

export default Hero;
