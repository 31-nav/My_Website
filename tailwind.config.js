/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#06080a',
          900: '#0c1116',
          850: '#10171f',
          800: '#16202a',
        },
        emeraldMint: '#00f5a0',
        electricCyan: '#00d9f5',
      },
      boxShadow: {
        glow: '0 0 40px -12px rgba(0, 245, 160, 0.25)',
        glowCyan: '0 0 40px -12px rgba(0, 217, 245, 0.25)',
      },
    },
  },
  plugins: [],
};
