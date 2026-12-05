/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'primary-navy': '#082553',
        'secondary-navy': '#0A2E6E',
        'accent-orange': '#F58220',
        'light-bg': '#F4F3F9',
        // Semantic tokens
        'text-primary': '#082553',
        'text-on-dark': '#FFFFFF',
        'text-muted': '#444650',
        'bg-page': '#FFFFFF',
        'bg-alt': '#F4F3F9',
        'bg-dark': '#082553',
        'border-default': '#C4C6D2',
        'btn-primary-bg': '#F58220',
        'btn-primary-text': '#FFFFFF',
      },
      fontFamily: {
        'display': ['"Wix Madefor Display"', 'sans-serif'],
        'sans': ['"Instrument Sans"', 'sans-serif'],
        'mono': ['"Red Hat Mono"', 'monospace'],
      },
      fontSize: {
        'xs':   ['0.75rem',  { lineHeight: '1rem' }],
        'sm':   ['0.8125rem',{ lineHeight: '1.25rem' }],
        'base': ['0.9375rem',{ lineHeight: '1.5rem' }],
        'lg':   ['1.125rem', { lineHeight: '1.75rem' }],
        'xl':   ['1.25rem',  { lineHeight: '1.75rem' }],
        '2xl':  ['1.5rem',   { lineHeight: '2rem' }],
        '3xl':  ['1.75rem',  { lineHeight: '2.25rem' }],
        '4xl':  ['2.5rem',   { lineHeight: '3rem' }],
        '5xl':  ['3.5rem',   { lineHeight: '4rem' }],
      },
      fontWeight: {
        'normal':   '400',
        'medium':   '500',
        'semibold': '600',
        'bold':     '700',
      },
      lineHeight: {
        'tight':   '1.2',
        'snug':    '1.375',
        'normal':  '1.5',
        'relaxed': '1.625',
      },
      maxWidth: {
        'container': '1280px',
      },
      borderRadius: {
        'none': '0px',
        'sm':   '4px',
        'DEFAULT': '8px',
        'md':   '8px',
        'lg':   '12px',
        'xl':   '16px',
        'full': '9999px',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(8,37,83,0.06)',
        'md': '0 4px 6px -1px rgba(8,37,83,0.08), 0 2px 4px -1px rgba(8,37,83,0.04)',
        'lg': '0 10px 15px -3px rgba(8,37,83,0.10), 0 4px 6px -2px rgba(8,37,83,0.05)',
      },
      transitionDuration: {
        'DEFAULT': '200ms',
      },
      transitionTimingFunction: {
        'DEFAULT': 'ease-in-out',
      },
      spacing: {
        'section': '64px',
        'section-sm': '40px',
      },
    },
  },
  plugins: [],
};
