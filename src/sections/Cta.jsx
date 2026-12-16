import { Box } from '@mui/material';
import { Container, MaskLines, Reveal, EmberButton, Arrow, PHONE, TEL, ADDRESS, MAP_EMBED, MAP_LINK } from '../components/ui';
import { c, fonts } from '../theme';


export default function Cta() {
  return (
    <Box id="contact" component="section" sx={{ bgcolor: c.ink, pb: { xs: 3, md: 5 } }}>
      <Container sx={{ px: { xs: 1.5, sm: 2, md: 3 } }}>
        <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: { xs: 5, md: 8 }, minHeight: { xs: 480, md: 520 }, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', px: 3, border: '1px solid rgba(245,239,230,.08)' }}>
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: `radial-gradient(70% 90% at 50% 120%, rgba(242,166,59,.55) 0%, rgba(224,103,43,.35) 25%, rgba(150,38,20,.18) 50%, transparent 75%), linear-gradient(180deg, #1A1411, #0F0D0C)` }} />
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(rgba(245,239,230,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(245,239,230,.05) 1px, transparent 1px)`, backgroundSize: '56px 56px', maskImage: 'radial-gradient(60% 60% at 50% 60%, #000, transparent 80%)', WebkitMaskImage: 'radial-gradient(60% 60% at 50% 60%, #000, transparent 80%)' }} />
          <Box sx={{ position: 'relative' }}>
                        <Box component="h2" sx={{ m: 0, fontWeight: 600, fontSize: { xs: 40, sm: 56, md: 72 }, letterSpacing: '-0.045em', lineHeight: 1 }}>
              <MaskLines lines={['Have something in mind?', <Box key="e" component="span" sx={{ color: c.amber }}>Let’s talk it through.</Box>]} />
            </Box>
            <Reveal delay={0.25}>
              <Box sx={{ mt: 4, mx: 'auto', maxWidth: 480, fontSize: { xs: 16, md: 18 }, lineHeight: 1.6, color: c.sand, fontWeight: 300 }}>
                Send us a few lines about what you need, or call or WhatsApp us on {PHONE}. We’ll get back to you soon.
              </Box>
              <Box sx={{ mt: 5, display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
                <EmberButton href="#contact" size="lg">Start a project</EmberButton>
                <Box component="a" href="mailto:hello@cinderwings.com" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.2, px: 3, py: 2, borderRadius: 999, fontSize: 16, color: c.cream, background: 'rgba(15,13,12,.35)', backdropFilter: 'blur(14px)', border: '1px solid rgba(245,239,230,.18)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.1)', '&:hover': { borderColor: c.amber, color: c.amber }, '&:hover svg': { transform: 'rotate(0deg)' } }}>
                  hello@cinderwings.com <Arrow />
                </Box>
                <Box component="a" href={TEL} sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.2, px: 3, py: 2, borderRadius: 999, fontSize: 16, color: c.cream, background: 'rgba(15,13,12,.35)', backdropFilter: 'blur(14px)', border: '1px solid rgba(245,239,230,.18)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.1)', '&:hover': { borderColor: c.amber, color: c.amber }, '&:hover svg': { transform: 'rotate(0deg)' } }}>
                  Call {PHONE} <Arrow />
                </Box>
              </Box>
            </Reveal>
          </Box>
        </Box>

        {/* visit us */}
        <Reveal sx={{ mt: { xs: 1.5, md: 2 } }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.9fr 1.6fr' }, borderRadius: { xs: 5, md: 6 }, overflow: 'hidden', border: '1px solid rgba(245,239,230,.08)', bgcolor: '#15110F' }}>
            <Box sx={{ p: { xs: 3, md: 5 }, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 3 }}>
              <Box>
                <Box sx={{ fontSize: 15, fontWeight: 500, color: c.amber }}>Visit us</Box>
                <Box sx={{ mt: 1.5, fontSize: { xs: 24, md: 30 }, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.15 }}>Come and meet the team in Venkatagiri.</Box>
                <Box sx={{ mt: 2.5, fontSize: 16, lineHeight: 1.7, color: c.sand, fontWeight: 300 }}>
                  {ADDRESS.map((l) => <div key={l}>{l}</div>)}
                </Box>
                <Box component="a" href={TEL} sx={{ display: 'inline-block', mt: 1.5, fontSize: 16, color: c.cream, '&:hover': { color: c.amber } }}>{PHONE}</Box>
              </Box>
              <Box component="a" href={MAP_LINK} target="_blank" rel="noopener noreferrer" sx={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 1.2, px: 2.6, py: 1.4, borderRadius: 999, fontSize: 15, color: c.cream, border: '1px solid rgba(245,239,230,.18)', '&:hover': { borderColor: c.amber, color: c.amber }, '&:hover svg': { transform: 'rotate(0deg)' } }}>
                Get directions <Arrow />
              </Box>
            </Box>
            <Box sx={{ position: 'relative', minHeight: { xs: 280, md: 380 }, bgcolor: '#1A1512' }}>
              <Box component="iframe" title="Cinderwings Technologies location on Google Maps" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, filter: 'grayscale(.35) contrast(1.05)' }} />
            </Box>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
}
