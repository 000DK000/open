import starlightPlugin from "@astrojs/starlight-tailwind";
import colors from "tailwindcss/colors";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

const yellow = colors.yellow
const gray = colors.gray

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        accent: yellow, gray
      },
    },
  },
  plugins: [starlightPlugin()],
};
