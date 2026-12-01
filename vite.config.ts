import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    vue(),
    dts({
      entryRoot: 'src',
      exclude: ['src/**/__tests__/**', 'src/**/*.test.ts'],
      include: ['src'],
      tsconfigPath: './tsconfig.build.json',
    }),
  ],
  resolve: {
    alias: [
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
      { find: /^@work-gpt\/6mm-ui$/, replacement: fileURLToPath(new URL('./src/index.ts', import.meta.url)) },
    ],
  },
  build: {
    emptyOutDir: true,
    lib: {
      cssFileName: 'style',
      entry: {
        cms: fileURLToPath(new URL('./src/cms/index.ts', import.meta.url)),
        index: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
        'prediction-config': fileURLToPath(new URL('./src/prediction-config/index.ts', import.meta.url)),
      },
      fileName: (_format, entryName) => `${entryName}.js`,
      formats: ['es'],
      name: 'MmUI',
    },
    rollupOptions: {
      // Lazy copy pages reuse the public UI entry without moving shared component CSS into their chunks.
      external: id => id === '@work-gpt/6mm-ui' || id === 'vue' || id === 'vue-router' || id === 'element-plus' || id.startsWith('element-plus/') || id === '@element-plus/icons-vue' || id.startsWith('@tiptap/') || id === '@lucide/vue',
    },
    sourcemap: true,
  },
})
