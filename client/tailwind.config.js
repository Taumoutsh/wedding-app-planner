import plugin from 'tailwindcss/plugin';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // Touch screens keep :hover on after a tap, which made toggled buttons look stuck.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        blush: '#fbe4e5', // header band, soft fills
        petal: '#fdf4f4', // task tiles
        hush: '#f0d9dc', // hairlines
        track: '#f3c2c6', // empty part of rings and bars
        rose: '#d97b8a', // budget ring (decorative only, too light for text)
        wine: { DEFAULT: '#a3324a', dark: '#8a2740' }, // accent, buttons, progress
        mauve: '#7a4553', // secondary text
        ink: '#3b1220', // main text
      },
      fontFamily: {
        sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
        display: ['"Outfit Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    // Devices with a real pointer, where secondary actions can wait for hover.
    plugin(({ addVariant }) => addVariant('mouse', '@media (hover: hover) and (pointer: fine)')),
  ],
}
