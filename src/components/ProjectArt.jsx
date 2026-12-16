import { Box } from '@mui/material';
import { motion } from 'framer-motion';

/* Illustrated previews of our real projects, each in that client's own brand colours. */

const glass = (tint = 'rgba(255,255,255,.07)') => ({
  background: `linear-gradient(160deg, ${tint}, rgba(255,255,255,.02))`,
  border: '1px solid rgba(255,255,255,.12)',
  backdropFilter: 'blur(10px)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,.12), 0 30px 60px -30px rgba(0,0,0,.8)',
});
const line = (w, o = 0.2, h = 7) => ({ width: w, height: h, borderRadius: 4, bgcolor: `rgba(255,255,255,${o})` });
const Fill = ({ bg, children }) => <Box sx={{ position: 'absolute', inset: 0, overflow: 'hidden', background: bg }}>{children}</Box>;

/* Pharmalyx: pharma field-force app: GPS-verified visits on a map + MR phone */
function Pharmalyx() {
  const jade = '#14B8A6', gold = '#E9C77B';
  const pins = [[22, 30], [48, 22], [70, 40], [38, 58], [62, 70]];
  return (
    <Fill bg="radial-gradient(80% 70% at 30% 30%, #12403D 0%, #0A1628 70%)">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.5 }}>
        {[15, 30, 45, 60, 75, 90].map((v) => <line key={'h' + v} x1="0" x2="100" y1={v} y2={v} stroke={jade} strokeOpacity=".15" strokeWidth=".2" />)}
        {[15, 30, 45, 60, 75, 90].map((v) => <line key={'v' + v} y1="0" y2="100" x1={v} x2={v} stroke={jade} strokeOpacity=".15" strokeWidth=".2" />)}
        <path d="M22 30 L48 22 L70 40 L38 58 L62 70" fill="none" stroke={jade} strokeWidth=".6" strokeDasharray="1.5 1.5" style={{ animation: 'dash 3s linear infinite' }} />
      </svg>
      {pins.map(([x, y], i) => (
        <Box key={i} sx={{ position: 'absolute', left: `${x}%`, top: `${y}%`, transform: 'translate(-50%,-100%)' }}>
          <Box component={motion.div} animate={{ y: [0, -4, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}>
            <svg width="22" height="28" viewBox="0 0 22 28"><path d="M11 27C11 27 2 16.5 2 10.5a9 9 0 0118 0C20 16.5 11 27 11 27z" fill={i === 2 ? gold : jade} /><circle cx="11" cy="10.5" r="3.5" fill="#0A1628" /></svg>
          </Box>
        </Box>
      ))}
      <Box sx={{ position: 'absolute', right: '8%', bottom: '-8%', width: '38%', aspectRatio: '9/17', borderRadius: '22px', p: '5px', background: 'linear-gradient(160deg,#2A3B55,#0A1628)', boxShadow: '0 30px 60px -20px rgba(0,0,0,.9)' }}>
        <Box sx={{ height: '100%', borderRadius: '18px', bgcolor: '#F3F6F9', p: 1.2, overflow: 'hidden' }}>
          <Box sx={{ fontSize: 9, fontWeight: 700, color: '#0A1628' }}>Today’s calls</Box>
          <Box sx={{ mt: 0.8, p: 1, borderRadius: 1.5, background: 'linear-gradient(135deg,#0F766E,#14B8A6)', color: '#fff' }}>
            <Box sx={{ fontSize: 7, opacity: 0.8 }}>Visits verified</Box>
            <Box sx={{ fontSize: 16, fontWeight: 700 }}>12 / 14</Box>
          </Box>
          {['Dr. Rao · 10:20', 'City Pharma · 11:05', 'Dr. Mehta · 12:40'].map((t, i) => (
            <Box key={t} sx={{ mt: 0.7, display: 'flex', alignItems: 'center', gap: 0.7, p: 0.7, borderRadius: 1, bgcolor: '#fff', border: '1px solid #E2E8F0' }}>
              <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: i === 2 ? '#D97706' : '#16A34A' }} />
              <Box sx={{ fontSize: 7, color: '#1C2B42' }}>{t}</Box>
            </Box>
          ))}
        </Box>
      </Box>
      <Box sx={{ position: 'absolute', left: '7%', bottom: '9%', px: 1.6, py: 1.2, borderRadius: 2, ...glass('rgba(20,184,166,.18)') }}>
        <Box sx={{ fontSize: 10, color: '#97A1AE', letterSpacing: '.06em', textTransform: 'uppercase' }}>GPS check-in</Box>
        <Box sx={{ fontSize: 15, color: '#fff', fontWeight: 600 }}>Verified ✓</Box>
      </Box>
    </Fill>
  );
}

