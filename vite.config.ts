import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'
import path from 'path'


const generateIndex = () => {
  const dir = path.resolve('public/block-posts')
  const files = fs.readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .map(f => f.replace('.md', ''))
  fs.writeFileSync(
    path.join(dir, 'index.json'),
    JSON.stringify(files)
  )
  console.log('Posts index generated:', files)
}

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
    {
      name: 'generate-posts-index',
      configureServer(server) {
        generateIndex()
        server.watcher.on('add', generateIndex)
        server.watcher.on('unlink', generateIndex)
      },
      buildStart() {
        generateIndex()
      }
    }
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})