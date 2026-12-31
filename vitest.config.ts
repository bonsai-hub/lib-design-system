import angular from '@analogjs/vite-plugin-angular';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [angular({ tsconfig: 'projects/design-system/tsconfig.spec.json' })],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['projects/design-system/**/*.spec.ts'],
    setupFiles: ['projects/design-system/src/test-setup.ts'],
  },
});