/* FDSC: distance-education centre: navy & gold, course cards and enquiry */
function Fdsc() {
  const gold = '#D4AF37';
  return (
    <Fill bg="radial-gradient(90% 80% at 70% 20%, #1B3A6B 0%, #0B1A33 70%)">
      <Box sx={{ position: 'absolute', left: '8%', top: '12%', right: '8%' }}>
        <Box sx={{ fontFamily: '"Instrument Serif", serif', fontStyle: 'italic', fontSize: { xs: 26, md: 38 }, lineHeight: 1, color: '#fff' }}>Learn at your <Box component="span" sx={{ color: gold }}>own pace.</Box></Box>
        <Box sx={{ mt: 1.5, ...line('55%', 0.25) }} />
      </Box>
      <Box sx={{ position: 'absolute', left: '8%', right: '8%', bottom: '10%', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 1.2 }}>
        {[['Open 10th', 'APOSS · NIOS'], ['Open 12th', 'Intermediate'], ['Degree', 'Open University']].map(([t, s], i) => (
          <Box key={t} component={motion.div} animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, delay: i * 0.4 }}
            sx={{ p: 1.5, borderRadius: 2, ...glass(i === 1 ? 'rgba(212,175,55,.22)' : 'rgba(255,255,255,.08)'), borderColor: i === 1 ? 'rgba(212,175,55,.5)' : 'rgba(255,255,255,.12)' }}>
            <svg width="22" height="18" viewBox="0 0 24 20"><path d="M12 1L1 6.5 12 12l11-5.5L12 1z" fill={gold} /><path d="M5 9v5c0 1.5 3 3.5 7 3.5s7-2 7-3.5V9l-7 3.5L5 9z" fill={gold} opacity=".6" /></svg>
            <Box sx={{ mt: 1, fontSize: 13, fontWeight: 600, color: '#fff' }}>{t}</Box>
            <Box sx={{ fontSize: 10, color: 'rgba(255,255,255,.6)' }}>{s}</Box>
          </Box>
        ))}
      </Box>
      <Box sx={{ position: 'absolute', right: '8%', top: '40%', px: 1.5, py: 1, borderRadius: 999, fontSize: 11, fontWeight: 600, color: '#0B1A33', background: `linear-gradient(180deg,#F1D77A,${gold})`, boxShadow: '0 10px 24px -8px rgba(212,175,55,.6)' }}>Enquire now →</Box>
    </Fill>
  );
}

/* Kiran Book Center: book & stationery shop: book stack, product card, bag */
function Kiran() {
  const books = [['#C2410C', 78], ['#1E3A8A', 70], ['#0F766E', 84], ['#B45309', 66], ['#7C2D12', 74], ['#334155', 80]];
  return (
    <Fill bg="radial-gradient(80% 70% at 30% 70%, #2A2118 0%, #0E1116 70%)">
      <Box sx={{ position: 'absolute', left: '8%', bottom: '12%', display: 'flex', alignItems: 'flex-end', gap: '4px' }}>
        {books.map(([col, h], i) => (
          <Box key={i} sx={{ width: { xs: 18, md: 24 }, height: { xs: h * 1.3, md: h * 1.9 }, borderRadius: '3px', background: `linear-gradient(90deg, ${col}, ${col}CC 60%, ${col})`, boxShadow: 'inset -2px 0 0 rgba(0,0,0,.25), inset 2px 0 0 rgba(255,255,255,.12)', transform: i === 5 ? 'rotate(8deg) translateX(6px)' : 'none', transformOrigin: 'bottom left', position: 'relative' }}>
            <Box sx={{ position: 'absolute', left: 3, right: 3, top: '18%', height: 2, bgcolor: 'rgba(255,255,255,.4)' }} />
            <Box sx={{ position: 'absolute', left: 3, right: 3, top: '24%', height: 2, bgcolor: 'rgba(255,255,255,.25)' }} />
          </Box>
        ))}
      </Box>
      <Box sx={{ position: 'absolute', right: '8%', top: '12%', width: '42%', p: 1.5, borderRadius: 2.5, bgcolor: '#FAF7F2', boxShadow: '0 30px 60px -25px rgba(0,0,0,.9)' }}>
        <Box sx={{ height: { xs: 70, md: 110 }, borderRadius: 1.5, background: 'linear-gradient(135deg,#1E3A8A,#0F766E)', display: 'grid', placeItems: 'center' }}>
          <Box sx={{ fontFamily: '"Instrument Serif", serif', fontStyle: 'italic', color: '#fff', fontSize: { xs: 16, md: 22 } }}>Class X Kit</Box>
        </Box>
        <Box sx={{ mt: 1, fontSize: 11, fontWeight: 700, color: '#0E1116' }}>School kit · Std 10</Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 0.6 }}>
          <Box sx={{ fontSize: 13, fontWeight: 700, color: '#C2410C' }}>₹1,450</Box>
          <Box sx={{ px: 1, py: 0.4, borderRadius: 999, fontSize: 9, fontWeight: 700, color: '#fff', bgcolor: '#0E1116' }}>Add to bag</Box>
        </Box>
      </Box>
      <Box component={motion.div} animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 2.2, repeat: Infinity }}
        sx={{ position: 'absolute', right: '10%', bottom: '14%', display: 'flex', alignItems: 'center', gap: 1, px: 1.6, py: 1, borderRadius: 999, ...glass('rgba(194,65,12,.25)') }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 7h12l-1 13H7L6 7z" stroke="#fff" strokeWidth="1.8" /><path d="M9 7a3 3 0 016 0" stroke="#fff" strokeWidth="1.8" /></svg>
        <Box sx={{ fontSize: 12, color: '#fff', fontWeight: 600 }}>3 items · Pickup ready</Box>
      </Box>
    </Fill>
  );
}

