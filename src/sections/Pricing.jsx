import { Box } from '@mui/material';
import { Container, SectionLabel, Em, Reveal, EmberButton, GhostButton } from '../components/ui';
import { c, fonts } from '../theme';

/* Ways to work together. No prices: every estimate is made for the requirement */
const PLANS = [
  { name: 'Project', tag: 'Defined scope', best: 'A new website, online store or app with a clear brief.', blurb: 'We agree what to build, then design, build and launch it to an agreed plan and estimate.', items: ['Requirement study & product brief', 'UX and visual design', 'Development, testing & launch', 'Support after launch'] },
  { name: 'Dedicated team', tag: 'Ongoing', best: 'Growing products that keep adding new features.', blurb: 'A designer and engineers who work as your own product team, adding new features step by step.', items: ['Designer and engineers', 'Regular demos & releases', 'Roadmap & priority planning', 'Direct line to the team'], featured: true },
  { name: 'Care & growth', tag: 'After launch', best: 'Live software that needs to stay fast, secure and improving.', blurb: 'We look after your live software every month: updates, fixes, backups and small improvements.', items: ['Hosting & monitoring', 'Security updates & backups', 'Bug fixes & small features', 'Progress reports'] },
];

const Check = ({ color }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: 3 }}><circle cx="8" cy="8" r="8" fill={color} opacity=".16" /><path d="M4.5 8.2l2.2 2.2 4.8-4.8" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function Pricing() {
  return (
    <Box id="engage" component="section" sx={{ position: 'relative', bgcolor: c.ink, py: { xs: 12, md: 16 }, overflow: 'hidden' }}>
      <Box aria-hidden sx={{ position: 'absolute', left: '50%', top: '55%', width: 900, height: 600, ml: '-450px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(224,103,43,.14), transparent)' }} />
            <Container sx={{ position: 'relative' }}>
        <Box sx={{ mb: { xs: 6, md: 8 }, maxWidth: 640 }}>
          <SectionLabel sx={{ mb: 2 }}>Working together</SectionLabel>
          <Box component="h2" sx={{ m: 0, fontSize: { xs: 34, sm: 42, md: 50 }, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.05 }}>
            Three ways to <Em>work with us.</Em>
          </Box>
          <Box sx={{ mt: 2, maxWidth: 520, fontSize: 15.5, lineHeight: 1.65, color: c.dust, fontWeight: 300 }}>
            Pick what suits you. We prepare every estimate after a free first call, based on what you actually need.
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2, alignItems: 'stretch', maxWidth: 1180 }}>
          {PLANS.map((p, i) => {
            const f = p.featured;
            return (
              <Reveal key={p.name} delay={i * 0.1} sx={{ position: 'relative', borderRadius: 4, p: '1px', background: f ? `linear-gradient(160deg, ${c.amber}, ${c.ember} 40%, rgba(184,53,28,.2) 100%)` : 'linear-gradient(160deg, rgba(245,239,230,.14), rgba(245,239,230,.04))' }}>
                <Box sx={{
                  height: '100%', borderRadius: 'calc(16px - 1px)', p: { xs: 3, md: 3.5 }, display: 'flex', flexDirection: 'column',
                  background: f ? 'linear-gradient(170deg, #2A1A12 0%, #17110E 55%)' : 'linear-gradient(170deg, #1C1714 0%, #141110 60%)',
                  boxShadow: f ? '0 40px 80px -30px rgba(224,103,43,.35), inset 0 1px 0 rgba(255,255,255,.1)' : 'inset 0 1px 0 rgba(255,255,255,.05)',
                }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box sx={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.03em' }}>{p.name}</Box>
                    <Box sx={{ px: 1.2, py: 0.35, borderRadius: 999, fontSize: 11, fontWeight: 500, ...(f ? { color: '#1C0C05', background: `linear-gradient(180deg, #F7BE63, ${c.amber} 40%, ${c.ember})` } : { color: c.dust, border: `1px solid ${c.line}` }) }}>{p.tag}</Box>
                  </Box>
                  <Box sx={{ mt: 2, fontSize: 15, lineHeight: 1.6, color: c.dust, fontWeight: 300 }}>{p.blurb}</Box>
                  <Box sx={{ mt: 2.5, p: 1.6, borderRadius: 2, bgcolor: 'rgba(245,239,230,.03)', border: `1px solid ${c.line}` }}>
                    <Box sx={{ fontSize: 13.5, fontWeight: 500, color: c.mute }}>Best for</Box>
                    <Box sx={{ mt: 0.6, fontSize: 14, color: c.sand, lineHeight: 1.5 }}>{p.best}</Box>
                  </Box>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.3, flex: 1, mt: 3 }}>
                    {p.items.map((it) => (
                      <Box key={it} sx={{ display: 'flex', gap: 1.4, fontSize: 14.5, color: c.sand }}><Check color={f ? c.amber : c.dust} />{it}</Box>
                    ))}
                  </Box>
                  <Box sx={{ mt: 3.5 }}>
                    {f ? <EmberButton href="#contact" sx={{ width: '100%', py: 1.5 }}>Get an estimate</EmberButton>
                       : <GhostButton href="#contact" sx={{ width: '100%', justifyContent: 'center', py: 1.5 }}>Get an estimate</GhostButton>}
                  </Box>
                </Box>
              </Reveal>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
