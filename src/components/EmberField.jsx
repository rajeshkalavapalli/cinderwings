import { useEffect, useRef } from 'react';

/* Rising cinders on a canvas. Additive blending, gentle sway, flicker, and a soft push away from the cursor. */
export default function EmberField({ density = 1, origin = null, style }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1, raf = 0, particles = [];
    const mouse = { x: -9999, y: -9999 };
    const palette = [[242, 166, 59], [236, 140, 51], [224, 103, 43], [184, 53, 28]];

    const spawn = (initial = false) => {
      const fromOrigin = origin && Math.random() < 0.55;
      const x = fromOrigin ? w * origin.x + (Math.random() - 0.5) * w * 0.16 : Math.random() * w;
      const y = initial ? Math.random() * h : fromOrigin ? h * origin.y + (Math.random() - 0.5) * 60 : h + 10;
      const col = palette[(Math.random() * palette.length) | 0];
      return {
        x, y,
        r: Math.random() < 0.08 ? 1.6 + Math.random() * 1.6 : 0.4 + Math.random() * 1.2,
        vy: 0.15 + Math.random() * 0.55,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.004 + Math.random() * 0.012,
        life: 0,
        maxLife: 380 + Math.random() * 520,
        col,
        flick: Math.random() * 10,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(160, (w * h) / 9000) * density);
      particles = Array.from({ length: count }, () => spawn(true));
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life++;
        p.sway += p.swaySpeed;
        p.y -= p.vy;
        p.x += Math.sin(p.sway) * 0.35;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { const f = (1 - d2 / 14000) * 1.4; p.x += (dx / Math.sqrt(d2 + 1)) * f; p.y += (dy / Math.sqrt(d2 + 1)) * f; }
        const t = p.life / p.maxLife;
        const fade = t < 0.1 ? t / 0.1 : 1 - Math.max(0, (t - 0.6) / 0.4);
        const flicker = 0.75 + Math.sin(p.life * 0.18 + p.flick) * 0.25;
        const a = Math.max(0, fade * flicker);
        const [r, g, b] = p.col;
        const glow = p.r * 6;
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glow);
        grd.addColorStop(0, `rgba(${r},${g},${b},${a * 0.9})`);
        grd.addColorStop(0.25, `rgba(${r},${g},${b},${a * 0.25})`);
        grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grd;
        ctx.beginPath(); ctx.arc(p.x, p.y, glow, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(255,236,200,${a})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.6, 0, Math.PI * 2); ctx.fill();
        if (p.life > p.maxLife || p.y < -20) particles[i] = spawn();
      }
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = mouse.y = -9999; };

    resize();
    if (reduce) { tick(); cancelAnimationFrame(raf); } else raf = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);

    // pause when offscreen
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting && !reduce) raf = requestAnimationFrame(tick);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [density, origin]);

  return <canvas ref={ref} aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', ...style }} />;
}
