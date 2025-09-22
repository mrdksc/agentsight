import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#6CC24A',
          50: '#F0F8EC',
          100: '#E4F3DF',
          200: '#C9E7C0',
          300: '#A9D79B',
          400: '#89C776',
          500: '#6CC24A',
          600: '#4EA83A',
          700: '#3A7D2E',
          800: '#2B5D22',
          900: '#1D3E17'
        },
        bg: '#F7FAF8',
        fg: '#0F1B14',
        muted: '#738A7B',
        card: '#FFFFFF'
      },
    },
  },
  plugins: [],
};
export default config;
