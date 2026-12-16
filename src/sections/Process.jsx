import { useRef } from 'react';
import { Box } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container, SectionLabel, Em, EmberButton } from '../components/ui';
import { Mark } from '../components/Logo';
import { c, fonts } from '../theme';

const STEPS = [
  { name: 'Ignite', text: 'A few calls to understand your business and what the software must do. You get a written scope and an estimate.', out: ['Product brief', 'Roadmap', 'Estimate'], bg: c.ink, fg: c.cream, sub: c.dust },
  { name: 'Shape', text: 'Screens and a clickable prototype you can try yourself and show to your customers before we build.', out: ['UX flows', 'Design system', 'Clickable prototype'], bg: `linear-gradient(150deg, ${c.amber} 0%, ${c.ember} 55%, ${c.crimson} 100%)`, fg: '#1C0C05', sub: 'rgba(28,12,5,.72)' },
  { name: 'Forge', text: 'We build it in stages and show you the progress along the way, so you can try it as it grows.', out: ['Regular releases', 'Automated tests', 'CI/CD'], bg: '#2A221D', fg: c.cream, sub: c.dust },
  { name: 'Soar', text: 'We put it live, show your team how to use it, and stay available for fixes and what you need next.', out: ['Launch plan', 'Monitoring', 'Growth sprints'], bg: c.paper3, fg: c.text, sub: c.text2 },
];

function StepCard({ s, i, total, progress }) {
  const target = 1 - (total - 1 - i) * 0.045;
  const scale = useTransform(progress, [i / total, 1], [1, target]);
  return (
    <Box sx={{ position: 'sticky', top: { xs: 90 + i * 14, md: 120 + i * 22 }, height: { xs: 'auto', md: '58vh' }, maxHeight: 460, mb: { xs: 2, md: '8vh' } }}>
      <Box component={motion.div} style={{ scale }} sx={{
        position: 'relative', height: '100%', overflow: 'hidden', transformOrigin: '50% 0%',
        borderRadius: { xs: 4, md: 6 }, background: s.bg, color: s.fg,
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,.18), 0 -20px 60px -30px rgba(40,20,10,.4), 0 40px 80px -40px rgba(40,20,10,.6)',
        display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' }, p: { xs: 3, sm: 5, md: 7 }, gap: 4,
      }}>
        <Box aria-hidden sx={{ position: 'absolute', right: { xs: -60, md: -40 }, bottom: { xs: -80, md: -120 }, opacity: 0.1 }}>
          <Mark size={420} stroke="transparent" />
        </Box>
        <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 4 }}>
          <Box />
          <Box sx={{ fontFamily: fonts.serif, fontStyle: 'italic', fontSize: { xs: 56, sm: 68, md: 88 }, lineHeight: 0.9, letterSpacing: '-0.02em' }}>{s.name}</Box>
        </Box>
        <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 3 }}>
          <Box sx={{ fontSize: { xs: 16, md: 18 }, lineHeight: 1.6, fontWeight: 400, letterSpacing: '-0.01em', maxWidth: 460 }}>{s.text}</Box>
          <Box>
            <Box sx={{ fontFamily: fonts.mono, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: s.sub, mb: 1.5 }}>You get</Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {s.out.map((o) => <Box key={o} sx={{ px: 1.6, py: 0.7, borderRadius: 999, fontSize: 13, border: '1px solid currentColor', opacity: 0.85 }}>{o}</Box>)}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <Box id="process" component="section" sx={{ position: 'relative', bgcolor: c.paper, color: c.text, pt: { xs: 10, md: 14 }, pb: { xs: 10, md: 14 }, borderRadius: { xs: '28px 28px 0 0', md: '56px 56px 0 0' } }}>
      <Container>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'flex-end' }, gap: 4, mb: { xs: 6, md: 10 } }}>
          <Box>
            <SectionLabel light sx={{ mb: 2 }}>How we work</SectionLabel>
            <Box component="h2" sx={{ m: 0, fontSize: { xs: 34, sm: 42, md: 50 }, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.05 }}>
              Four steps. <Em light>No surprises.</Em>
            </Box>
          </Box>
          <Box sx={{ maxWidth: 380 }}>
            <Box component="p" sx={{ m: 0, mb: 3, fontSize: 17, lineHeight: 1.65, color: c.text2 }}>
              You know what’s happening at each stage. Bigger systems can go live in parts so you can start using them sooner.
            </Box>
            <EmberButton href="#contact">Book a call</EmberButton>
          </Box>
        </Box>
        <Box ref={ref}>
          {STEPS.map((s, i) => <StepCard key={s.name} s={s} i={i} total={STEPS.length} progress={scrollYProgress} />)}
        </Box>
      </Container>
    </Box>
  );
}
