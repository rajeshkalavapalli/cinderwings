import { useEffect, useState } from 'react';
import { Box, ButtonBase, Dialog } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { Lockup } from '../components/Logo';
import { EmberButton, scrollTo } from '../components/ui';
import { c, fonts, ease } from '../theme';

const LINKS = [
  ['01', 'Clients', '#clients'],
  ['02', 'Studio', '#studio'],
  ['03', 'Services', '#services'],
  ['04', 'Work', '#work'],
  ['05', 'Process', '#process'],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (hash) => (e) => { setOpen(false); setTimeout(() => scrollTo(hash)(), 250); e.preventDefault(); };

  return (
    <>
      <Box
        component={motion.header}
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.8, ease }}
        sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, px: { xs: 1.5, md: 3 }, pt: { xs: 1.5, md: 2 } }}
      >
        <Box
          sx={{
            mx: 'auto',
            maxWidth: scrolled ? 1180 : 1440,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            px: { xs: 2, md: 3 }, py: scrolled ? 1.2 : 1.8,
            borderRadius: 999,
            border: `1px solid ${scrolled ? 'rgba(245,239,230,.12)' : 'rgba(245,239,230,.06)'}`,
            background: scrolled ? 'linear-gradient(180deg, rgba(29,24,20,.82), rgba(15,13,12,.74))' : 'linear-gradient(180deg, rgba(29,24,20,.25), rgba(15,13,12,.15))',
            backdropFilter: 'blur(18px) saturate(140%)',
            boxShadow: scrolled ? 'inset 0 1px 0 rgba(255,255,255,.08), 0 20px 50px -20px rgba(0,0,0,.8)' : 'inset 0 1px 0 rgba(255,255,255,.05)',
            transition: 'all .7s cubic-bezier(.22,1,.36,1)',
          }}
        >
          <Lockup size={scrolled ? 30 : 34} onClick={scrollTo('#top')} />

          <Box component="nav" sx={{ display: { xs: 'none', md: 'flex' }, gap: 4.5 }}>
            {LINKS.map(([n, label, href]) => (
              <Box
                key={href}
                component="a"
                href={href}
                onClick={scrollTo(href)}
                sx={{
                  position: 'relative', display: 'flex', alignItems: 'baseline', gap: 0.8, fontSize: 14, color: c.sand,
                  transition: 'color .4s',
                  '& .n': { fontFamily: fonts.mono, fontSize: 10, color: c.mute, transition: 'color .4s' },
                  '&::after': { content: '""', position: 'absolute', left: 0, right: 0, bottom: -6, height: '1px', background: c.amber, transform: 'scaleX(0)', transformOrigin: 'right', transition: 'transform .6s cubic-bezier(.22,1,.36,1)' },
                  '&:hover': { color: c.cream },
                  '&:hover .n': { color: c.amber },
                  '&:hover::after': { transform: 'scaleX(1)', transformOrigin: 'left' },
                }}
              >
                {label}
              </Box>
            ))}
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <EmberButton href="#contact">Let’s talk</EmberButton>
          </Box>

          <ButtonBase
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            sx={{ display: { xs: 'flex', md: 'none' }, width: 44, height: 44, borderRadius: 999, border: `1px solid ${c.lineStrong}`, flexDirection: 'column', gap: '5px' }}
          >
            <Box sx={{ width: 16, height: '1.5px', bgcolor: c.cream }} />
            <Box sx={{ width: 10, height: '1.5px', bgcolor: c.amber, ml: '6px' }} />
          </ButtonBase>
        </Box>
      </Box>

      <Dialog fullScreen open={open} onClose={() => setOpen(false)} slotProps={{ paper: { sx: { bgcolor: c.ink, backgroundImage: `radial-gradient(80% 50% at 50% 110%, rgba(224,103,43,.28), transparent 70%)` } } }}>
        <Box sx={{ p: 2.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Lockup size={30} onClick={go('#top')} />
          <ButtonBase onClick={() => setOpen(false)} aria-label="Close menu" sx={{ width: 44, height: 44, borderRadius: 999, border: `1px solid ${c.lineStrong}`, fontSize: 22, color: c.cream }}>×</ButtonBase>
        </Box>
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', px: 3, gap: 1 }}>
          <AnimatePresence>
            {open && [...LINKS, ['06', 'Contact', '#contact']].map(([n, label, href], i) => (
              <Box
                key={href}
                component={motion.a}
                href={href}
                onClick={go(href)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.8, ease }}
                sx={{ display: 'flex', alignItems: 'baseline', gap: 2, py: 1.2, borderBottom: `1px solid ${c.line}` }}
              >
                                <Box component="span" sx={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.1, color: c.cream }}>{label}</Box>
              </Box>
            ))}
          </AnimatePresence>
        </Box>
        <Box sx={{ p: 3, fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 22, color: c.dust }}>We build. You grow.</Box>
      </Dialog>
    </>
  );
}
