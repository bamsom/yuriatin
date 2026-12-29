// @ts-check
import { defineConfig } from 'astro/config';

// NOTE: `site` + `base` are set for a GitHub Pages PROJECT site served at
//   https://<user>.github.io/yuriatin/
export default defineConfig({
  site: 'https://bamsom.github.io',
  base: '/yuriatin',
  trailingSlash: 'ignore',
  // Keep the build fully static — no JS islands yet (a later phase).
  output: 'static',
});
