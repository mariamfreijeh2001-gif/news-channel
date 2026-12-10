import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@content': path.resolve(__dirname, 'content'),
      // The repositories import 'server-only'; it is a no-op outside Next.
      'server-only': path.resolve(__dirname, 'tests/unit/stubs/server-only.ts'),
    },
  },
});
