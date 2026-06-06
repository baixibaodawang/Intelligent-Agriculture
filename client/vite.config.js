import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  optimizeDeps: {
    noDiscovery: true,
    include: [
      'vue',
      'vue-router',
      'pinia',
      'element-plus/es/components/button/index.mjs',
      'element-plus/es/components/carousel/index.mjs',
      'element-plus/es/components/descriptions/index.mjs',
      'element-plus/es/components/empty/index.mjs',
      'element-plus/es/components/form/index.mjs',
      'element-plus/es/components/icon/index.mjs',
      'element-plus/es/components/input/index.mjs',
      'element-plus/es/components/message/index.mjs',
      'element-plus/es/components/table/index.mjs',
      'element-plus/es/components/upload/index.mjs',
      '@element-plus/icons-vue',
      'axios',
      'echarts/core',
      'echarts/charts',
      'echarts/components',
      'echarts/renderers',
      'dayjs',
      'dayjs/plugin/advancedFormat.js',
      'dayjs/plugin/customParseFormat.js',
      'dayjs/plugin/dayOfYear.js',
      'dayjs/plugin/isSameOrAfter.js',
      'dayjs/plugin/isSameOrBefore.js',
      'dayjs/plugin/localeData.js',
      'dayjs/plugin/weekOfYear.js',
      'dayjs/plugin/weekYear.js',
    ],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('echarts')) return 'vendor-echarts'
          if (id.includes('element-plus') || id.includes('@element-plus')) return 'vendor-element'
          if (id.includes('vue') || id.includes('pinia')) return 'vendor-vue'
          return 'vendor'
        },
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://127.0.0.1:8080',
      '/iot-api': 'http://127.0.0.1:8080',
      '/ai-api': 'http://127.0.0.1:8080',
    },
  },
})