/* Navajeevan: NGO: donation flow, impact and annual reports */
function Navajeevan() {
  const green = '#2F855A', warm = '#F6AD55';
  return (
    <Fill bg="radial-gradient(85% 75% at 30% 25%, #1F4D3A 0%, #0D1F17 70%)">
      <Box component={motion.div} animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 2.6, repeat: Infinity }}
        sx={{ position: 'absolute', left: '10%', top: '14%', width: { xs: 70, md: 96 }, height: { xs: 70, md: 96 }, borderRadius: '50%', display: 'grid', placeItems: 'center', background: `radial-gradient(circle at 35% 30%, #FBD38D, ${warm} 50%, #DD6B20)`, boxShadow: '0 20px 50px -10px rgba(246,173,85,.6)' }}>
        <svg width="40%" height="40%" viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z" fill="#fff" /></svg>
      </Box>
      <Box sx={{ position: 'absolute', left: '10%', right: '10%', bottom: '10%', p: 2, borderRadius: 3, ...glass('rgba(47,133,90,.25)') }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <Box sx={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>Donate securely online</Box>
          <Box sx={{ fontSize: 11, color: warm }}>72%</Box>
        </Box>
        <Box sx={{ mt: 1.2, height: 8, borderRadius: 8, bgcolor: 'rgba(255,255,255,.12)', overflow: 'hidden' }}>
          <Box component={motion.div} initial={{ width: '0%' }} whileInView={{ width: '72%' }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.3 }}
            sx={{ height: '100%', borderRadius: 8, background: `linear-gradient(90deg, ${green}, #68D391)` }} />
        </Box>
        <Box sx={{ display: 'flex', gap: 1, mt: 1.6 }}>
          {['₹500', '₹1,000', '₹2,500'].map((a, i) => (
            <Box key={a} sx={{ flex: 1, textAlign: 'center', py: 0.8, borderRadius: 999, fontSize: 11, fontWeight: 600, ...(i === 1 ? { bgcolor: warm, color: '#1A202C' } : { border: '1px solid rgba(255,255,255,.2)', color: '#fff' }) }}>{a}</Box>
          ))}
        </Box>
      </Box>
      <Box sx={{ position: 'absolute', right: '10%', top: '14%', display: 'flex', flexDirection: 'column', gap: 0.8 }}>
        {['Annual report 2023–24', '12A registration', 'Audit report'].map((t) => (
          <Box key={t} sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1.3, py: 0.8, borderRadius: 1.5, ...glass() }}>
            <svg width="12" height="14" viewBox="0 0 12 14"><path d="M1 1h7l3 3v9H1z" fill="none" stroke="#68D391" strokeWidth="1.2" /></svg>
            <Box sx={{ fontSize: 10.5, color: 'rgba(255,255,255,.85)' }}>{t}</Box>
          </Box>
        ))}
      </Box>
    </Fill>
  );
}

const MAP = { pharmalyx: Pharmalyx, fdsc: Fdsc, kiran: Kiran, navajeevan: Navajeevan };
export default function ProjectArt({ kind }) {
  const C = MAP[kind];
  return <C />;
}
