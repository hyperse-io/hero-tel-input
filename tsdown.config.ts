import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  sourcemap: true,
  target: 'es2020',
  fixedExtension: false,
  tsconfig: './tsconfig.build.json',
  // Preserve the client boundary for React Server Components consumers (e.g. Next.js App Router).
  banner: { js: '"use client";' },
  // Rolldown drops module-level directives while bundling; the banner above re-adds it.
  suppressWarnings: [/MODULE_LEVEL_DIRECTIVE/],
});
