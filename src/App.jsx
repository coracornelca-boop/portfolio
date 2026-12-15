import { useCallback, useEffect, useState } from 'react';
import { personalInfo } from './data';
import Lenis from 'lenis';
import CloudBackground from './components/CloudBackground';
import FloatingNav from './components/FloatingNav';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Projects from './components/Projects';
import Services from './components/Services';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Message from './components/Message';
import Contact from './components/Contact';
import PrintCV from './components/PrintCV';

export default function App() {
  const [ready, setReady] = useState(false);
  const [loaderGone, setLoaderGone] = useState(false);

  const onLoaded = useCallback(() => setReady(true), []);

  // Défilement fluide (Lenis), comme sur le site de référence
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: { offset: -24 } });
    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  // Pas de scroll tant que le rideau d'intro est là
  useEffect(() => {
    document.body.style.overflow = loaderGone ? '' : 'hidden';
  }, [loaderGone]);

  useEffect(() => {
    if (!ready) return undefined;
    const t = setTimeout(() => setLoaderGone(true), 1000);
    return () => clearTimeout(t);
  }, [ready]);

  return (
    <>
      <div className="site grain relative isolate min-h-screen overflow-x-clip bg-[#b9b9b9]">
        <CloudBackground />

        {!loaderGone && <Preloader firstName={personalInfo.name.split(' ')[0]} onDone={onLoaded} />}

        <FloatingNav />

        <main>
          <Hero ready={ready} />
          <Marquee />
          <Projects />
          <Services />
          <Experience />
          <Skills />
          <Message />
          <Contact />
        </main>
      </div>
      <PrintCV />
    </>
  );
}
