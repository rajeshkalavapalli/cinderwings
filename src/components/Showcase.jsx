import { useEffect, useState } from 'react';
import { Box, ButtonBase } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { c, fonts, ease } from '../theme';

export const SHOWCASE = [
  { key: 'kiran', name: 'Kiran Book Center', what: 'Online bookstore + admin', url: 'kiranbookcenter.com' },
  { key: 'pharmalyx', name: 'Pharmalyx', what: 'Pharma field-force software', url: 'pharmalyx.in' },
  { key: 'fdsc', name: 'FDSC', what: 'Education website + admin', url: 'fdscedu.com' },
  { key: 'navajeevan', name: 'Navajeevan', what: 'NGO website + donations', url: 'navajeevanngo.in' },
];

/* A browser window that cycles through the software we've built, with tabs you can click. */
export default function Showcase({ interval = 4200 }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setI((v) => (v + 1) % SHOWCASE.length), interval);
    return () => clearTimeout(id);
  }, [i, paused, interval]);
  const p = SHOWCASE[i];

  return (
    <Box onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} sx={{ position: 'relative' }}>
      {/* window */}
      <Box sx={{
        position: 'relative', borderRadius: 3, overflow: 'hidden', bgcolor: '#17120F',
        border: '1px solid rgba(245,239,230,.12)',
        boxShadow: '0 1px 0 rgba(255,255,255,.08) inset, 0 50px 100px -40px rgba(0,0,0,.95), 0 0 0 8px rgba(245,239,230,.025)',
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1.6, height: 38, borderBottom: '1px solid rgba(245,239,230,.08)', background: 'linear-gradient(180deg, #221B17, #1A1512)' }}>
          {['#B8351C', '#E0672B', '#F2A63B'].map((x) => <Box key={x} sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: x, opacity: 0.9 }} />)}
          <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, px: 1.6, py: 0.35, minWidth: 200, justifyContent: 'center', borderRadius: 999, bgcolor: 'rgba(245,239,230,.06)', fontFamily: fonts.mono, fontSize: 10.5, color: c.dust }}>
              <svg width="9" height="10" viewBox="0 0 10 12"><rect x="1" y="5" width="8" height="6" rx="1.5" fill="none" stroke="currentColor" /><path d="M3 5V3.5a2 2 0 014 0V5" fill="none" stroke="currentColor" /></svg>
              <AnimatePresence mode="wait"><motion.span key={p.url} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>{p.url}</motion.span></AnimatePresence>
            </Box>
          </Box>
          <Box sx={{ width: 45 }} />
        </Box>
        <Box sx={{ position: 'relative', aspectRatio: '16 / 10' }}>
          <AnimatePresence initial={false}>
            <Box key={p.key} component={motion.div} initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease }} sx={{ position: 'absolute', inset: 0 }}>
              <Box component="img" src={`/work/${p.key}-desktop.webp`} alt={`${p.name} website built by Cinderwings`} sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
            </Box>
          </AnimatePresence>
        </Box>
      </Box>

      {/* caption + tabs */}
      <Box sx={{ mt: 2.5, display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' }, gap: 1 }}>
        {SHOWCASE.map((s, k) => {
          const on = k === i;
          return (
            <ButtonBase key={s.key} onClick={() => setI(k)} sx={{ display: 'block', textAlign: 'left', p: 1.4, borderRadius: 2, border: `1px solid ${on ? 'rgba(242,166,59,.35)' : 'rgba(245,239,230,.07)'}`, background: on ? 'rgba(242,166,59,.06)' : 'transparent', transition: 'all .4s', '&:hover': { borderColor: 'rgba(242,166,59,.35)' } }}>
              <Box sx={{ height: 2, borderRadius: 2, bgcolor: 'rgba(245,239,230,.08)', overflow: 'hidden', mb: 1.2 }}>
                {on && <Box key={i + String(paused)} component={motion.div} initial={{ width: '0%' }} animate={{ width: paused ? '100%' : '100%' }} transition={{ duration: paused ? 0 : interval / 1000, ease: 'linear' }} sx={{ height: '100%', background: `linear-gradient(90deg, ${c.ember}, ${c.amber})` }} />}
              </Box>
              <Box sx={{ fontSize: 13, fontWeight: 500, color: on ? c.cream : c.dust, transition: 'color .3s' }}>{s.name}</Box>
              <Box sx={{ fontSize: 11.5, color: c.mute, mt: 0.2 }}>{s.what}</Box>
            </ButtonBase>
          );
        })}
      </Box>
    </Box>
  );
}
