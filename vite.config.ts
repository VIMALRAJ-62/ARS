import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

/*
 * Why Vite 7 (Rollup) and not Vite 8 (Rolldown):
 * With Vite 8.3.8 / Rolldown 1.2.19, some production builds emitted React's CommonJS
 * source twice once routes were code-split. react-dom and the app then used different
 * React internals -> "Cannot read properties of null (reading 'useContext')" and a blank
 * site. It depended on unrelated code changes, so it could not be worked around reliably.
 * scripts/prerender.mjs fails the build if more than one React copy is ever emitted.
 * Re-evaluate Vite 8 once Rolldown fixes CommonJS duplication.
 */

/** Parses a Cloudflare/Netlify `_headers` file into [pattern, headers] rules. */
function readHeadersFile(file: string): [string, [string, string][]][] {
  if (!existsSync(file)) return []
  const rules: [string, [string, string][]][] = []
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue
    if (!/^\s/.test(line)) rules.push([line.trim(), []])
    else if (rules.length) {
      const i = line.indexOf(':')
      rules[rules.length - 1][1].push([line.slice(0, i).trim(), line.slice(i + 1).trim()])
    }
  }
  return rules
}

const matches = (pattern: string, path: string) =>
  pattern.endsWith('*') ? path.startsWith(pattern.slice(0, -1)) : path === pattern

/**
 * Makes `vite preview` behave like a static host serving the prerendered build:
 * /about -> /about/index.html, unknown URLs -> 404.html with status 404, and the
 * `_headers` file (security + caching headers) applied as Cloudflare Pages does.
 */
function staticHostPreview(): Plugin {
  return {
    name: 'static-host-preview',
    configurePreviewServer(server) {
      const outDir = resolve(server.config.root, server.config.build.outDir)
      const headerRules = readHeadersFile(join(outDir, '_headers'))
      server.middlewares.use((req, res, next) => {
        const [pathname, query] = (req.url ?? '/').split('?')
        for (const [pattern, headers] of headerRules) {
          if (matches(pattern, pathname)) for (const [k, v] of headers) res.setHeader(k, v)
        }
        if (pathname.includes('.')) return next() // assets
        const page = join(outDir, decodeURIComponent(pathname), 'index.html')
        if (existsSync(page)) {
          req.url = `${pathname.replace(/\/$/, '')}/index.html${query ? `?${query}` : ''}`
          return next()
        }
        const notFound = join(outDir, '404.html')
        if (!existsSync(notFound)) return next()
        res.statusCode = 404
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(readFileSync(notFound))
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), staticHostPreview()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // Pre-bundle deps used by lazily loaded routes together with React. Otherwise the dev
  // server discovers them late, re-optimises, and the page can load two React copies.
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-dom/client', 'react-router', 'react-router/dom', 'lucide-react'],
  },
})
