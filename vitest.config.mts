import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Tests run in plain Node. They cover main-process code (providers,
    // config), not the renderer, so no browser environment is needed.
    environment: 'node',
    // Keep tests next to the code they test, e.g. src/providers/mock.test.ts.
    include: ['src/**/*.test.ts'],
  },
});
