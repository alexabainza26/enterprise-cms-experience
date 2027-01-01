import { defineConfig, fontProviders } from 'astro/config';

// Both files are Latin subsets that hold every weight in the listed range.
export default defineConfig({
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Space Grotesk',
      cssVariable: '--font-space-grotesk',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/space-grotesk.woff2'], weight: '300 700', style: 'normal' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/inter.woff2'], weight: '100 900', style: 'normal' }],
      },
    },
  ],
});
