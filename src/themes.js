// Templates, grouped Hindu / Muslim / Christian.
// Each template = artwork + palette + layout choices + wording.
//
//   art       SVG fallback backdrop            (src/art/Backdrop.jsx)
//   particles falling / rising effect          petal | star | leaf | bubble | ember
//   envelope  opening animation                seal | flap | curtain | fade
//   hero      first-screen layout              center | arch | frame | ribbon
//   card      event card style                 plain | ticket | glass | double | arch
//   frame     photo frame shape                square | round | arch
//
// Real AI artwork: put images in /public/art/<template-id>/ and map them in
// `artwork` below (see ART-GUIDE.md for the full list of images to create).

export const palettes = {
  gold:       { bg: '#fbf3e2', bg2: '#f2e2bd', ink: '#5a1f3a', accent: '#b8862b', card: '#fffaf0' },
  maroon:     { bg: '#4a1424', bg2: '#33091a', ink: '#f7e6c4', accent: '#e3b55a', card: '#5a1a2e' },
  peacock:    { bg: '#e6f4f4', bg2: '#bfe0e2', ink: '#0f4a52', accent: '#c78a1a', card: '#f6fcfc' },
  kasavu:     { bg: '#fbf6e6', bg2: '#efe2b8', ink: '#3d2f10', accent: '#b8932e', card: '#fffdf4' },
  saffron:    { bg: '#fff1e0', bg2: '#ffd3a1', ink: '#6d2a00', accent: '#e8710a', card: '#fffaf3' },
  crimson:    { bg: '#fff3ec', bg2: '#f4c3b2', ink: '#6e0f1e', accent: '#c8102e', card: '#fffaf6' },
  redwhite:   { bg: '#fffdf8', bg2: '#f6e4de', ink: '#7a0c1a', accent: '#c8102e', card: '#ffffff' },
  emerald:    { bg: '#eef6ef', bg2: '#cfe5d3', ink: '#1d4a35', accent: '#b8962e', card: '#f8fcf8' },
  garba:      { bg: '#fff0d9', bg2: '#ffc97a', ink: '#4a1042', accent: '#d6246e', card: '#fff8ec' },
  deepgreen:  { bg: '#0f3d2e', bg2: '#082a1f', ink: '#f5ecd0', accent: '#d9b45a', card: '#165040' },
  whiteblue:  { bg: '#f5f9ff', bg2: '#d9e6f7', ink: '#23405f', accent: '#6f93c4', card: '#ffffff' },
  blush:      { bg: '#faf3ef', bg2: '#efe0d8', ink: '#3a2a2a', accent: '#c98f7a', card: '#fffaf7' },
  dusk:       { bg: '#efe6fb', bg2: '#c9b8ee', ink: '#3b2a6b', accent: '#c46fc0', card: '#faf6ff' },
  cinema:     { bg: '#111114', bg2: '#050506', ink: '#f1e7d0', accent: '#d4af37', card: '#1c1c21' },
};

