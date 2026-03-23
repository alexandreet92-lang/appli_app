import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ── THW Brand Colors ──────────────────────────────
      colors: {
        brand: {
          DEFAULT:  '#00c8e0',
          vivid:    '#00e5ff',
          deep:     '#0099b8',
          purple:   '#5b6fff',
          glow:     'rgba(0,200,224,0.28)',
          dim:      'rgba(0,200,224,0.10)',
          dim2:     'rgba(0,200,224,0.06)',
        },
        // Semantic surface tokens — map to CSS vars
        surface: {
          DEFAULT:  'var(--bg)',
          alt:      'var(--bg-alt)',
          card:     'var(--bg-card)',
          card2:    'var(--bg-card2)',
          hover:    'var(--bg-hover)',
        },
        border: {
          DEFAULT:  'var(--border)',
          mid:      'var(--border-mid)',
        },
        content: {
          DEFAULT:  'var(--text)',
          mid:      'var(--text-mid)',
          dim:      'var(--text-dim)',
        },
      },

      // ── Typography ────────────────────────────────────
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body:    ['DM Sans', 'sans-serif'],
        mono:    ['DM Mono', 'monospace'],
      },

      // ── Border radius ─────────────────────────────────
      borderRadius: {
        card:  '16px',
        btn:   '10px',
        inner: '10px',
        tag:   '7px',
      },

      // ── Box shadows ───────────────────────────────────
      boxShadow: {
        card:  'var(--shadow-card)',
        panel: 'var(--shadow)',
        brand: '0 0 20px rgba(0,200,224,0.25)',
        'brand-sm': '0 0 10px rgba(0,200,224,0.18)',
      },

      // ── Keyframes & animations ────────────────────────
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulse_brand: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(0,200,224,0.4)' },
          '50%':       { boxShadow: '0 0 0 8px rgba(0,200,224,0)' },
        },
      },
      animation: {
        'fade-up':     'fadeUp 0.3s ease forwards',
        'fade-in':     'fadeIn 0.2s ease forwards',
        'pulse-brand': 'pulse_brand 2s ease infinite',
      },
    },
  },
  plugins: [],
}

export default config
