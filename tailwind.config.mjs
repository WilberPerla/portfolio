/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,ts,tsx,js,jsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#fafaf9',
        'bg-elev': '#ffffff',
        ink: '#0a0a0a',
        'ink-muted': '#525252',
        'ink-subtle': '#a3a3a3',
        rule: '#e5e5e5',
        'accent-warm': '#8b5a2b',
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', 'Fraunces', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'Inter', '-apple-system', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        page: '1200px',
        prose: '68ch',
      },
      letterSpacing: {
        tightest: '-0.03em',
        tighter: '-0.02em',
      },
      fontSize: {
        'display': ['clamp(2.5rem, 6.5vw, 5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
      },
    },
  },
  plugins: [],
};
