/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Mission Control Space Theme
        background: '#06080d',
        surface: '#0c1018',
        surface2: '#111824',
        line: '#1c2b3a',
        lineHi: '#2e4258',
        text: '#e4eef9',
        textMuted: '#8ca4bf',
        textTrace: '#5f7893',
        accent: '#00ffb3',
        accentDim: 'rgba(0, 255, 179, 0.12)',
        brand2: '#38b6ff',
        ok: '#00c97a',
        danger: '#ff4d6d',
        blocked: '#ff6b35',
      },
      fontFamily: {
        sans: ['DM Sans', 'Inter', 'system-ui', 'sans-serif'],
        condensed: ['Barlow Condensed', 'DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
      },
      boxShadow: {
        panel: '0 24px 56px rgba(0, 0, 0, 0.55)',
        glow: '0 0 20px rgba(0, 255, 179, 0.3)',
      },
      backdropBlur: {
        xs: '4px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
