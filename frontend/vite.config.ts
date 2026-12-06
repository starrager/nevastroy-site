import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
    plugins: [vue()],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    build: {
        target: 'esnext',
        rollupOptions: {
            external: [],
            onwarn(warning, warn) {
                if (warning.code === 'UNRESOLVED_IMPORT') return
                if (warning.code === 'CIRCULAR_DEPENDENCY') return
                if (warning.code === 'MODULE_LEVEL_DIRECTIVE') return
                warn(warning)
            },
        },
    },
    optimizeDeps: {
        exclude: ['rollup'],
    },
})