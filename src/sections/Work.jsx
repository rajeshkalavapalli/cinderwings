import { Box } from '@mui/material';
import SiteShot from '../components/SiteShot';
import { Container, SectionLabel, Em, Reveal, Arrow } from '../components/ui';
import { c } from '../theme';

/* Our real client projects */
const PROJECTS = [
  {
    title: 'Kiran Book Center', kind: 'Retail · Tirupati', type: 'Online bookstore + admin panel', art: 'kiran', url: 'https://www.kiranbookcenter.com', domain: 'kiranbookcenter.com',
    need: 'A long-standing book shop on Prakasam Road wanted to sell exam guides, textbooks and stationery online across India, without losing its walk-in customers.',
    built: ['Catalogue with search by title, author, ISBN or class', 'Bag, checkout, order tracking and GST invoices', 'Free store pickup, school orders and book requests', 'Owner admin for stock, orders and invoices'],
  },
  {
    title: 'Pharmalyx', kind: 'Pharma · SaaS', type: 'Field-force web app + mobile app', art: 'pharmalyx', url: 'https://www.pharmalyx.in', domain: 'pharmalyx.in',
    need: 'Pharma companies needed to trust what their medical reps report: real doctor visits, on-time daily reports and fair travel claims.',
    built: ['GPS-verified doctor check-ins that work offline', 'Tour plans, daily call reports and approvals', 'TA/DA that calculates itself from distance travelled', 'Live manager dashboard for the whole field team'],
  },
  {
    title: 'FDSC', kind: 'Education · Venkatagiri', type: 'Website + staff admin panel', art: 'fdsc', url: 'https://fdscedu.com', domain: 'fdscedu.com',
    need: 'A distance-study centre wanted students who left school or college to find the right course and enquire easily.',
    built: ['Courses from Open 10th to Open Degree', 'A course finder: pick where you stand, get a programme', 'Enquiry form with call and WhatsApp', 'Secure staff admin for enquiries'],
  },
  {
    title: 'Navajeevan', kind: 'Non-profit · Since 1996', type: 'Organisation website + online donations', art: 'navajeevan', url: 'https://navajeevanngo.in', domain: 'navajeevanngo.in',
    need: 'A non-profit with 30 years of work needed a website that shows its impact, earns donors’ trust and makes giving simple.',
    built: ['Secure online donations', 'Impact numbers, awards and partner pages', 'Volunteer registration form', 'Annual, audit and legal reports'],
  },
];

function Project({ p, i }) {
  const flip = i % 2 === 1;
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: flip ? '1fr 1.25fr' : '1.25fr 1fr' }, gap: { xs: 4, md: 7 }, alignItems: 'center', py: { xs: 6, md: 9 }, borderTop: `1px solid ${c.line}` }}>
      <Reveal sx={{ order: { md: flip ? 2 : 1 } }}><SiteShot name={p.art} domain={p.domain} alt={`${p.title} website built by Cinderwings`} /></Reveal>
      <Reveal delay={0.1} sx={{ order: { md: flip ? 1 : 2 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, fontSize: 13.5, fontWeight: 500, color: c.mute }}>
          <Box component="span" sx={{ width: 18, height: '1px', bgcolor: c.amber }} />{p.kind}
        </Box>
        <Box component="h3" sx={{ m: 0, mt: 1.5, fontSize: { xs: 30, md: 38 }, fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.05 }}>{p.title}</Box>
        <Box sx={{ mt: 0.8, fontSize: 15, color: c.amber }}>{p.type}</Box>

        <Box sx={{ mt: 3, fontSize: 15.5, lineHeight: 1.7, color: c.dust, fontWeight: 300 }}>
          <Box component="span" sx={{ color: c.sand, fontWeight: 500 }}>What they needed: </Box>{p.need}
        </Box>

        <Box sx={{ mt: 3, fontSize: 13.5, fontWeight: 500, color: c.mute }}>What we built</Box>
        <Box sx={{ mt: 1.4, display: 'flex', flexDirection: 'column', gap: 1 }}>
          {p.built.map((b) => (
            <Box key={b} sx={{ display: 'flex', gap: 1.3, alignItems: 'flex-start', fontSize: 15, color: c.sand }}>
              <svg width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: 3 }}><circle cx="8" cy="8" r="8" fill={c.amber} opacity=".14" /><path d="M4.5 8.2l2.2 2.2 4.8-4.8" stroke={c.amber} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {b}
            </Box>
          ))}
        </Box>

        <Box sx={{ mt: 3.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          {p.url && (
            <Box component="a" href={p.url} target="_blank" rel="noreferrer" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.8, fontSize: 14, color: c.amber, borderBottom: '1px solid rgba(242,166,59,.35)', pb: 0.3, '&:hover svg': { transform: 'rotate(0deg)' } }}>
              Visit live site <Arrow size={12} />
            </Box>
          )}
        </Box>
      </Reveal>
    </Box>
  );
}

export default function Work() {
  return (
    <Box id="work" component="section" sx={{ position: 'relative', bgcolor: c.ink, pt: { xs: 12, md: 16 }, pb: { xs: 6, md: 8 } }}>
      <Container>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'flex-end' }, gap: 3, mb: { xs: 4, md: 6 } }}>
          <Box>
            <SectionLabel sx={{ mb: 2 }}>Our work</SectionLabel>
            <Box component="h2" sx={{ m: 0, fontSize: { xs: 34, sm: 42, md: 50 }, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.05 }}>
              What we’ve <Em>built so far.</Em>
            </Box>
          </Box>
          <Box sx={{ maxWidth: 380, fontSize: 15.5, lineHeight: 1.65, color: c.dust, fontWeight: 300 }}>
            Every client came to us with a different problem. Here is what each one needed, and what we built.
          </Box>
        </Box>
        {PROJECTS.map((p, i) => <Project key={p.title} p={p} i={i} />)}
      </Container>
    </Box>
  );
}
