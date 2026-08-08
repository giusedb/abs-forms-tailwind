import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(__dirname, 'index.ts'),
      name: 'AbsFormsTailwind',
      formats: ['es', 'umd'],
      fileName: 'index',
    },
    rollupOptions: {
      external: ['vue', '@abs-forms/core', '@abs-forms/vue'],
      output: {
        globals: {
          vue: 'Vue',
          '@abs-forms/core': 'AbsFormsCore',
          '@abs-forms/vue': 'AbsFormsVue',
        },
      },
    },
  },
  resolve: {
    alias: {
      '@abs-forms/core': resolve(__dirname, '../core'),
      '@abs-forms/vue': resolve(__dirname, '../vue'),
    },
  },
});
