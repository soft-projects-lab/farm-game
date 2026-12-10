// Design tokens migrated from the legacy src/styles/variables.sass.
//
// These are plain constants rather than MUI theme values because
// components read them directly in `sx`, including in unit tests that
// render components without a `<ThemeProvider>` — putting them on a
// custom theme augmentation would make them `undefined` in that context.

export const colors = {
  itemBackground: '#5a4ea0',
  heart: '#ff4040',
  error: '#ce0000',
  success: '#2e7d32',
  cardBackground: '#4a3f8a',
  cardOutline: '#120e2a',
  dialogOutline: '#120e2a',
  neutralOutline: '#120e2a',
  disabledOutline: 'rgba(0, 0, 0, 0.26)',
  // Cards nested inside other cards use the darker page colour.
  cardBackgroundNested: '#3b3170',
  cow: {
    blue: '#8ff0f9',
    brown: '#b45f28',
    green: '#65f295',
    orange: '#ff7031',
    purple: '#d884f2',
    white: '#ffffff',
    yellow: '#fff931',
  },
  // Our site's "Twilight" palette. The UI colours above are derived from it.
  twilight: {
    header: '#2b2350',
    page: '#3b3170',
    stripe: '#362d68',
    card: '#4a3f8a',
    outline: '#120e2a',
    text: '#e9e4ff',
    gold: '#ffd86b',
    magenta: '#c2408a',
    cta: '#ff7a59',
    crystal: '#7ef0ff',
  },
} as const

// NOTE: These intentionally do not match the app's actual MUI theme
// `breakpoints.values` (MUI v5 defaults: 600/900/1200/1536). They mirror
// the MUI v4 breakpoints the legacy Sass was authored against, preserved
// here verbatim so migrating away from Sass doesn't shift any layout.
export const breakpoints = {
  smallPhone: 320,
  mediumPhone: 400,
  largePhone: 450,
  sm: 600,
  md: 960,
  lg: 1280,
  xl: 1920,
} as const

// Pixel fonts. `display` is used for headings, buttons and other UI labels;
// `body` is used for running text.
export const fonts = {
  display: '"Farmhand Display", sans-serif',
  body: '"Farmhand Body", sans-serif',
} as const

export const layout = {
  cardMaxWidth: 550,
  sidebarWidth: '22em',
  narrowSidebarWidth: 320,
  fieldSpaceForRightSideControls: '4.5em',
} as const
