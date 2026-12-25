// Single source of the app's colors. Tailwind exposes every key as a class
// (`bg-card`, `text-ink`...) and switches the values when <html> has the `dark`
// class; the Excel export reads the light values. Add or tune colors only here.
export const palette = {
  light: {
    page: '#ffffff', // page background
    card: '#ffffff', // raised surfaces: subtasks, modals, fields, header buttons
    blush: '#fbe4e5', // header band, soft fills
    petal: '#fdf4f4', // task tiles
    hush: '#f0d9dc', // hairlines
    track: '#f3c2c6', // empty part of rings and bars, field borders
    rose: '#d97b8a', // budget ring (decorative only, too light for text)
    wine: '#a3324a', // accent: progress, links, lateness, primary buttons
    'wine-strong': '#8a2740', // accent on hover
    'on-wine': '#ffffff', // text and icons on the accent
    mauve: '#7a4553', // secondary text
    ink: '#3b1220', // main text
    scrim: '#3b1220', // veil behind modals
  },
  dark: {
    page: '#1a0c12',
    card: '#3a1e29',
    blush: '#30151f',
    petal: '#28131b',
    hush: '#4b2b37',
    track: '#6b4250',
    rose: '#a84f63',
    wine: '#f493a5',
    'wine-strong': '#f9b3c0',
    'on-wine': '#30101a',
    mauve: '#d3a9b5',
    ink: '#fcecef',
    scrim: '#000000',
  },
} as const;

export type Theme = keyof typeof palette;
