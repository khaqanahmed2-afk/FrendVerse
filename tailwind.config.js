/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#FFF9F2',
        paper: '#FFF9F2',
        primary: {
          DEFAULT: '#6E56CF',
          light: '#8A72DD',
          dark: '#5C46B5',
        },
        accent: {
          DEFAULT: '#F7C59F',
          light: '#FFE3C4',
          dark: '#D9A876',
        },
        success: '#5CC8A1',
        peach: '#F7C6A3',
        warmBrown: '#6A4E42',
        textDark: '#1E1E1E',
        textMuted: '#7A7A7A',
        // Golden Memories theme colors
        gm: {
          cream: '#FFF8F0',
          ivory: '#FFFDF7',
          gold: '#C6A052',
          'gold-light': '#D4B876',
          olive: '#7A8B6F',
          dusty: '#A08070',
          champagne: '#F7E7CE',
          peach: '#FDDCB5',
          brown: '#5C4033',
          warm: '#8B6914',
          seal: '#8B2252',
        },
      },
      fontFamily: {
        heading: ['var(--font-playfair)', 'serif'],
        display: ['var(--font-playfair)', 'serif'],
        script: ['var(--font-playfair)', 'serif'],
        parisienne: ['var(--font-playfair)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        serif: ['var(--font-inter)', 'sans-serif'],
        grotesque: ['var(--font-inter)', 'sans-serif'],
        // Golden Memories fonts
        hand: ['var(--font-caveat)', 'cursive'],
        'hand-luxury': ['var(--font-great-vibes)', 'cursive'],
        signature: ['var(--font-sacramento)', 'cursive'],
        'serif-elegant': ['var(--font-cormorant)', 'serif'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 4px 24px rgba(124, 92, 252, 0.08)',
        card: '0 8px 40px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 20px 50px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(124, 92, 252, 0.1)',
        glow: '0 0 40px rgba(124, 92, 252, 0.25)',
        'gold-glow': '0 0 30px rgba(212, 163, 115, 0.3)',
        'gm-paper': '0 2px 8px rgba(92, 64, 51, 0.08), 0 12px 32px rgba(92, 64, 51, 0.12)',
        'gm-lift': '0 8px 24px rgba(92, 64, 51, 0.15), 0 2px 6px rgba(92, 64, 51, 0.08)',
        'gm-deep': '0 20px 50px rgba(92, 64, 51, 0.2)',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-soft': 'pulse 3s ease-in-out infinite',
        'gm-float': 'gmFloat 6s ease-in-out infinite',
        'gm-drift': 'gmDrift 8s ease-in-out infinite',
        'gm-pulse': 'gmPulse 3s ease-in-out infinite',
        'float-gentle': 'floatGentle 4s ease-in-out infinite',
        'lift': 'lift 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
      },
      keyframes: {
        gmFloat: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(2deg)' },
        },
        gmDrift: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '25%': { transform: 'translate(4px, -6px)' },
          '75%': { transform: 'translate(-4px, 4px)' },
        },
        gmPulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        lift: {
          '0%': { transform: 'translateY(0) scale(1)', boxShadow: '0 8px 40px rgba(0, 0, 0, 0.06)' },
          '100%': { transform: 'translateY(-4px) scale(1.02)', boxShadow: '0 20px 50px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(124, 92, 252, 0.1)' },
        }
      },
    },
  },
  plugins: [],
}
