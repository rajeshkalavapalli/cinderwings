import { createTheme } from '@mui/material/styles';

/* Brand tokens — taken from the Cinderwings logo artboards */
export const c = {
  ink: '#0F0D0C',
  ink2: '#15110F',
  ink3: '#1D1814',
  coal: '#2A221D',
  line: 'rgba(245,239,230,0.09)',
  lineStrong: 'rgba(245,239,230,0.18)',
  cream: '#F5EFE6',
  sand: '#DCCFC2',
  dust: '#BBA999',
  mute: '#8F7F72',
  deep: '#962614',
  crimson: '#B8351C',
  ember: '#E0672B',
  flame: '#EC8C33',
  amber: '#F2A63B',
  // light "paper" surfaces
  paper: '#F5EFE6',
  paper2: '#ECE3D6',
  paper3: '#E2D6C6',
  text: '#1A1512',
  text2: '#5C4E45',
  text3: '#8A7A6D',
  rule: 'rgba(26,21,18,0.12)',
};

export const fonts = {
  sans: '"Schibsted Grotesk", system-ui, -apple-system, sans-serif',
  brand: '"Sora", system-ui, sans-serif', // logo wordmark only
  serif: '"Instrument Serif", Georgia, serif',
  mono: '"IBM Plex Mono", ui-monospace, Menlo, monospace',
};

export const emberGradient = `linear-gradient(100deg, ${c.amber} 0%, ${c.flame} 30%, ${c.ember} 60%, ${c.crimson} 100%)`;

export const ease = [0.22, 1, 0.36, 1];

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: c.ember, light: c.amber, dark: c.crimson, contrastText: c.ink },
    background: { default: c.ink, paper: c.ink2 },
    text: { primary: c.cream, secondary: c.dust },
    divider: c.line,
  },
  typography: {
    fontFamily: fonts.sans,
    button: { textTransform: 'none', fontWeight: 500, letterSpacing: 0 },
    fontSize: 15,
  },
  shape: { borderRadius: 2 },
  breakpoints: { values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1600 } },
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
  },
});

export default theme;
