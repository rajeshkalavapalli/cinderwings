import { useEffect, useState } from 'react';
import { Box, Drawer, InputBase, ButtonBase } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { EmberButton, PHONE, TEL } from './ui';
import { Mark } from './Logo';
import { c, fonts, ease } from '../theme';

/* simple line icons for each service */
const I = {
  web: <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18M12 3a9 9 0 110 18 9 9 0 010-18z" />,
  app: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 4v5" /></>,
  mobile: <><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></>,
  store: <><path d="M5 8h14l-1.2 12H6.2L5 8z" /><path d="M9 8a3 3 0 016 0" /></>,
  system: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  unsure: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2.2M12 17h.01" /></>,
};
const TYPES = [
  ['web', 'Website'], ['store', 'Online store'], ['app', 'Web app / SaaS'],
  ['mobile', 'Mobile app'], ['system', 'Admin / business system'], ['unsure', 'Not sure yet'],
];

const Icon = ({ k }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{I[k]}</svg>
);

function Step({ n, title, hint, children }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '24px 1fr' }, gap: { xs: 1.5, sm: 0 } }}>
      <Box sx={{ display: { xs: 'none', sm: 'block' }, width: 8, height: 8, mt: '7px', borderRadius: '50%', bgcolor: c.amber, boxShadow: `0 0 10px ${c.ember}` }} />
      <Box>
        <Box sx={{ fontSize: 16, fontWeight: 500, color: c.cream, letterSpacing: '-0.01em' }}>{title}</Box>
        {hint && <Box sx={{ fontSize: 13, color: c.mute, mt: 0.4 }}>{hint}</Box>}
        <Box sx={{ mt: 2 }}>{children}</Box>
      </Box>
    </Box>
  );
}

function Field({ label, required, optional, multiline, ...props }) {
  return (
    <Box component="label" sx={{ display: 'block' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: c.dust, mb: 0.8 }}>
        <span>{label}{required && <Box component="span" sx={{ color: c.amber }}> *</Box>}</span>
        {optional && <Box component="span" sx={{ color: c.mute }}>Optional</Box>}
      </Box>
      <InputBase
        fullWidth required={required} multiline={multiline} minRows={multiline ? 4 : undefined} {...props}
        sx={{
          px: 1.8, py: multiline ? 1.5 : 1.25, borderRadius: 2.5, fontFamily: fonts.sans, fontSize: 15, color: c.cream,
          bgcolor: 'rgba(245,239,230,.035)', border: '1px solid rgba(245,239,230,.10)',
          transition: 'border-color .25s, box-shadow .25s, background .25s',
          '&:hover': { borderColor: 'rgba(245,239,230,.2)' },
          '&.Mui-focused': { borderColor: 'rgba(242,166,59,.7)', bgcolor: 'rgba(242,166,59,.04)', boxShadow: '0 0 0 4px rgba(242,166,59,.10)' },
          '& input::placeholder, & textarea::placeholder': { color: c.mute, opacity: 1 },
        }}
      />
    </Box>
  );
}

