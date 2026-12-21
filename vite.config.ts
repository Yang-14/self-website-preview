import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { parseCatalog } from './shared/bookmarks.ts'

export default defineConfig(({ command, mode, isPreview }) => {
  const base = process.env.SITE_BASE || '/self-website-preview/'
  if (!/^\/(?:[\w.-]+\/)*$/.test(base) || base.includes('..')) throw Error('站点路径不合法')
  const fileName = 'data/bookmarks.json'
  const local = mode === 'legacy' && command === 'serve' && !isPreview
  const source = local ? '.local/preview/bookmarks.json' : fileName
  const read = () => JSON.stringify(parseCatalog(JSON.parse(readFileSync(source, 'utf8'))))
  return {
    base, root: 'src', publicDir: false, envDir: false as const,
    server: { host: '127.0.0.1', fs: { allow: ['src', 'shared', 'node_modules'] } },
    build: { outDir: '../dist', emptyOutDir: true },
    plugins: [react(), tailwind(), {
      name: 'public-catalog',
      configureServer(server) {
        read()
        server.middlewares.use(base + fileName, (_, res) => {
          res.setHeader('Content-Type', 'application/json')
          res.setHeader('Cache-Control', 'no-store')
          res.end(read())
        })
      },
      buildStart() {
        if (command === 'build') this.emitFile({ type: 'asset', fileName, source: read() })
      },
    }],
  }
})
