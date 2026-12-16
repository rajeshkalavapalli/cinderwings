import { Box } from '@mui/material';
import { c, fonts } from '../theme';

/* Real screenshot of a client site: a browser window with the phone version overlapping it. */
export default function SiteShot({ name, domain, alt, phone = true, lift = true }) {
  return (
    <Box sx={{ position: 'relative', pr: phone ? { xs: '12%', md: '10%' } : 0, pb: phone ? { xs: '8%', md: '6%' } : 0 }}>
      <Box sx={{
        position: 'relative', borderRadius: 3, overflow: 'hidden', bgcolor: '#17120F',
        border: '1px solid rgba(245,239,230,.12)',
        boxShadow: lift ? 'inset 0 1px 0 rgba(255,255,255,.08), 0 50px 100px -40px rgba(0,0,0,.95)' : 'none',
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, px: 1.6, height: 34, borderBottom: '1px solid rgba(245,239,230,.08)', background: 'linear-gradient(180deg, #221B17, #1A1512)' }}>
          {['#B8351C', '#E0672B', '#F2A63B'].map((x) => <Box key={x} sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: x, opacity: 0.85 }} />)}
          <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, px: 1.6, py: 0.3, borderRadius: 999, bgcolor: 'rgba(245,239,230,.06)', fontFamily: fonts.mono, fontSize: 10.5, color: c.dust }}>
              <svg width="9" height="10" viewBox="0 0 10 12"><rect x="1" y="5" width="8" height="6" rx="1.5" fill="none" stroke="currentColor" /><path d="M3 5V3.5a2 2 0 014 0V5" fill="none" stroke="currentColor" /></svg>
              {domain}
            </Box>
          </Box>
          <Box sx={{ width: 40 }} />
        </Box>
        <Box component="img" src={`/work/${name}-desktop.webp`} alt={alt} loading="lazy"
          sx={{ display: 'block', width: '100%', aspectRatio: '16 / 10', objectFit: 'cover', objectPosition: 'top' }} />
      </Box>

      {phone && (
        <Box sx={{
          position: 'absolute', right: 0, bottom: 0, width: { xs: '28%', md: '24%' }, p: '5px', borderRadius: { xs: 3, md: 4 },
          bgcolor: '#0B0908', border: '1px solid rgba(245,239,230,.16)',
          boxShadow: '0 30px 60px -20px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.1)',
        }}>
          <Box component="img" src={`/work/${name}-mobile.webp`} alt={`${alt}, phone view`} loading="lazy"
            sx={{ display: 'block', width: '100%', aspectRatio: '390 / 760', objectFit: 'cover', objectPosition: 'top', borderRadius: { xs: 2, md: 3 } }} />
        </Box>
      )}
    </Box>
  );
}