/* Slide-in project brief. Opened from any "Start a project" / "Let's talk" button. UI only for now. */
export default function ContactDrawer() {
  const [open, setOpen] = useState(false);
  const [types, setTypes] = useState(['web']);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const h = () => { setSent(false); setOpen(true); };
    window.addEventListener('cw:contact', h);
    return () => window.removeEventListener('cw:contact', h);
  }, []);
  useEffect(() => { open ? window.__lenis?.stop() : window.__lenis?.start(); }, [open]);

  const toggle = (k) => setTypes((v) => (v.includes(k) ? v.filter((x) => x !== k) : [...v, k]));
  const submit = (e) => { e.preventDefault(); setSent(true); /* TODO: POST to the Node.js API */ };

  return (
    <Drawer anchor="right" open={open} onClose={() => setOpen(false)}
      slotProps={{ backdrop: { sx: { background: 'rgba(8,6,5,.65)', backdropFilter: 'blur(8px)' } }, paper: { 'data-lenis-prevent': true, sx: {
        width: { xs: '100%', sm: 640 }, bgcolor: '#120E0C', backgroundImage: 'none', '--Paper-overlay': 'none', color: c.cream, display: 'flex', flexDirection: 'column',
        borderLeft: '1px solid rgba(245,239,230,.08)', boxShadow: '-40px 0 100px -20px rgba(0,0,0,.85)',
      } } }}>

      {/* header */}
      <Box sx={{ position: 'relative', overflow: 'hidden', px: { xs: 3, sm: 5 }, pt: { xs: 3, sm: 4 }, pb: { xs: 3, sm: 4 }, borderBottom: '1px solid rgba(245,239,230,.07)', background: 'radial-gradient(90% 140% at 100% 0%, rgba(224,103,43,.22), transparent 60%), linear-gradient(180deg, #1C1613, #120E0C)' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
            <Mark size={26} stroke="#1C1613" />
            <Box sx={{ fontSize: 14, fontWeight: 500, color: c.dust }}>Start a project</Box>
          </Box>
          <ButtonBase onClick={() => setOpen(false)} aria-label="Close" sx={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid rgba(245,239,230,.14)', color: c.sand, transition: 'all .3s', '&:hover': { borderColor: c.amber, color: c.amber, transform: 'rotate(90deg)' } }}>
            <svg width="12" height="12" viewBox="0 0 12 12"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          </ButtonBase>
        </Box>
        {!sent && (
          <>
            <Box sx={{ mt: { xs: 3, sm: 4 }, fontSize: { xs: 30, sm: 36 }, fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.08 }}>
              Tell us what you’re <Box component="span" sx={{ color: c.amber }}>building.</Box>
            </Box>
            <Box sx={{ mt: 1.2, fontSize: 14.5, color: c.dust, fontWeight: 300, lineHeight: 1.6, maxWidth: 440 }}>
              Share a few details and we’ll get back to you soon.
            </Box>
            <Box sx={{ mt: 2.5, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {['First call is free', 'NDA if you need one'].map((t) => (
                <Box key={t} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.8, px: 1.3, py: 0.5, borderRadius: 999, fontSize: 12, color: c.sand, bgcolor: 'rgba(245,239,230,.05)', border: '1px solid rgba(245,239,230,.08)' }}>
                  <svg width="10" height="10" viewBox="0 0 12 12"><path d="M2 6.3l2.5 2.5L10 3.3" stroke={c.amber} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>{t}
                </Box>
              ))}
            </Box>
          </>
        )}
      </Box>

      <AnimatePresence mode="wait">
        {sent ? (
          <Box key="ok" component={motion.div} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}
            sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 2.5, px: 4 }}>
            <Box sx={{ position: 'relative' }}>
              <Box sx={{ position: 'absolute', inset: '-40%', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(242,140,51,.3), transparent)' }} />
              <Mark size={96} stroke="#120E0C" animate glow />
            </Box>
            <Box sx={{ mt: 1, fontSize: 32, fontWeight: 600, letterSpacing: '-0.04em' }}>
              Thanks, we’ve got it.
            </Box>
            <Box sx={{ color: c.dust, maxWidth: 340, lineHeight: 1.65, fontWeight: 300 }}>We’ll read it and get back to you soon.</Box>
            <ButtonBase onClick={() => setOpen(false)} sx={{ mt: 1, px: 2.5, py: 1.1, borderRadius: 999, fontSize: 14, color: c.cream, border: '1px solid rgba(245,239,230,.16)', '&:hover': { borderColor: c.amber, color: c.amber } }}>Back to the site</ButtonBase>
          </Box>
        ) : (
          <Box key="form" component={motion.form} onSubmit={submit} exit={{ opacity: 0 }} sx={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
            <Box sx={{ flex: 1, overflowY: 'auto', px: { xs: 3, sm: 5 }, py: { xs: 3.5, sm: 4.5 }, display: 'flex', flexDirection: 'column', gap: 4.5 }}>
              <Step n="01" title="What do you need?" hint="Pick all that apply.">
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, 1fr)' }, gap: 1.2 }}>
                  {TYPES.map(([k, label]) => {
                    const on = types.includes(k);
                    return (
                      <ButtonBase key={k} type="button" onClick={() => toggle(k)} aria-pressed={on} sx={{
                        position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 1.4, textAlign: 'left',
                        p: 1.6, borderRadius: 2.5, minHeight: 92,
                        color: on ? c.amber : c.dust,
                        bgcolor: on ? 'rgba(242,166,59,.07)' : 'rgba(245,239,230,.025)',
                        border: `1px solid ${on ? 'rgba(242,166,59,.55)' : 'rgba(245,239,230,.09)'}`,
                        boxShadow: on ? 'inset 0 1px 0 rgba(255,255,255,.06), 0 10px 30px -15px rgba(224,103,43,.6)' : 'none',
                        transition: 'all .25s', '&:hover': { borderColor: on ? 'rgba(242,166,59,.7)' : 'rgba(245,239,230,.22)' },
                      }}>
                        <Icon k={k} />
                        <Box sx={{ fontSize: 13.5, fontWeight: 500, color: on ? c.cream : c.sand, lineHeight: 1.3 }}>{label}</Box>
                        <Box sx={{ position: 'absolute', top: 10, right: 10, width: 16, height: 16, borderRadius: '50%', display: 'grid', placeItems: 'center', border: `1px solid ${on ? c.amber : 'rgba(245,239,230,.18)'}`, bgcolor: on ? c.amber : 'transparent', transition: 'all .25s' }}>
                          {on && <svg width="9" height="9" viewBox="0 0 12 12"><path d="M2 6.3l2.5 2.5L10 3.3" stroke="#1C0C05" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                        </Box>
                      </ButtonBase>
                    );
                  })}
                </Box>
              </Step>

              <Step n="02" title="About you">
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                  <Field label="Full name" required placeholder="Your name" name="name" />
                  <Field label="Email" required type="email" placeholder="you@company.com" name="email" />
                  <Box sx={{ gridColumn: { sm: '1 / -1' } }}><Field label="Company" optional placeholder="Company or organisation" name="company" /></Box>
                </Box>
              </Step>

              <Step n="03" title="Your project" hint="A few lines is enough: what it should do, who will use it, and any deadline.">
                <Field label="Project details" required multiline placeholder="e.g. We need an online store with an admin panel to manage stock and orders…" name="message" />
              </Step>
            </Box>

            {/* sticky footer */}
            <Box sx={{ px: { xs: 3, sm: 5 }, py: 2.5, borderTop: '1px solid rgba(245,239,230,.07)', background: '#120E0C', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: 12.5, color: c.mute }}>
                Prefer to talk? <Box component="a" href={TEL} sx={{ color: c.cream, '&:hover': { color: c.amber } }}>{PHONE}</Box>
              </Box>
              <EmberButton type="submit" size="lg">Send enquiry</EmberButton>
            </Box>
          </Box>
        )}
      </AnimatePresence>
    </Drawer>
  );
}
