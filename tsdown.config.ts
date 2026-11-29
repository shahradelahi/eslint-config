import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['index.ts'],
  format: ['esm', 'cjs'],
  fixedExtension: false,
  dts: true,
  minify: true,
  clean: true,
  outDir: 'dist',
});
