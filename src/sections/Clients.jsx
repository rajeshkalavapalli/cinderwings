import { Box } from '@mui/material';
import Showcase from '../components/Showcase';
import { Container, SectionLabel, Em, Reveal } from '../components/ui';
import { c } from '../theme';

/* Our clients: a clickable preview of the software we built for each of them */
export default function Clients() {
  return (
    <Box id="clients" component="section" sx={{ position: 'relative', bgcolor: c.ink, py: { xs: 10, md: 14 }, overflow: 'hidden', borderTop: `1px solid ${c.line}` }}>
      <Box aria-hidden sx={{ position: 'absolute', left: '50%', top: '60%', width: 1000, height: 700, ml: '-500px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(224,103,43,.12), transparent)' }} />
      <Container sx={{ position: 'relative' }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.8fr 1.2fr' }, gap: { xs: 5, md: 8 }, alignItems: 'center' }}>
          <Reveal>
            <SectionLabel sx={{ mb: 2 }}>Our clients</SectionLabel>
            <Box component="h2" sx={{ m: 0, fontSize: { xs: 36, sm: 46, md: 52 }, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.04 }}>
              Some of the businesses <Em>we build for.</Em>
            </Box>
            <Box sx={{ mt: 2.5, maxWidth: 420, fontSize: 16, lineHeight: 1.7, color: c.dust, fontWeight: 300 }}>
              A book shop in Tirupati, a pharma software company, a study centre and a non-profit. Different needs, and each one got software built for how they work.
            </Box>
            <Box sx={{ mt: 4, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5, maxWidth: 420 }}>
              {[['Retail', 'E-commerce'], ['Pharma', 'SaaS'], ['Education', 'Website + admin'], ['Non-profit', 'Donations']].map(([a, b]) => (
                <Box key={a} sx={{ py: 1.4, borderTop: `1px solid ${c.line}` }}>
                  <Box sx={{ fontSize: 14.5, color: c.cream }}>{a}</Box>
                  <Box sx={{ fontSize: 12.5, color: c.mute }}>{b}</Box>
                </Box>
              ))}
            </Box>
          </Reveal>
          <Reveal delay={0.15}><Showcase /></Reveal>
        </Box>
      </Container>
    </Box>
  );
}
