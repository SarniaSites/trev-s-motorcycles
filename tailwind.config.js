/** The page is black, white and warm grey. Blue is the sign on the building. */
export default {
  content: ['./src/**/*.{mjs,js}'],
  corePlugins: { container: false },
  theme: { extend: { colors: { ink: '#0C0C0E', paper: '#F5F4F1', line: '#E2E0DA', soft: '#5D5C59', blue: "#1F50CC" }, fontFamily: { sans: ['"Hubot Sans"', 'system-ui', 'sans-serif'] } } },
};
