import plugin from 'tailwindcss/plugin';
import { palette } from './src/theme/palette';

// '#fbe4e5' -> '251 228 229', so classes can still add an opacity (bg-ink/50).
const channels = (hex) => hex.match(/[0-9a-f]{2}/gi).map((c) => parseInt(c, 16)).join(' ');

const variables = (colors) =>
  Object.fromEntries(Object.entries(colors).map(([name, hex]) => [`--${name}`, channels(hex)]));

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // Touch screens keep :hover on after a tap, which made toggled buttons look stuck.
  future: { hoverOnlyWhenSupported: true },
  darkMode: 'selector',
  theme: {
    extend: {
      colors: Object.fromEntries(
        Object.keys(palette.light).map((name) => [name, `rgb(var(--${name}) / <alpha-value>)`])
      ),
      fontFamily: {
        sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
        display: ['"Outfit Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    plugin(({ addBase, addVariant }) => {
      addBase({
        ':root': { colorScheme: 'light', ...variables(palette.light) },
        ':root.dark': { colorScheme: 'dark', ...variables(palette.dark) },
      });
      // Devices with a real pointer, where secondary actions can wait for hover.
      addVariant('mouse', '@media (hover: hover) and (pointer: fine)');
    }),
  ],
}
