import { useState } from 'react';
import { Box } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, SectionLabel, Em } from '../components/ui';
import { Mark } from '../components/Logo';
import { c, fonts, ease } from '../theme';

/* ---------- live mini-visuals, all CSS/SVG ---------- */

const glass = {
  background: 'linear-gradient(160deg, rgba(245,239,230,.09), rgba(245,239,230,.02))',
  border: '1px solid rgba(245,239,230,.10)',
  backdropFilter: 'blur(10px)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,.08)',
};
const bar = (w, o = 0.14) => ({ height: 7, width: w, borderRadius: 4, bgcolor: `rgba(245,239,230,${o})` });

function WebVisual() {
  return (
    <Box sx={{ position: 'absolute', left: { xs: 20, md: 36 }, right: { xs: -40, md: -30 }, top: { xs: 24, md: 36 }, bottom: -20, borderRadius: 3, overflow: 'hidden', ...glass, background: '#191411' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, px: 2, py: 1.3, borderBottom: `1px solid ${c.line}` }}>
        {['#B8351C', '#E0672B', '#F2A63B'].map((x) => <Box key={x} sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: x }} />)}
        <Box sx={{ ml: 2, px: 1.5, py: 0.3, borderRadius: 999, bgcolor: 'rgba(245,239,230,.06)', fontFamily: fonts.mono, fontSize: 10, color: c.dust }}>yourproduct.com</Box>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: '120px 1fr', height: '100%' }}>
        <Box sx={{ borderRight: `1px solid ${c.line}`, p: 2, display: 'flex', flexDirection: 'column', gap: 1.4 }}>
          <Box sx={{ width: 22, height: 22 }}><Mark size={22} stroke="#191411" /></Box>
          {[70, 54, 80, 48, 62].map((w, i) => <Box key={i} sx={bar(w, i === 1 ? 0.4 : 0.12)} />)}
        </Box>
        <Box sx={{ p: 2.5 }}>
          <Box sx={{ height: 92, borderRadius: 2, p: 2, background: `linear-gradient(120deg, ${c.deep}, ${c.ember} 60%, ${c.amber})`, position: 'relative', overflow: 'hidden' }}>
            <Box sx={{ ...bar(140, 0.85), height: 10 }} />
            <Box sx={{ ...bar(90, 0.5), mt: 1.2 }} />
            <Box sx={{ position: 'absolute', right: -20, top: -20, width: 120, height: 120, borderRadius: '50%', border: '1px solid rgba(255,255,255,.3)' }} />
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 1.2, mt: 1.5 }}>
            {[0, 1, 2].map((i) => (
              <Box key={i} sx={{ height: 74, borderRadius: 2, p: 1.5, bgcolor: 'rgba(245,239,230,.04)', border: `1px solid ${c.line}` }}>
                <Box sx={bar(40, 0.3)} /><Box sx={{ mt: 1.2, fontSize: 18, fontWeight: 600, color: c.cream }}>{['98', '1.2s', '4.9'][i]}</Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
      {/* animated pointer */}
      <Box component={motion.div} animate={{ x: [0, 120, 60, 0], y: [0, 40, 110, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        sx={{ position: 'absolute', left: '42%', top: '38%' }}>
        <svg width="18" height="22" viewBox="0 0 18 22"><path d="M1 1l15 9-7 1.5L6 20z" fill={c.cream} stroke={c.ink} strokeWidth="1.2" strokeLinejoin="round" /></svg>
      </Box>
    </Box>
  );
}

function MobileVisual() {
  return (
    <Box sx={{ position: 'absolute', left: '50%', top: { xs: 28, md: 40 }, ml: '-95px', width: 190, height: 380, borderRadius: '34px', p: '7px', background: 'linear-gradient(160deg, #3A2F28, #15110F)', boxShadow: '0 40px 60px -20px rgba(0,0,0,.8), inset 0 1px 0 rgba(255,255,255,.2)', animation: 'float-y 6s ease-in-out infinite' }}>
      <Box sx={{ height: '100%', borderRadius: '28px', overflow: 'hidden', bgcolor: '#14100E', position: 'relative' }}>
        <Box sx={{ position: 'absolute', top: 8, left: '50%', ml: '-30px', width: 60, height: 16, borderRadius: 999, bgcolor: '#000', zIndex: 2 }} />
        <Box sx={{ height: 150, p: 2, pt: 4.5, background: `linear-gradient(160deg, ${c.amber}, ${c.ember} 50%, ${c.crimson})` }}>
          <Box sx={{ fontSize: 9, color: 'rgba(28,12,5,.7)', fontWeight: 500 }}>Total balance</Box>
          <Box sx={{ fontSize: 22, fontWeight: 600, color: '#1C0C05', letterSpacing: '-0.03em' }}>₹2,48,560</Box>
          <Box sx={{ display: 'flex', gap: 0.6, mt: 1.5 }}>
            {['Send', 'Add', 'Pay'].map((x) => <Box key={x} sx={{ flex: 1, py: 0.6, borderRadius: 999, bgcolor: 'rgba(28,12,5,.15)', fontSize: 8, textAlign: 'center', color: '#1C0C05', fontWeight: 600 }}>{x}</Box>)}
          </Box>
        </Box>
        <Box sx={{ p: 1.5, display: 'flex', flexDirection: 'column', gap: 1 }}>
          {[['Groceries', '−₹1,240'], ['Salary', '+₹86,000'], ['Electricity', '−₹2,310'], ['Coffee', '−₹220']].map(([a, b], i) => (
            <Box key={a} sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1, borderRadius: 2, bgcolor: 'rgba(245,239,230,.04)' }}>
              <Box sx={{ width: 20, height: 20, borderRadius: '50%', bgcolor: ['#B8351C', '#F2A63B', '#E0672B', '#962614'][i], opacity: 0.85 }} />
              <Box sx={{ flex: 1, fontSize: 9, color: c.sand }}>{a}</Box>
              <Box sx={{ fontSize: 9, color: b.startsWith('+') ? c.amber : c.dust, fontWeight: 500 }}>{b}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function DesignVisual() {
  return (
    <Box sx={{ position: 'absolute', inset: 0, p: { xs: 2.5, md: 3.5 } }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 2 }}>
        <Box sx={{ fontSize: 96, fontWeight: 600, letterSpacing: '-0.05em', lineHeight: 0.8, color: c.cream }}>Aa</Box>
        <Box sx={{ pb: 1, fontFamily: fonts.mono, fontSize: 10, lineHeight: 1.7, color: c.dust }}>Schibsted Grotesk<br />400 to 700</Box>
      </Box>
      <Box sx={{ display: 'flex', mt: 3, borderRadius: 2, overflow: 'hidden', height: 44, boxShadow: '0 12px 24px -12px rgba(0,0,0,.8)' }}>
        {[c.deep, c.crimson, c.ember, c.flame, c.amber, c.paper].map((x) => (
          <Box key={x} sx={{ flex: 1, bgcolor: x, transition: 'flex .5s cubic-bezier(.22,1,.36,1)', '&:hover': { flex: 2.2 } }} />
        ))}
      </Box>
      <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', mt: 2.5 }}>
        <Box sx={{ width: 40, height: 22, borderRadius: 999, p: '3px', background: `linear-gradient(180deg, ${c.amber}, ${c.ember})` }}>
          <Box component={motion.div} animate={{ x: [0, 18, 18, 0, 0] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.2, 0.5, 0.7, 1] }} sx={{ width: 16, height: 16, borderRadius: '50%', bgcolor: '#fff' }} />
        </Box>
        <Box sx={{ flex: 1, height: 4, borderRadius: 4, bgcolor: 'rgba(245,239,230,.1)', position: 'relative' }}>
          <Box sx={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '62%', borderRadius: 4, background: `linear-gradient(90deg, ${c.crimson}, ${c.amber})` }} />
          <Box sx={{ position: 'absolute', left: '62%', top: '50%', width: 14, height: 14, mt: '-7px', ml: '-7px', borderRadius: '50%', bgcolor: c.cream, boxShadow: '0 2px 8px rgba(0,0,0,.5)' }} />
        </Box>
      </Box>
    </Box>
  );
}

function DataVisual() {
  const bars = [42, 58, 50, 72, 64, 86, 78, 94, 88, 100, 92, 110];
  return (
    <Box sx={{ position: 'absolute', inset: { xs: 20, md: 32 }, display: 'flex', flexDirection: 'column', gap: 2, p: { xs: 2, md: 2.5 }, borderRadius: 3, bgcolor: '#191411', border: `1px solid ${c.line}`, boxShadow: 'inset 0 1px 0 rgba(255,255,255,.05)' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ fontSize: 13, fontWeight: 500, color: c.cream }}>Business overview</Box>
        <Box sx={{ display: 'flex', gap: 0.6 }}>
          {['Week', 'Month', 'Year'].map((t, i) => <Box key={t} sx={{ px: 1.2, py: 0.3, borderRadius: 999, fontSize: 10, color: i === 1 ? '#1C0C05' : c.dust, bgcolor: i === 1 ? c.amber : 'rgba(245,239,230,.05)' }}>{t}</Box>)}
        </Box>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.2 }}>
        {[['Sales', '+24%'], ['Orders', '+12%'], ['Stock alerts', '3']].map(([a, d], i) => (
          <Box key={a} sx={{ p: 1.3, borderRadius: 2, bgcolor: 'rgba(245,239,230,.04)', border: `1px solid ${c.line}` }}>
            <Box sx={{ fontSize: 10, color: c.dust, fontFamily: fonts.mono, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{a}</Box>
            <Box sx={{ mt: 0.5, fontSize: 20, fontWeight: 600, letterSpacing: '-0.03em', color: i === 2 ? c.flame : c.cream }}>{d}</Box>
          </Box>
        ))}
      </Box>
      <Box sx={{ flex: 1, minHeight: 120, display: 'flex', alignItems: 'flex-end', gap: { xs: 0.6, md: 1 }, borderBottom: `1px solid ${c.line}` }}>
        {bars.map((h, i) => (
          <Box key={i} component={motion.div} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.15 + i * 0.05, ease }}
            sx={{ flex: 1, height: `${(h / 110) * 100}%`, transformOrigin: 'bottom', borderRadius: '5px 5px 1px 1px', background: i === bars.length - 3 ? `linear-gradient(180deg, ${c.amber}, ${c.ember})` : 'linear-gradient(180deg, rgba(245,239,230,.22), rgba(245,239,230,.05))', boxShadow: i === bars.length - 3 ? '0 0 24px rgba(242,166,59,.45)' : 'none' }} />
        ))}
      </Box>
    </Box>
  );
}

/* ---------- list + live preview ---------- */

const SERVICES = [
  { title: 'Websites', desc: 'Company sites and landing pages that load fast, look right on every phone and are easy for your team to update.', Visual: WebVisual },
  { title: 'Web apps & online stores', desc: 'Customer portals, booking systems and shops with carts, payments and order tracking. Kiran Book Center is one of these.', Visual: WebVisual },
  { title: 'Mobile apps', desc: 'Android and iOS apps for your customers or your field staff, built from one codebase so they stay in sync.', Visual: MobileVisual },
  { title: 'Admin panels & business systems', desc: 'The back office: stock, billing, GST invoices, reports and staff logins. Usually where the real time savings are.', Visual: DataVisual },
  { title: 'UI and UX design', desc: 'Screens, flows and a small design system, reviewed with you before we write code.', Visual: DesignVisual },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const V = SERVICES[active].Visual;
  return (
    <Box id="services" component="section" sx={{ position: 'relative', bgcolor: c.paper, color: c.text, pb: { xs: 10, md: 14 }, zIndex: 3 }}>
      <Container>
        <Box sx={{ pt: { xs: 4, md: 6 }, borderTop: `1px solid ${c.rule}`, mb: { xs: 5, md: 7 }, maxWidth: 760 }}>
          <SectionLabel light sx={{ mb: 2 }}>What we do</SectionLabel>
          <Box component="h2" sx={{ m: 0, fontSize: { xs: 34, sm: 42, md: 50 }, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.05 }}>
            We build the whole thing, <Em light>front to back.</Em>
          </Box>
          <Box component="p" sx={{ m: 0, mt: 2, fontSize: 17, lineHeight: 1.65, color: c.text2, maxWidth: 560 }}>
            The same small team designs it, codes it and keeps it running. You talk to the people doing the work.
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1.05fr' }, gap: { xs: 4, md: 8 }, alignItems: 'start' }}>
          {/* list */}
          <Box sx={{ borderTop: `1px solid ${c.rule}` }}>
            {SERVICES.map((sv, i) => {
              const on = i === active;
              return (
                <Box key={sv.title} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}
                  sx={{ py: { xs: 2.5, md: 3 }, borderBottom: `1px solid ${c.rule}`, cursor: 'pointer' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ fontSize: { xs: 22, md: 26 }, fontWeight: 600, letterSpacing: '-0.03em', color: on ? c.text : c.text3, transition: 'color .3s' }}>{sv.title}</Box>
                    <Box sx={{ width: 10, height: 10, flexShrink: 0, borderRadius: '50%', bgcolor: on ? c.ember : 'transparent', border: `1px solid ${on ? c.ember : c.rule}`, transition: 'all .3s' }} />
                  </Box>
                  <Box sx={{ display: 'grid', gridTemplateRows: on ? '1fr' : '0fr', transition: 'grid-template-rows .45s cubic-bezier(.22,1,.36,1)' }}>
                    <Box sx={{ overflow: 'hidden' }}>
                      <Box sx={{ pt: 1.2, fontSize: 15.5, lineHeight: 1.65, color: c.text2, maxWidth: 480 }}>{sv.desc}</Box>
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* preview */}
          <Box sx={{ position: { md: 'sticky' }, top: { md: 110 } }}>
            <Box sx={{ position: 'relative', height: { xs: 380, md: 500 }, borderRadius: 3, overflow: 'hidden', bgcolor: c.ink, boxShadow: '0 30px 60px -30px rgba(40,20,10,.5)' }}>
              <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: 'radial-gradient(80% 70% at 70% 0%, rgba(184,53,28,.25), transparent 70%)' }} />
              <AnimatePresence mode="wait">
                <Box key={active} component={motion.div} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease }} sx={{ position: 'absolute', inset: 0 }}>
                  <V />
                </Box>
              </AnimatePresence>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
