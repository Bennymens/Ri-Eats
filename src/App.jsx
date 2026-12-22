import { useEffect, useState } from 'react';
import { ScrollTrigger } from './lib/gsap';
import { SmoothScroll } from './lib/SmoothScroll';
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
import { marqueeWords } from './data/content';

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
      <Preloader onComplete={() => setReady(true)} />
      <Cursor />
      <Nav ready={ready} />
      <main>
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
        <Newsletter />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
