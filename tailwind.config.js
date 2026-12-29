/** The page is black, white and warm grey. Amber is the yellow lettering on Trev's sign, warmed up a little. */
export default {
  content: ['./src/**/*.{mjs,js}'],
  corePlugins: { container: false },
  theme: { extend: { colors: { ink: '#0C0C0E', paper: '#F5F4F1', line: '#E2E0DA', soft: '#5D5C59', amber: '#FFC629' }, fontFamily: { sans: ['"Hubot Sans"', 'system-ui', 'sans-serif'] } } },
};
