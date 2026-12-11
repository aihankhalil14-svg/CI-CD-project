import { defineConfig } from 'vitest/config';

export default defineConfig({
  build: { outDir: 'dist' },
  test: {
    // jsdom gives the tests a simulated browser page.
    environment: 'jsdom',
    include: ['tests/**/*.test.js'],
  },
});
