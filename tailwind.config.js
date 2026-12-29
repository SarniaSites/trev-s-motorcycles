/** Colours sampled from Trev's own blackboard sign outside the shop (blue and yellow). */
export default {
  content: ['./src/**/*.{mjs,js}'],
  corePlugins: { container: false },
  theme: { extend: {
    colors: {
      blue: '#1841A9',    // the sign: brand colour, bands, links
      deep: '#0E2769',    // the same blue, darker, for hover and depth
      ink: '#0B1430',     // near-black tinted blue: text, footer, photo shade
      yellow: '#F8D81A',  // the lettering on the sign: calls to action and the local shop band
      paper: '#FFFFFF', mist: '#EEF2FB', line: '#D5DDEF',
    },
    fontFamily: { display: ['"League Spartan"', 'Futura', 'Century Gothic', 'sans-serif'], sans: ['"Albert Sans"', 'system-ui', 'sans-serif'] },
  } },
};
