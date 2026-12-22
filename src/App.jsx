import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ScrollTrigger } from './lib/gsap';
import { SmoothScroll, useJumpToTop, useScrollTo } from './lib/SmoothScroll';
import { homeHref, navigate, useRoute } from './lib/router';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Intro from './components/Intro';
import FeaturedPlates from './components/FeaturedPlates';
import Places from './components/Places';
import CravingIndex from './components/CravingIndex';
import About from './components/About';
import Trips from './components/Trips';
import Journal from './components/Journal';
import WorldMap from './components/map/WorldMap';
import Gallery from './components/Gallery';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import StoriesPage from './components/StoriesPage';
import StoryPage from './components/StoryPage';
import PlatesPage from './components/PlatesPage';
import PlatePage from './components/PlatePage';
import PlacesPage from './components/PlacesPage';
import PlacePage from './components/PlacePage';
import { marqueeWords } from './data/content';
import { openCountryOnMap } from './data/world';

function AppShell({ ready, onReady }) {
  const route = useRoute();
  const scrollTo = useScrollTo();
  const jumpToTop = useJumpToTop();
  const pendingTarget = useRef(null);
  const pendingCountry = useRef(null);

  const goToTarget = useCallback(
    (target) => {
      if (route.page !== 'home' && target !== '#newsletter') {
        pendingTarget.current = target;
        navigate(homeHref());
        return;
      }
      scrollTo(target);
    },
    [route.page, scrollTo],
  );

  const showOnMap = useCallback((countryId) => {
    pendingCountry.current = countryId;
    navigate(homeHref());
  }, []);

  // Every page change starts at the top, before the new page is painted.
  useLayoutEffect(() => {
    jumpToTop();
  }, [route.page, route.slug, jumpToTop]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const target = pendingTarget.current;
      const countryId = pendingCountry.current;
      pendingTarget.current = null;
      pendingCountry.current = null;

      ScrollTrigger.refresh();
      if (countryId !== null) openCountryOnMap(countryId);
      else if (target !== null) scrollTo(target);
    });
    return () => cancelAnimationFrame(id);
  }, [route.page, route.slug, scrollTo]);

  return (
    <>
      <Preloader onComplete={onReady} />
      <Cursor />
      <Nav ready={ready} onNavigate={goToTarget} />
      <main>
        {route.page === 'stories' && <StoriesPage />}
        {route.page === 'story' && <StoryPage slug={route.slug} />}
        {route.page === 'plates' && <PlatesPage />}
        {route.page === 'plate' && <PlatePage slug={route.slug} onShowMap={showOnMap} />}
        {route.page === 'places' && <PlacesPage />}
        {route.page === 'place' && <PlacePage slug={route.slug} onShowMap={showOnMap} />}
        {route.page === 'home' && (
          <>
            <Hero ready={ready} />
            <Marquee words={marqueeWords} />
            <Intro />
            <FeaturedPlates />
            <Places />
            <CravingIndex />
            <About />
            <Trips />
            <Journal />
            <WorldMap />
            <Gallery />
          </>
        )}
        <Newsletter />
      </main>
      <Footer onNavigate={goToTarget} />
    </>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Recalculate trigger positions once web fonts and images have settled.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  return (
    <SmoothScroll paused={!ready}>
      <AppShell ready={ready} onReady={() => setReady(true)} />
    </SmoothScroll>
  );
}
