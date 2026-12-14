/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'Space Grotesk', 'sans-serif'],
        syne: ['var(--font-syne)', 'Syne', 'sans-serif'],
        sans: ['var(--font-bricolage)', 'Bricolage Grotesque', 'sans-serif'],
        mono: ['var(--font-spline-mono)', 'Spline Sans Mono', 'monospace'],
        serif: ['var(--font-instrument-serif)', 'Instrument Serif', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
