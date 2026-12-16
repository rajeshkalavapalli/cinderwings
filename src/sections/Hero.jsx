import { useRef } from 'react';
import { Box } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';
import EmberSilk from '../components/EmberSilk';
import { Mark } from '../components/Logo';
import { Container, EmberButton, GhostButton, scrollTo } from '../components/ui';
import { c, fonts, ease } from '../theme';

const HERO_FOCUS = [0.5, 0.36];

const PROMISES = [
  ['A small, experienced team', 'You talk to the people building it.'],
  ['Regular updates', 'See the progress as it’s built.'],
  ['You own the code', 'Source code and accounts in your name.'],
];

const line = (ready, delay) => ({
  initial: { y: '105%' },
  animate: ready ? { y: '0%' } : { y: '105%' },
  transition: { duration: 1.2, delay, ease },
});
const fade = (ready, delay, y = 24) => ({
  initial: { opacity: 0, y },
  animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y },
  transition: { duration: 1.1, delay, ease },
});

export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const radius = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const op = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <Box id="top" ref={ref} component="section" sx={{ position: 'relative', height: { xs: '100svh', md: '100vh' }, minHeight: { xs: 680, md: 720 }, bgcolor: c.ink }}>
      <Box component={motion.div} style={{ scale, borderRadius: radius }} sx={{ position: 'absolute', inset: 0, overflow: 'hidden', transformOrigin: '50% 0%' }}>
        <EmberSilk focus={HERO_FOCUS} />
        {/* legibility veils */}
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: 'radial-gradient(70% 55% at 50% 48%, rgba(15,13,12,.55) 0%, rgba(15,13,12,.15) 60%, rgba(15,13,12,0) 100%)' }} />
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(15,13,12,.55) 0%, rgba(15,13,12,0) 22%, rgba(15,13,12,0) 62%, rgba(15,13,12,.92) 100%)' }} />

        <Box component={motion.div} style={{ y: yText, opacity: op }} sx={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Container sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', pt: { xs: 10, md: 8 } }}>
            <Box component={motion.a} href="#contact" onClick={scrollTo('#contact')} {...fade(ready, 0.15, 12)}
              sx={{
                display: 'inline-flex', alignItems: 'center', gap: 1.2, mb: { xs: 3, md: 4 }, px: 1.8, py: 0.8, borderRadius: 999,
                fontSize: 13, color: c.sand,
                background: 'linear-gradient(180deg, rgba(245,239,230,.12), rgba(245,239,230,.04))', backdropFilter: 'blur(14px)',
                border: '1px solid rgba(245,239,230,.16)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.12)',
                '&:hover': { color: c.cream, borderColor: 'rgba(242,166,59,.5)' },
              }}>
              Custom software, built in India
              <Box component="span" sx={{ color: c.amber }}>→</Box>
            </Box>

            <Box component="h1" sx={{ m: 0, fontWeight: 400, lineHeight: 0.92 }}>
              <Box component="span" sx={{ display: 'block', overflow: 'hidden', pb: '0.06em' }}>
                <Box component={motion.span} {...line(ready, 0.25)} sx={{ display: 'block', fontFamily: fonts.sans, fontWeight: 600, fontSize: { xs: 60, sm: 92, md: 120, lg: 140 }, letterSpacing: '-0.055em', color: c.cream, textShadow: '0 10px 60px rgba(15,13,12,.5)' }}>
                  We build.
                </Box>
              </Box>
              <Box component="span" sx={{ display: 'block', overflow: 'hidden', pb: '0.08em' }}>
                <Box component={motion.span} {...line(ready, 0.38)} sx={{ display: 'inline-flex', alignItems: 'center', gap: { xs: '0.12em', md: '0.16em' }, fontFamily: fonts.serif, fontStyle: 'italic', fontSize: { xs: 66, sm: 100, md: 132, lg: 152 }, letterSpacing: '-0.02em', color: c.cream }}>
                  <Box component="span" sx={{ display: 'inline-block', width: '0.62em', height: '0.62em', mt: '0.08em', filter: 'drop-shadow(0 10px 30px rgba(15,13,12,.6))' }}>
                    {ready && <Mark size="100%" animate glow delay={0.5} />}
                  </Box>
                  <span>You grow.</span>
                </Box>
              </Box>
            </Box>

            <Box component={motion.p} {...fade(ready, 0.75)} sx={{ m: 0, mt: { xs: 3, md: 3.5 }, maxWidth: 560, fontSize: { xs: 16, md: 18 }, lineHeight: 1.6, fontWeight: 300, color: c.sand }}>
              We design and build websites, apps and business software for growing companies. You tell us what you need, we build it to fit.
            </Box>
            <Box component={motion.div} {...fade(ready, 0.9)} sx={{ mt: { xs: 4, md: 4.5 }, display: 'flex', gap: 1.5, flexWrap: 'wrap', justifyContent: 'center' }}>
              <EmberButton href="#contact" size="lg">Start a project</EmberButton>
              <GhostButton href="#clients" sx={{ py: 2, px: 3 }}>See our clients</GhostButton>
            </Box>
          </Container>

          {/* glass promise cards */}
          <Container sx={{ pb: { xs: 2.5, md: 4 } }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr) auto' }, gap: 1.5, alignItems: 'stretch' }}>
              {PROMISES.map(([t, d], i) => (
                <Box key={t} component={motion.div} {...fade(ready, 1.05 + i * 0.1)} sx={{
                  display: { xs: i ? 'none' : 'flex', md: 'flex' }, alignItems: 'center', gap: 2, px: 2.5, py: 2, borderRadius: 3,
                  background: 'linear-gradient(160deg, rgba(245,239,230,.10), rgba(245,239,230,.03))',
                  backdropFilter: 'blur(18px) saturate(150%)', border: '1px solid rgba(245,239,230,.12)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,.12), 0 20px 40px -20px rgba(0,0,0,.6)',
                }}>
                  <Box sx={{ flexShrink: 0, width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgba(242,166,59,.14)', border: '1px solid rgba(242,166,59,.35)' }}><svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6.3l2.5 2.5L10 3.3" stroke={c.amber} strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></Box>
                  <Box sx={{ textAlign: 'left' }}>
                    <Box sx={{ fontSize: 15, fontWeight: 500, color: c.cream }}>{t}</Box>
                    <Box sx={{ fontSize: 13, color: c.dust, fontWeight: 300, mt: 0.3 }}>{d}</Box>
                  </Box>
                </Box>
              ))}
              <Box component={motion.a} href="#clients" onClick={scrollTo('#clients')} {...fade(ready, 1.4)} aria-label="Scroll down"
                sx={{ display: { xs: 'none', md: 'grid' }, placeItems: 'center', width: 76, borderRadius: 3, border: '1px solid rgba(245,239,230,.12)', background: 'rgba(245,239,230,.04)', backdropFilter: 'blur(18px)', color: c.cream, '&:hover': { color: c.amber, borderColor: 'rgba(242,166,59,.5)' } }}>
                <Box component={motion.div} animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
                  <svg width="16" height="20" viewBox="0 0 16 20" fill="none"><path d="M8 1v17M2 12l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </Box>
              </Box>
            </Box>
          </Container>
        </Box>
      </Box>
    </Box>
  );
}