const F = {
  classic: { heading: "'Cormorant Garamond', serif", script: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif" },
  cinzel:  { heading: "'Cinzel', serif", script: "'Great Vibes', cursive", body: "'Cormorant Garamond', serif" },
  modern:  { heading: "'Poppins', sans-serif", script: "'Playfair Display', serif", body: "'Poppins', sans-serif" },
  romantic:{ heading: "'Playfair Display', serif", script: "'Dancing Script', cursive", body: "'Cormorant Garamond', serif" },
};

const WEDDING = 'We invite you to celebrate the wedding of';

const T = (group, id, name, audience, price, palette, o) => ({ group, id, name, audience, price, palette, ...o });

const list = [
  // ---------------- Hindu ----------------
  T('Hindu', 'tamil', 'Divine Muhurtham', 'Tamil weddings', 999, 'gold',
    { art: 'temple', particles: 'petal', envelope: 'seal', hero: 'center', card: 'plain', frame: 'arch', fonts: F.classic, radius: '4px', caps: true, ornament: '❖', title: 'Thirumanam', intro: WEDDING }),
  T('Hindu', 'telugu', 'Royal Vivaha', 'Telugu weddings', 999, 'maroon',
    { art: 'temple', particles: 'petal', envelope: 'flap', hero: 'arch', card: 'double', frame: 'arch', fonts: F.cinzel, radius: '2px', caps: true, ornament: '✺', title: 'Pelli', intro: WEDDING }),
  T('Hindu', 'kannada', 'Mysore Elegance', 'Kannada weddings', 999, 'peacock',
    { art: 'palace', particles: 'petal', envelope: 'curtain', hero: 'frame', card: 'ticket', frame: 'square', fonts: F.classic, radius: '2px', caps: true, ornament: '✿', title: 'Maduve', intro: WEDDING }),
  T('Hindu', 'kerala', 'Golden Kasavu', 'Kerala Hindu weddings', 999, 'kasavu',
    { art: 'kasavu', particles: 'leaf', envelope: 'fade', hero: 'center', card: 'glass', frame: 'round', fonts: F.romantic, radius: '10px', caps: false, ornament: '☸', title: 'Vivaham', intro: WEDDING }),
  T('Hindu', 'rajasthani', 'Raj Mahal', 'Rajasthani weddings', 1499, 'saffron',
    { art: 'haveli', particles: 'petal', envelope: 'curtain', hero: 'arch', card: 'double', frame: 'arch', fonts: F.cinzel, radius: '2px', caps: true, ornament: '✺', title: 'Vivah Utsav', intro: WEDDING }),
  T('Hindu', 'punjabi', 'The Big Fat Punjabi Wedding', 'Punjabi weddings', 1299, 'crimson',
    { art: 'phulkari', particles: 'petal', envelope: 'flap', hero: 'ribbon', card: 'ticket', frame: 'square', fonts: F.classic, radius: '0px', caps: true, ornament: '✿', title: 'Shaadi', intro: WEDDING }),
  T('Hindu', 'bengali', 'Shubho Bibaho', 'Bengali weddings', 999, 'redwhite',
    { art: 'alpona', particles: 'petal', envelope: 'seal', hero: 'frame', card: 'plain', frame: 'round', fonts: F.romantic, radius: '6px', caps: false, ornament: '❀', title: 'Shubho Bibaho', intro: WEDDING }),
  T('Hindu', 'maharashtrian', 'Mangalashtak', 'Maharashtrian weddings', 999, 'emerald',
    { art: 'paithani', particles: 'petal', envelope: 'curtain', hero: 'center', card: 'double', frame: 'arch', fonts: F.classic, radius: '4px', caps: true, ornament: '❖', title: 'Lagna', intro: WEDDING }),
  T('Hindu', 'gujarati', 'Garba & Forever', 'Gujarati weddings', 999, 'garba',
    { art: 'garba', particles: 'ember', envelope: 'seal', hero: 'ribbon', card: 'arch', frame: 'round', fonts: F.modern, radius: '16px', caps: true, ornament: '✺', title: 'Lagan', intro: WEDDING }),
  // ---------------- Muslim ----------------
  T('Muslim', 'nikah', 'Eternal Nikah', 'Muslim weddings', 999, 'deepgreen',
    { art: 'mughal', particles: 'star', envelope: 'curtain', hero: 'arch', card: 'ticket', frame: 'arch', fonts: F.cinzel, radius: '2px', caps: true, ornament: '☪', title: 'Nikah', intro: 'We invite you to the Nikah of' }),
  // ---------------- Christian ----------------
  T('Christian', 'christian', 'Heavenly Vows', 'Christian weddings', 999, 'whiteblue',
    { art: 'church', particles: 'petal', envelope: 'flap', hero: 'arch', card: 'plain', frame: 'arch', fonts: F.romantic, radius: '6px', caps: false, ornament: '✝', title: 'Holy Matrimony', intro: 'Together with their families, we invite you to the wedding of' }),
  // ---------------- Modern ----------------
  T('Modern', 'modern', 'Our Little Love Story', 'Modern couples', 1299, 'blush',
    { art: 'modern', particles: 'bubble', envelope: 'fade', hero: 'center', card: 'glass', frame: 'round', fonts: F.modern, radius: '20px', caps: false, ornament: '•', title: 'Our Love Story', intro: WEDDING }),
  T('Modern', 'fairytale', 'Happily Ever After', 'Fairytale weddings', 1499, 'dusk',
    { art: 'fairytale', particles: 'star', envelope: 'flap', hero: 'frame', card: 'arch', frame: 'arch', fonts: F.romantic, radius: '22px', caps: false, ornament: '✦', title: 'Once Upon a Time', intro: WEDDING }),
  T('Modern', 'cinematic', 'The Wedding Movie', 'Cinematic weddings', 1999, 'cinema',
    { art: 'cinematic', particles: 'ember', envelope: 'curtain', hero: 'ribbon', card: 'ticket', frame: 'square', fonts: F.cinzel, radius: '0px', caps: true, ornament: '▶', title: 'A Love Story', intro: 'A film by love. Starring' }),
];

// Real AI artwork per template. When a template has `pages`, each section becomes
// a full-screen page with its own background image (like the reference invite)
// and the generated SVG backdrop is switched off. A page without an image simply
// has no background.
//   pages     page name -> image URL (public/art/<id>/...)
//   overlays  optional CSS gradient laid over a page image (e.g. to darken it)
//   tones     'dark' makes the page text light (for dark images)
//   align     'top' pushes a page's content up (for images with a framed area)
//   seal      where the seal circle sits inside the envelope image (% of image)
export const artwork = {
  tamil: {
    pages: {
      envelope: '/art/tamil/envelope.webp',
      intro: '/art/tamil/intro.webp',
      blessings: '/art/tamil/blessings.webp',
      scratch: '/art/tamil/scratch.webp',
      ceremonies: '/art/tamil/ceremonies.webp',
      gallery: '/art/tamil/gallery.webp',
      venue: '/art/tamil/venue.webp',
      rsvp: '/art/tamil/rsvp.webp',
      // Drop the real closing image at public/art/tamil/closing.webp.
      // Until it exists, `fallbacks.closing` (darkened sunset) shows instead.
      closing: '/art/tamil/closing.webp',
    },
    // Landscape versions, used on wide screens (optional per page)
    wide: {
      intro: '/art/tamil/intro-wide.webp', blessings: '/art/tamil/blessings-wide.webp', scratch: '/art/tamil/scratch-wide.webp',
      ceremonies: '/art/tamil/ceremonies-wide.webp', gallery: '/art/tamil/gallery-wide.webp', venue: '/art/tamil/venue-wide.webp',
      rsvp: '/art/tamil/rsvp-wide.webp', closing: '/art/tamil/closing-wide.webp',
      envelope: '/art/tamil/envelope-wide.webp',
    },
    // darkens a wide picture (the closing page uses light text)
    wideOverlays: {},
    // where to anchor a picture when it is cropped to fit the screen
    positions: { closing: { tall: '6% 50%', wide: '50% 62%' } },
    // seal circle in the wide envelope picture (x, y = centre in %, d = width in % of picture width)
    sealWide: { x: 49.9, y: 64, d: 11.6, ratio: 16 / 9, tapDy: 12 },
    fallbacks: {
      closing: { src: '/art/tamil/scratch.webp', overlay: 'linear-gradient(rgba(58, 14, 40, .62), rgba(40, 8, 30, .72))' },
    },
    overlays: {},
    tones: {},
    align: { rsvp: 'top', closing: 'top' },
    seal: { x: 50, y: 48.7, d: 17.5, ratio: 941 / 1672 },
  },
};

export const groups = ['Hindu', 'Muslim', 'Christian', 'Modern'];

export const themes = list.map((t) => ({
  id: t.id,
  name: t.name,
  audience: t.audience,
  price: t.price,
  sceneId: t.id,
  scene: t, // layout + art fields live on the template itself
  palette: palettes[t.palette],
  images: artwork[t.id] || {}, // { pages, overlays, tones, align, seal } or {}
}));

export const defaultThemeId = 'tamil';

export function getTheme(id) {
  return themes.find((t) => t.id === id) || themes.find((t) => t.id === defaultThemeId);
}

export function applyTheme(theme) {
  const root = document.documentElement;
  const r = root.style;
  const { palette: p, scene: s } = theme;
  r.setProperty('--bg', p.bg);
  r.setProperty('--bg2', p.bg2);
  r.setProperty('--ink', p.ink);
  r.setProperty('--accent', p.accent);
  r.setProperty('--card', p.card);
  r.setProperty('--font-heading', s.fonts.heading);
  r.setProperty('--font-script', s.fonts.script);
  r.setProperty('--font-body', s.fonts.body);
  r.setProperty('--radius', s.radius);
  r.setProperty('--caps', s.caps ? 'uppercase' : 'none');
  r.setProperty('--ornament', `"${s.ornament}"`);
  r.setProperty('--img-radius', s.frame === 'arch' ? '999px 999px 6px 6px' : s.frame === 'round' ? '28px' : '0');
  root.dataset.scene = theme.sceneId;
}
