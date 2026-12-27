/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

// Browser acceptance runs separately against the built application, never inside Vitest.
// Astro's Vite settings let the tests render components.
export default getViteConfig({
  test: {
    include: ['tests/unit/**/*.test.ts', 'tests/integration/**/*.test.ts'],
    environment: 'node',
    fileParallelism: false,
    testTimeout: 30_000,
    coverage: {
      provider: 'v8',
      include: ['src/lib/**/*.ts', 'src/scripts/**/*.ts', 'scripts/**/*.mjs'],
      exclude: ['scripts/install-hooks.mjs'],
      reporter: ['text', 'html', 'json-summary'],
    },
  },
});
