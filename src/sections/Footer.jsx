import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import { Container, scrollTo, Arrow, PHONE, TEL, WHATSAPP, ADDRESS, MAP_LINK } from '../components/ui';
import { Mark } from '../components/Logo';
import { c, fonts, ease } from '../theme';

const COLS = [
  ['Studio', [['About', '#studio'], ['Work', '#work'], ['Process', '#process'], ['Engage', '#engage']]],
  ['Services', [['Web Platforms', '#services'], ['Mobile Apps', '#services'], ['Product Design', '#services'], ['Enterprise Systems', '#services']]],
  ['Social', [['LinkedIn', '#'], ['Instagram', '#'], ['GitHub', '#'], ['Dribbble', '#']]],
];

function Clock() {
  const fmt = () => new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date());
  const [t, setT] = useState(fmt());
  useEffect(() => { const id = setInterval(() => setT(fmt()), 15000); return () => clearInterval(id); }, []);
  return <span>{t} IST</span>;
}

export default function Footer() {
  return (
    <Box component="footer" sx={{ position: 'relative', bgcolor: c.ink, pt: { xs: 8, md: 10 }, overflow: 'hidden' }}>
      <Container>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1.6fr repeat(3, 1fr)' }, gap: { xs: 5, md: 4 } }}>
          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
            <Mark size={52} />
            <Box sx={{ mt: 3, fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 36, lineHeight: 1.05, color: c.sand }}>We build.<br />You grow.</Box>
            <Box sx={{ mt: 3, display: 'flex', alignItems: 'center', gap: 1.2, fontFamily: fonts.mono, fontSize: 12, color: c.mute }}>
              <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: c.amber, animation: 'pulse-dot 2.4s infinite' }} />
              India · <Clock />
            </Box>
            <Box sx={{ mt: 2.5, display: 'flex', flexDirection: 'column', gap: 1, fontSize: 15 }}>
              <Box component="a" href={TEL} sx={{ color: c.cream, width: 'fit-content', '&:hover': { color: c.amber } }}>{PHONE}</Box>
              <Box component="a" href={WHATSAPP} target="_blank" rel="noopener noreferrer" sx={{ color: c.sand, fontWeight: 300, width: 'fit-content', '&:hover': { color: c.amber } }}>Message us on WhatsApp</Box>
              <Box component="a" href="mailto:hello@cinderwings.com" sx={{ color: c.sand, fontWeight: 300, width: 'fit-content', '&:hover': { color: c.amber } }}>hello@cinderwings.com</Box>
              <Box component="a" href={MAP_LINK} target="_blank" rel="noopener noreferrer" sx={{ mt: 1, color: c.dust, fontWeight: 300, fontSize: 14, lineHeight: 1.6, width: 'fit-content', '&:hover': { color: c.amber } }}>{ADDRESS.join(', ')}</Box>
            </Box>
          </Box>
          {COLS.map(([h, links]) => (
            <Box key={h}>
              <Box sx={{ fontSize: 13.5, fontWeight: 500, color: c.mute, mb: 2.5 }}>{h}</Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.3 }}>
                {links.map(([l, href]) => (
                  <Box key={l} component="a" href={href} onClick={href.length > 1 ? scrollTo(href) : undefined}
                    sx={{ fontSize: 15, color: c.sand, fontWeight: 300, width: 'fit-content', transition: 'color .3s, transform .4s', '&:hover': { color: c.amber, transform: 'translateX(4px)' } }}>{l}</Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Container>

      <Box component={motion.div} aria-hidden initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.4, ease }}
        sx={{
          mt: { xs: 8, md: 10 }, textAlign: 'center', lineHeight: 0.78, whiteSpace: 'nowrap', userSelect: 'none',
          fontFamily: fonts.brand, fontWeight: 600, fontSize: '10vw', letterSpacing: '0.02em', pl: '0.02em', mb: '-1.6vw',
          background: `linear-gradient(180deg, ${c.amber} 0%, ${c.ember} 35%, ${c.crimson} 65%, rgba(15,13,12,0) 95%)`,
          WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', opacity: 0.9,
        }}>
        CINDERWINGS
      </Box>

      <Box sx={{ position: 'relative', borderTop: `1px solid ${c.line}`, bgcolor: c.ink }}>
        <Container sx={{ py: 3, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { sm: 'center' }, gap: 2, fontSize: 13, color: c.mute }}>
          <span>© {new Date().getFullYear()} Cinderwings Technologies. All rights reserved.</span>
          <Box component="a" href="#top" onClick={scrollTo('#top')} sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, color: c.dust, '&:hover': { color: c.amber } }}>
            Back to top <Arrow rotate={-90} />
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
