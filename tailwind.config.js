/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        carbon: {
          950: '#0B0E11',
          900: '#101317',
          800: '#161A1F',
          700: '#1F242B',
          600: '#2A313A',
          500: '#3A434F',
        },
        steel: {
          100: '#F5F3EF',
          200: '#E7E4DD',
          300: '#C9CDD4',
          400: '#8B96A5',
          500: '#6B7585',
          600: '#4D5563',
        },
        amber: {
          50: '#FFF3E8',
          200: '#FFC899',
          400: '#FF8A3D',
          500: '#FF7A1F',
          600: '#E8650A',
          700: '#C2530A',
        },
        success: {
          400: '#34C77B',
          500: '#22A866',
        },
        danger: {
          400: '#E5484D',
          500: '#D33A3F',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'spotlight': 'radial-gradient(circle at 50% 0%, rgba(255,138,61,0.12), transparent 60%)',
        'showroom-floor': 'linear-gradient(180deg, #0B0E11 0%, #14171B 100%)',
      },
      boxShadow: {
        'glow-amber': '0 0 0 1px rgba(255,138,61,0.25), 0 8px 30px -8px rgba(255,138,61,0.35)',
        'card-lift': '0 20px 40px -15px rgba(0,0,0,0.5)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'tick': 'tick 1.6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        tick: {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(1.4)' },
        },
      },
    },
  },
  plugins: [],
};
