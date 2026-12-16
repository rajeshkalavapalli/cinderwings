import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Box } from '@mui/material';
import ContactDrawer from './components/ContactDrawer';
import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Clients from './sections/Clients';
import Studio from './sections/Studio';
import Services from './sections/Services';
import Work from './sections/Work';
import Stats from './sections/Stats';
import Process from './sections/Process';
import Pricing from './sections/Pricing';
import Faq from './sections/Faq';
import Cta from './sections/Cta';
import Footer from './sections/Footer';

export default function App() {
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 100); return () => clearTimeout(t); }, []);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.085 });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.__lenis = undefined; };
  }, []);

  return (
    <Box sx={{ position: 'relative', bgcolor: '#0F0D0C' }}>
      <Nav />
      <main>
        <Hero ready={ready} />
        <Clients />
        <Studio />
        <Services />
        <Work />
        <Stats />
        <Process />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <ContactDrawer />
    </Box>
  );
}
