import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import { c, fonts, ease } from '../theme';

/* The Cinderwings mark: eleven ember feathers curling into a "C" around a spark. */
const FEATHERS = ['#962614', '#A82E17', '#B8351C', '#C6411F', '#D25023', '#DC5F27', '#E36E2B', '#E87D2F', '#EC8C33', '#EF9A36', '#F2A63B'];
const FEATHER_D = 'M0 0 Q17 -30 0 -62 Q-17 -30 0 0 Z';

export function Mark({ size = 40, stroke = c.ink, animate = false, delay = 0, glow = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="Cinderwings mark" style={{ overflow: 'visible', display: 'block' }}>
      {glow && (
        <defs>
          <radialGradient id="cw-gloss" cx="35%" cy="25%" r="70%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.38" />
            <stop offset="45%" stopColor="#fff" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="cw-mask">
            <g transform="translate(100 100)">
              {FEATHERS.map((_, i) => (
                <path key={i} transform={`rotate(${150 + i * 24}) translate(0 -30) rotate(22)`} d={FEATHER_D} fill="#fff" />
              ))}
            </g>
          </mask>
        </defs>
      )}
      <g transform="translate(100 100)" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round">
        {FEATHERS.map((fill, i) => (
          <g key={i} transform={`rotate(${150 + i * 24}) translate(0 -30) rotate(22)`}>
            {animate ? (
              <motion.path
                d={FEATHER_D}
                fill={fill}
                style={{ originX: 0.5, originY: 1 }}
                initial={{ opacity: 0, scale: 0.2 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: delay + i * 0.06, ease }}
              />
            ) : (
              <path d={FEATHER_D} fill={fill} />
            )}
          </g>
        ))}
      </g>
      {glow && <rect x="0" y="0" width="200" height="200" fill="url(#cw-gloss)" mask="url(#cw-mask)" style={{ pointerEvents: 'none' }} />}
      {animate ? (
        <motion.circle
          cx="146" cy="104" r="10" fill={c.amber}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: delay + 0.8, ease }}
          style={{ animation: 'spark 2.8s ease-in-out infinite', animationDelay: `${delay + 1.4}s` }}
        />
      ) : (
        <circle cx="146" cy="104" r="10" fill={c.amber} />
      )}
    </svg>
  );
}

export function Lockup({ size = 34, onClick }) {
  return (
    <Box
      component="a"
      href="#top"
      onClick={onClick}
      aria-label="Cinderwings Technologies home"
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.5, '&:hover .cw-mark': { transform: 'rotate(-14deg)' } }}
    >
      <Box className="cw-mark" sx={{ transition: 'transform .7s cubic-bezier(.22,1,.36,1)' }}>
        <Mark size={size} />
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <Box component="span" sx={{ fontFamily: fonts.brand, fontWeight: 600, fontSize: 15, letterSpacing: '0.32em', color: c.cream }}>
          CINDERWINGS
        </Box>
        <Box component="span" sx={{ mt: '6px', fontFamily: fonts.brand, fontWeight: 500, fontSize: 7.5, letterSpacing: '0.62em', color: c.dust }}>
          TECHNOLOGIES
        </Box>
      </Box>
    </Box>
  );
}
