import { defineConfig } from 'vite';

// https://vitejs.dev/config
export default defineConfig({
  build: {
    lib: {
      entry: 'src/main.ts',
      formats: ['es'],
      fileName: () => '[name].mjs',
    },
    rollupOptions: {
      output: {
        // Some bundled CommonJS packages call require(); ES modules have none.
        banner:
          "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);",
      },
    },
  },
});
