import { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';
import { useInView } from 'framer-motion';
import { Container, Reveal } from '../components/ui';
import { c, fonts } from '../theme';

/* Plain facts, no promises: edit to suit */
const STATS = [
  { to: 4, suffix: '', label: 'Client projects live', note: 'Retail, pharma, education and non-profit.' },
  { to: 2, suffix: '', label: 'Platforms we build for', note: 'Web and mobile, from one team.' },
  { to: 100, suffix: '%', label: 'Code & IP ownership', note: 'Yours from day one.' },
  { to: 1, suffix: '', label: 'Team from start to finish', note: 'The people who design it also build it.' },
];

function Count({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const s = performance.now(), d = 1600;
    let raf;
    const f = (now) => { const t = Math.min(1, (now - s) / d); setV(Math.round((1 - Math.pow(1 - t, 4)) * to)); if (t < 1) raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{v}<Box component="span" sx={{ color: c.amber }}>{suffix}</Box></span>;
}


export default function Stats() {
  return (
    <Box component="section" sx={{ position: 'relative', bgcolor: c.ink, pt: { xs: 4, md: 10 }, pb: { xs: 8, md: 12 }, overflow: 'hidden' }}>
      <Container>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, borderTop: `1px solid ${c.line}`, borderBottom: `1px solid ${c.line}` }}>
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} sx={{ py: { xs: 4, md: 6 }, px: { xs: 1.5, md: 4 }, borderLeft: { xs: i % 2 ? `1px solid ${c.line}` : 'none', md: i ? `1px solid ${c.line}` : 'none' }, borderTop: { xs: i > 1 ? `1px solid ${c.line}` : 'none', md: 'none' } }}>
              <Box sx={{ fontSize: { xs: 40, md: 56 }, fontWeight: 600, letterSpacing: '-0.05em', lineHeight: 1 }}><Count to={s.to} suffix={s.suffix} /></Box>
              <Box sx={{ mt: 2, fontSize: { xs: 14, md: 16 }, color: c.cream }}>{s.label}</Box>
              <Box sx={{ mt: 0.5, fontSize: 13, color: c.mute, fontWeight: 300 }}>{s.note}</Box>
            </Reveal>
          ))}
        </Box>
      </Container>

    </Box>
  );
}
