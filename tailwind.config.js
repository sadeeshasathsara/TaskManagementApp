/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand — Deep Forest / Pine Operations Palette
        brand: '#0F5132',
        'brand-dark': '#0B3D26',
        'brand-soft': '#E7F3EC',
        'brand-border': '#B9DFC8',

        // Surface Hierarchy — Warm Stone & Crisp Paper
        canvas: '#F4F4F1',
        surface: '#FFFFFF',
        well: '#ECECE7',
        line: '#E2E2DC',
        'line-strong': '#C8C8C0',

        // Ink Hierarchy
        ink: '#14171A',
        'ink-secondary': '#4A525A',
        muted: '#78818A',
        placeholder: '#9AA2AA',

        // Semantic Signals
        amber: '#B45309',
        'amber-soft': '#FEF3C7',
        'amber-border': '#FDE68A',
        danger: '#B42318',
        'danger-soft': '#FEE4E2',
        'danger-border': '#FECACA',
        info: '#1D4ED8',
        'info-soft': '#DBEAFE',
      },
    },
  },
  plugins: [],
};
