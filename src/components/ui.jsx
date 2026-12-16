import { Box, ButtonBase } from '@mui/material';
import { motion } from 'framer-motion';
import { c, fonts, ease } from '../theme';

export const PHONE = '+91 90308 08231';
export const TEL = 'tel:+919030808231';
export const WHATSAPP = 'https://wa.me/919030808231';
export const ADDRESS = ['Kasipeta, Opposite RVM High School', 'Venkatagiri, Tirupati District', 'Andhra Pradesh, India'];
const PIN = '13.955681,79.579939';
export const MAP_EMBED = `https://maps.google.com/maps?q=${PIN}&z=16&output=embed`;
export const MAP_LINK = `https://www.google.com/maps/dir/?api=1&destination=${PIN}`;

export const openContact = () => window.dispatchEvent(new CustomEvent('cw:contact'));

export const scrollTo = (hash) => (e) => {
  if (e) e.preventDefault();
  if (hash === '#contact') return openContact();
  const target = hash === '#top' ? 0 : document.querySelector(hash);
  if (window.__lenis) window.__lenis.scrollTo(target, { offset: -20, duration: 1.4 });
  else if (target === 0) window.scrollTo({ top: 0, behavior: 'smooth' });
  else target?.scrollIntoView({ behavior: 'smooth' });
};

export function Arrow({ size = 14, rotate = -45 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" style={{ transform: `rotate(${rotate}deg)`, transition: 'transform .5s cubic-bezier(.22,1,.36,1)' }}>
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Glossy ember pill: layered gradient, inner highlight and a sheen on hover */
export function EmberButton({ children, href = '#contact', onClick, type, size = 'md', sx }) {
  const pad = size === 'lg' ? { px: 3.5, py: 2, fontSize: 16 } : { px: 2.6, py: 1.3, fontSize: 14 };
  return (
    <ButtonBase
      component={href && !type ? 'a' : 'button'}
      href={!type ? href : undefined}
      type={type}
      onClick={onClick ?? (href && !type ? scrollTo(href) : undefined)}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        isolation: 'isolate',
        gap: 1.2,
        borderRadius: 999,
        fontFamily: fonts.sans,
        fontWeight: 500,
        color: '#1C0C05',
        background: `linear-gradient(180deg, #F7BE63 0%, ${c.amber} 22%, ${c.ember} 68%, ${c.crimson} 100%)`,
        boxShadow: `inset 0 1px 0 rgba(255,240,215,.7), inset 0 -3px 8px rgba(110,25,8,.45), 0 1px 0 rgba(0,0,0,.4), 0 14px 34px -12px rgba(224,103,43,.75)`,
        transition: 'transform .5s cubic-bezier(.22,1,.36,1), box-shadow .5s',
        '&::before': {
          content: '""', position: 'absolute', inset: '1px 1px 50% 1px', borderRadius: '999px 999px 40% 40%',
          background: 'linear-gradient(180deg, rgba(255,255,255,.42), rgba(255,255,255,0))', zIndex: -1,
        },
        '&::after': {
          content: '""', position: 'absolute', top: 0, bottom: 0, width: '40%', left: '-60%',
          background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.55), transparent)', transform: 'skewX(-20deg)',
          transition: 'left .9s cubic-bezier(.22,1,.36,1)',
        },
        '&:hover': { transform: 'translateY(-2px)', boxShadow: `inset 0 1px 0 rgba(255,240,215,.7), inset 0 -3px 8px rgba(110,25,8,.45), 0 1px 0 rgba(0,0,0,.4), 0 22px 44px -12px rgba(224,103,43,.9)` },
        '&:hover::after': { left: '130%' },
        '&:hover svg': { transform: 'rotate(0deg)' },
        ...pad,
        ...sx,
      }}
    >
      {children}
      <Arrow />
    </ButtonBase>
  );
}

export function GhostButton({ children, href, sx }) {
  return (
    <ButtonBase
      component="a"
      href={href}
      onClick={href?.startsWith('#') ? scrollTo(href) : undefined}
      sx={{
        gap: 1.2, px: 2.6, py: 1.3, borderRadius: 999, fontFamily: fonts.sans, fontWeight: 400, fontSize: 14, color: c.cream,
        border: `1px solid ${c.lineStrong}`,
        background: 'linear-gradient(180deg, rgba(245,239,230,.06), rgba(245,239,230,.01))',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,.08)',
        transition: 'all .5s cubic-bezier(.22,1,.36,1)',
        '&:hover': { borderColor: 'rgba(242,166,59,.5)', color: c.amber },
        '&:hover svg': { transform: 'rotate(0deg)' },
        ...sx,
      }}
    >
      {children}
      <Arrow />
    </ButtonBase>
  );
}

/* Small section heading above each title */
export function SectionLabel({ children, light = false, sx }) {
  return (
    <Box sx={{ fontSize: 15, fontWeight: 500, color: light ? c.crimson : c.amber, ...sx }}>
      {children}
    </Box>
  );
}

/* Accent words inside headlines: plain ember colour */
export function Em({ children, light = false, sx }) {
  return (
    <Box component="span" sx={{ color: light ? c.crimson : c.amber, ...sx, fontSize: undefined }}>
      {children}
    </Box>
  );
}

/* Fade + rise when scrolled into view */
export function Reveal({ children, delay = 0, y = 28, sx, as = 'div' }) {
  const M = motion[as] ?? motion.div;
  return (
    <Box
      component={M}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1, delay, ease }}
      sx={sx}
    >
      {children}
    </Box>
  );
}

/* Line-by-line masked headline reveal */
export function MaskLines({ lines, delay = 0, stagger = 0.09, inView = true, sx }) {
  const props = inView
    ? { initial: 'hide', whileInView: 'show', viewport: { once: true, margin: '-8% 0px' } }
    : { initial: 'hide', animate: 'show' };
  return (
    <Box component={motion.span} {...props} sx={{ display: 'block', ...sx }}>
      {lines.map((line, i) => (
        <Box key={i} component="span" sx={{ display: 'block', overflow: 'hidden', pb: '0.08em', mb: '-0.08em' }}>
          <Box
            component={motion.span}
            sx={{ display: 'block' }}
            variants={{ hide: { y: '110%' }, show: { y: '0%', transition: { duration: 1.1, delay: delay + i * stagger, ease } } }}
          >
            {line}
          </Box>
        </Box>
      ))}
    </Box>
  );
}

export const Container = ({ children, sx }) => (
  <Box sx={{ width: '100%', maxWidth: 1440, mx: 'auto', px: { xs: 2.5, sm: 4, md: 6, lg: 8 }, ...sx }}>{children}</Box>
);
