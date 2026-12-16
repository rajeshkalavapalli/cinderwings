import { useState } from 'react';
import { Box, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import { Container, SectionLabel, Em, Reveal, PHONE, TEL } from '../components/ui';
import { c, fonts } from '../theme';

const FAQS = [
  ['How much does a project cost?', 'It depends on what you need. After a short call we send a written scope and an estimate, so you know the expected cost before we start.'],
  ['How long until we can launch?', 'It depends on the size of the project. Once we understand your requirement we share a realistic plan, and larger systems can go live in parts.'],
  ['Do we own the code?', 'Yes. The code, designs, domain and hosting accounts are all in your name from the start.'],
  ['Can you work with our existing team or system?', 'Yes. We can work alongside your developers, or take over and improve an existing system, including older .NET and MSSQL applications.'],
  ['What happens after launch?', 'We stay available to help with any issues after launch. Many clients keep us on a monthly plan for updates and new features.'],
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Box component="section" sx={{ position: 'relative', bgcolor: c.ink, pb: { xs: 12, md: 18 } }}>
      <Container>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1.4fr' }, gap: { xs: 5, md: 10 }, pt: { xs: 8, md: 12 }, borderTop: `1px solid ${c.line}` }}>
          <Box>
            <SectionLabel sx={{ mb: 2 }}>Questions</SectionLabel>
            <Box component="h2" sx={{ m: 0, fontSize: { xs: 36, md: 52 }, fontWeight: 600, letterSpacing: '-0.055em', lineHeight: 0.95 }}>
              Things people <Em>ask us.</Em>
            </Box>
            <Box sx={{ mt: 3, fontSize: 15, color: c.dust, fontWeight: 300, maxWidth: 320, lineHeight: 1.6 }}>
              Anything else? Call us on <Box component="a" href={TEL} sx={{ color: c.amber, borderBottom: '1px solid rgba(242,166,59,.4)' }}>{PHONE}</Box> or email <Box component="a" href="mailto:hello@cinderwings.com" sx={{ color: c.amber, borderBottom: '1px solid rgba(242,166,59,.4)' }}>hello@cinderwings.com</Box>
            </Box>
          </Box>
          <Reveal>
            {FAQS.map(([q, a], i) => (
              <Accordion key={q} disableGutters elevation={0} expanded={open === i} onChange={() => setOpen(open === i ? -1 : i)}
                sx={{ bgcolor: 'transparent', borderBottom: `1px solid ${c.line}`, '&::before': { display: 'none' }, '&:first-of-type': { borderTop: `1px solid ${c.line}` } }}>
                <AccordionSummary
                  expandIcon={<Box sx={{ width: 36, height: 36, borderRadius: '50%', display: 'grid', placeItems: 'center', border: `1px solid ${open === i ? c.amber : c.lineStrong}`, color: open === i ? c.amber : c.sand, transition: 'all .4s' }}>
                    <svg width="12" height="12" viewBox="0 0 14 14"><path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                  </Box>}
                  sx={{ px: 0, py: 1.5, '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': { transform: 'rotate(45deg)' }, '&:hover .q': { color: c.amber } }}>
                  <Box className="q" sx={{ display: 'flex', gap: 2.5, alignItems: 'baseline', fontSize: { xs: 16, md: 18 }, fontWeight: 500, letterSpacing: '-0.02em', color: open === i ? c.cream : c.sand, transition: 'color .3s', pr: 2 }}>
                    {q}
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 0, pt: 0, pb: 3, pl: { xs: 0, md: 5 } }}>
                  <Box sx={{ fontSize: 16, lineHeight: 1.7, color: c.dust, fontWeight: 300, maxWidth: 600 }}>{a}</Box>
                </AccordionDetails>
              </Accordion>
            ))}
          </Reveal>
        </Box>
      </Container>
    </Box>
  );
}
