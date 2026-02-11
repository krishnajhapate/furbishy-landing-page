import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#390000', // Deep Burgundy/Maroon
          dark: '#2a0000',
          light: '#520000',
        },
        accent: {
          DEFAULT: '#0A5F54', // Dark Teal/Green
          light: '#0d7a6d',
        },
        neutral: {
          50: '#FFFFFF',
          100: '#EEEEEE',
          200: '#E5DDD5', // Beige
          300: '#B7A89D', // Sand/Taupe
          800: '#3D3D3D', // Charcoal (primary text)
          900: '#1a1a1a',
        },
      },
      fontFamily: {
        tenor: ['var(--font-tenor-sans)', 'Georgia', 'serif'],
        sans: ['var(--font-futura)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'counter': 'counter 2s ease-out forwards',
        'scroll': 'scroll 40s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        counter: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-dark': 'linear-gradient(180deg, rgba(57,0,0,0.8) 0%, rgba(57,0,0,0.4) 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
