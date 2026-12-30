/** @type {import('tailwindcss').Config} */
/*
 * Travenso design tokens — two colours only: white + deep navy #102343 (with its tints and shades).
 * (Older note:) matched to the official logo:
 *   navy  #142B50 (logo wordmark / panel)   gold #FBB72D (logo yellow)
 * Warm accents (flame) are deeper tones of the logo gold; "royal"/"teal" are
 * lighter tones of the logo navy, so every colour on the site comes from the logo.
 * UI style and animation inspired by the client's reference site (sivatravels.in).
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Two brand colours only: pure white + deep navy #102343 (with tints/shades of that navy).
        // Legacy token names (gold, flame, royal, teal, sky, rose) are kept as navy aliases so older classes keep working.
        navy: { DEFAULT: '#102343', 950: '#081427', 900: '#0B1A33', 800: '#0E2040', 700: '#1B3157', 600: '#27406B', 500: '#3B5482', 300: '#9AA7BE', 200: '#C9D1DE', 100: '#E7EBF2', 50: '#F3F5F9' },
        gold: { DEFAULT: '#102343', light: '#EEF1F6', dark: '#0B1A33', deep: '#0B1A33', soft: '#FFFFFF' },
        flame: { DEFAULT: '#102343', light: '#EEF1F6', dark: '#0B1A33' },
        royal: { DEFAULT: '#102343', dark: '#0B1A33', light: '#EEF1F6' },
        teal: { DEFAULT: '#102343', light: '#EEF1F6', dark: '#0B1A33' },
        sky: { DEFAULT: '#102343', light: '#EEF1F6' },
        rose: { DEFAULT: '#102343' },
        charcoal: '#1E2533',
        soft: '#F7F8FA',
      },
      fontFamily: {
        // Classic Georgia serif for headings (client pick, Dec 2026), clean Inter for body copy.
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Georgia', '"Noto Serif"', 'Cambria', '"Times New Roman"', 'serif'],
        serif: ['Georgia', '"Noto Serif"', 'Cambria', '"Times New Roman"', 'serif'],
        script: ['Georgia', '"Noto Serif"', 'Cambria', '"Times New Roman"', 'serif'],
      },
      backgroundImage: {
        sunset: 'linear-gradient(135deg, #102343 0%, #1B3157 100%)',
        ocean: 'linear-gradient(135deg, #102343 0%, #1B3157 100%)',
        dusk: 'linear-gradient(160deg, #0B1A33 0%, #102343 60%, #1B3157 100%)',
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(16, 35, 67, 0.16)',
        card: '0 24px 60px -28px rgba(16, 35, 67, 0.38)',
        lift: '0 40px 80px -40px rgba(16, 35, 67, 0.55)',
        gold: '0 12px 28px -12px rgba(16, 35, 67, 0.45)',
        royal: '0 14px 30px -12px rgba(16, 35, 67, 0.5)',
      },
      borderRadius: { '4xl': '2rem' },
      maxWidth: { site: '1280px' },
      keyframes: {
        kenburns: { '0%': { transform: 'scale(1.02)' }, '100%': { transform: 'scale(1.14)' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        shine: { '0%': { transform: 'translateX(-120%) skewX(-20deg)' }, '100%': { transform: 'translateX(220%) skewX(-20deg)' } },
        wablink: { '0%, 100%': { boxShadow: '0 0 0 0 rgba(37,211,102,.7)', transform: 'scale(1)' }, '50%': { boxShadow: '0 0 0 14px rgba(37,211,102,0)', transform: 'scale(1.08)' } },
        pulsering: { '0%': { boxShadow: '0 0 0 0 rgba(20,43,80,.45)' }, '100%': { boxShadow: '0 0 0 18px rgba(20,43,80,0)' } },
        pulseRing: { '0%': { transform: 'scale(1)', opacity: '0.6' }, '100%': { transform: 'scale(1.7)', opacity: '0' } },
        sweep: { '0%': { transform: 'translateX(-100%) skewX(-20deg)' }, '60%,100%': { transform: 'translateX(500%) skewX(-20deg)' } },
        scrollcue: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(200%)' } },
        drift: { '0%,100%': { transform: 'translate3d(0,0,0) rotate(-2deg)' }, '50%': { transform: 'translate3d(0,-14px,0) rotate(2deg)' } },
        spinslow: { to: { transform: 'rotate(360deg)' } },
        dash: { to: { strokeDashoffset: '-48' } },
      },
      animation: {
        kenburns: 'kenburns 9s ease-out forwards',
        floaty: 'floaty 5s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
        shine: 'shine 1.1s ease',
        pulsering: 'pulsering 1.8s ease-out infinite',
        wablink: 'wablink 1.4s ease-in-out infinite',
        pulseRing: 'pulseRing 1.8s ease-out infinite',
        sweep: 'sweep 7s ease-in-out infinite',
        scrollcue: 'scrollcue 2s cubic-bezier(0.65,0,0.35,1) infinite',
        drift: 'drift 9s ease-in-out infinite',
        spinslow: 'spinslow 40s linear infinite',
        dash: 'dash 2.4s linear infinite',
      },
    },
  },
  plugins: [],
};