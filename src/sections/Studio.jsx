import { useRef } from 'react';
import { Box } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container, SectionLabel, Reveal } from '../components/ui';
import { c } from '../theme';

const TOKENS = [
  'We’re', 'a', 'small', 'team', 'of', 'engineers', 'and', 'designers', 'in', 'India.', 'We', 'take', 'a', 'business', 'problem,',
  'turn', 'it', 'into', '*software*', 'people', 'actually', 'use,', 'and', 'stay', 'on', 'to', '*improve*', 'it', 'after', 'launch.',
];

function Token({ t, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const em = t.startsWith('*');
  return (
    <Box component={motion.span} style={{ opacity }} sx={em ? { color: c.crimson } : undefined}>
      {t.replace(/\*/g, '')}{' '}
    </Box>
  );
}

const PILLARS = [
  ['Built properly', 'Clean, tested and documented code, so it keeps working as your business grows.'],
  ['Easy to work with', 'Plain updates on WhatsApp or email, and a demo whenever there’s something new to see.'],
  ['Here after launch', 'If something needs fixing, we’re there to help, and we keep improving what we built.'],
];

export default function Studio() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });

  return (
    <Box id="studio" component="section" sx={{ position: 'relative', bgcolor: c.paper, color: c.text, pt: { xs: 12, md: 16 }, pb: { xs: 10, md: 14 }, borderRadius: { xs: '28px 28px 0 0', md: '56px 56px 0 0' }, zIndex: 3 }}>
      <Container>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: { xs: 5, md: 8 } }}>
          <SectionLabel light>About us</SectionLabel>
          <Box sx={{ display: { xs: 'none', md: 'block' }, fontSize: 13.5, fontWeight: 500, color: c.text3 }}>Based in India</Box>
        </Box>
        <Box ref={ref} component="p" sx={{ m: 0, fontSize: { xs: 26, sm: 32, md: 40, lg: 46 }, lineHeight: 1.18, fontWeight: 500, letterSpacing: '-0.035em', maxWidth: 1100 }}>
          {TOKENS.map((t, i) => <Token key={i} t={t} progress={scrollYProgress} range={[i / TOKENS.length, (i + 1.5) / TOKENS.length]} />)}
        </Box>

        <Box sx={{ mt: { xs: 8, md: 11 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: { xs: 0, md: 5 } }}>
          {PILLARS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.12} sx={{ py: 3.5, borderTop: `1px solid ${c.rule}` }}>
              <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1 }}>{t}</Box>
                
              </Box>
              <Box sx={{ fontSize: 16, lineHeight: 1.6, color: c.text2, maxWidth: 360 }}>{d}</Box>
            </Reveal>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
