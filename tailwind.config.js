/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // ── 4Sale official palette ─────────────────────────────────
        primary: {
          50: '#EDF4FF', 100: '#CCDFFF', 200: '#9EC3FF', 300: '#69A3FF',
          400: '#428AFF', 500: '#0062FF', 600: '#004BC5', 700: '#0046B5',
          800: '#00368C', 900: '#00296B',
          DEFAULT: '#0062FF',
        },
        gray: {
          50: '#F7F8FA', 100: '#E9EBF2', 200: '#DADFEB', 300: '#CCD2E0',
          400: '#B2BACF', 500: '#7280A3', 600: '#59688E', 700: '#324575',
          800: '#15295C', 900: '#021442',
        },
        info: {
          50: '#e6f0fc', 100: '#b0cff6', 200: '#8ab8f1', 300: '#5498eb',
          400: '#3384e7', 500: '#0065e1', 600: '#0057C2', 700: '#004394',
        },
        success: {
          50: '#E6F8EE', 100: '#D4F1E0', 500: '#09BA50', 700: '#057030',
        },
        warning: {
          50: '#FFF8E6', 100: '#FFE9B0', 500: '#FFB700', 700: '#8C6500',
        },
        error: {
          50: '#FCEBE8', 100: '#FAD6D1', 500: '#E53217', 700: '#891E0E',
        },
        purple: {
          50: '#f2efff', 100: '#d6ceff', 500: '#7b60ff', 700: '#5744b5',
        },
        energy: {
          50: '#fff1e8', 100: '#FFD4B7', 500: '#FF7418', 700: '#7A380B',
        },

        // ── Legacy tokens (aliased to 4Sale palette) ──────────────
        // Kept so page code doesn't need broad rewrites.
        bone: '#ffffff',        // page background
        paper: '#F7F8FA',       // subtle raised surface (gray-50)
        sand: '#E9EBF2',        // muted surface (gray-100)
        stone: '#CCD2E0',       // borders (gray-300)
        ink: '#021442',         // primary text (gray-900)
        graphite: '#59688E',    // secondary text (gray-600)
        ash: '#7280A3',         // tertiary text (gray-500)
        ember: '#0062FF',       // brand accent → NOW blue primary-500
        ochre: '#7b60ff',       // repurposed → purple accent
        moss: '#09BA50',        // repurposed → success accent
      },
      fontFamily: {
        sans: ['SakrPro', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        display: ['SakrPro', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        'micro': ['0.6875rem', { lineHeight: '1', letterSpacing: '0.10em' }],
        'label': ['0.75rem', { lineHeight: '1.1', letterSpacing: '0.06em' }],
      },
      letterSpacing: {
        'tightest': '-0.035em',
      },
      transitionTimingFunction: {
        'quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
        'expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
      },
    },
  },
  plugins: [],
};
