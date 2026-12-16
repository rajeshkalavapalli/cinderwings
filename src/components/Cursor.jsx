import { useEffect, useRef } from 'react';
import { Box } from '@mui/material';

/* A two-part cursor: a precise dot and a lagging ring that swells over anything clickable.
   Elements with data-cursor="View" show a label inside the ring. Desktop / fine pointers only. */
export default function Cursor() {
  const dot = useRef(null), ring = useRef(null), label = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    document.documentElement.classList.add('has-cursor');
    let x = -100, y = -100, rx = -100, ry = -100, raf;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      const t = e.target.closest?.('a, button, [role="button"], input, textarea, [data-cursor]');
      const txt = t?.getAttribute?.('data-cursor');
      ring.current.dataset.state = txt ? 'label' : t ? (t.matches('input, textarea') ? 'text' : 'hover') : '';
      label.current.textContent = txt || '';
    };
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const leave = () => { x = y = -100; };
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); document.documentElement.classList.remove('has-cursor'); };
  }, []);

  const base = { position: 'fixed', left: 0, top: 0, zIndex: 9998, pointerEvents: 'none', display: { xs: 'none', md: 'block' } };
  return (
    <>
      <Box ref={dot} sx={{ ...base, '&::before': { content: '""', position: 'absolute', width: 6, height: 6, ml: '-3px', mt: '-3px', borderRadius: '50%', bgcolor: '#F2A63B' } }} />
      <Box ref={ring} sx={{
        ...base,
        '& > .r': {
          position: 'absolute', width: 36, height: 36, ml: '-18px', mt: '-18px', borderRadius: '50%',
          border: '1px solid rgba(242,166,59,.55)', display: 'grid', placeItems: 'center',
          transition: 'width .45s cubic-bezier(.22,1,.36,1), height .45s cubic-bezier(.22,1,.36,1), margin .45s cubic-bezier(.22,1,.36,1), background .3s, border-color .3s',
        },
        '&[data-state="hover"] > .r': { width: 64, height: 64, ml: '-32px', mt: '-32px', background: 'rgba(242,166,59,.12)', borderColor: 'rgba(242,166,59,.8)', backdropFilter: 'blur(2px)' },
        '&[data-state="text"] > .r': { width: 4, height: 28, ml: '-2px', mt: '-14px', borderRadius: 2 },
        '&[data-state="label"] > .r': { width: 96, height: 96, ml: '-48px', mt: '-48px', borderColor: 'transparent', background: 'radial-gradient(circle at 35% 30%, #FFE0AE, #F2A63B 45%, #E0672B)', boxShadow: '0 20px 40px -10px rgba(224,103,43,.6)' },
        '& .l': { fontFamily: '"Sora", sans-serif', fontSize: 13, fontWeight: 500, color: '#1C0C05', opacity: 0, transition: 'opacity .3s' },
        '&[data-state="label"] .l': { opacity: 1 },
      }}>
        <div className="r"><span className="l" ref={label} /></div>
      </Box>
    </>
  );
}
