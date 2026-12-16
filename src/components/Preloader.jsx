import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { Mark } from './Logo';
import { c, fonts, ease } from '../theme';

/* Brand intro: the mark assembles while a counter runs, then the curtain lifts. */
export default function Preloader({ onDone }) {
  const [n, setN] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    const start = performance.now(), dur = 1900;
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      setN(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => { setShow(false); document.documentElement.style.overflow = ''; onDone?.(); }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); document.documentElement.style.overflow = ''; };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <Box
          component={motion.div}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          sx={{ position: 'fixed', inset: 0, zIndex: 10000, bgcolor: c.ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <Box component={motion.div} exit={{ y: -60, opacity: 0 }} transition={{ duration: 0.7, ease }} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            <Mark size={92} animate delay={0.05} />
            <Box sx={{ overflow: 'hidden' }}>
              <Box component={motion.div} initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ delay: 0.5, duration: 0.9, ease }}
                sx={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 15, letterSpacing: '0.42em', pl: '0.42em', color: c.cream }}>
                CINDERWINGS
              </Box>
            </Box>
          </Box>
          <Box sx={{ position: 'absolute', left: { xs: 20, md: 40 }, bottom: { xs: 20, md: 32 }, fontFamily: fonts.serif, fontStyle: 'italic', fontSize: { xs: 22, md: 28 }, color: c.dust }}>
            We build. You grow.
          </Box>
          <Box sx={{ position: 'absolute', right: { xs: 20, md: 40 }, bottom: { xs: 12, md: 20 }, fontFamily: fonts.sans, fontWeight: 600, fontSize: { xs: 64, md: 120 }, lineHeight: 1, letterSpacing: '-0.06em', color: c.cream, fontVariantNumeric: 'tabular-nums' }}>
            {n}<Box component="span" sx={{ color: c.amber }}>%</Box>
          </Box>
          <Box sx={{ position: 'absolute', left: 0, bottom: 0, height: 2, width: `${n}%`, background: `linear-gradient(90deg, ${c.crimson}, ${c.ember}, ${c.amber})`, boxShadow: `0 0 18px ${c.ember}` }} />
        </Box>
      )}
    </AnimatePresence>
  );
}
