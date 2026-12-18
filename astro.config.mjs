import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Astro 5+ HTML compression drops spaces before links that start on a new
  // line (e.g. "advised by\n<a>"), so keep the source whitespace as-is.
  compressHTML: false,
  vite: {
    plugins: [tailwindcss()],
  },
});
