// Build-time prerender: writes static HTML for every URL into dist/.
// Runs after `vite build` (client) and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

// Guard: exactly one copy of React in the client bundle. Two copies gave a blank site
// ("Cannot read properties of null (reading 'useContext')") — see vite.config.ts.
const clientJs = readdirSync(join(dist, 'assets')).filter((f) => f.endsWith('.js'))
const reactCopies = clientJs
  .map((f) => (readFileSync(join(dist, 'assets', f), 'utf8').match(/isPureReactComponent\s*=\s*!0/g) ?? []).length)
  .reduce((a, b) => a + b, 0)
if (reactCopies !== 1) {
  throw new Error(`Build check failed: found ${reactCopies} copies of React in dist/assets (expected 1). The site would not start.`)
}

const { render, prerenderPaths, notFoundPath, site } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)
const template = readFileSync(join(dist, 'index.html'), 'utf8')

// Preload the two font files every page uses above the fold.
const assets = readdirSync(join(dist, 'assets'))
const fontPreloads = [/^inter-latin-wght-normal-.*\.woff2$/, /^space-grotesk-latin-700-normal-.*\.woff2$/]
  .map((re) => assets.find((f) => re.test(f)))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('\n    ')

/** React 19 emits hoistable tags (<link>, <meta>, <title>) at the start of renderToString output. */
function splitHead(html) {
  const head = []
  let rest = html
  const re = /^(<link [^>]*\/>|<meta [^>]*\/>|<title>[^<]*<\/title>)/
  for (let m = rest.match(re); m; m = rest.match(re)) {
    head.push(m[1])
    rest = rest.slice(m[1].length)
  }
  return { head, body: rest }
}

function page(html) {
  const { head, body } = splitHead(html)
  // Tag prerendered head elements so main.tsx can remove them before React renders its own.
  const marked = head.map((t) => t.replace(/^<(\w+)/, '<$1 data-prerender=""'))
  let out = template
    // Page-specific title/description replace the template defaults.
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>\s*/, '')
    .replace('</head>', `  ${fontPreloads}\n    ${marked.join('\n    ')}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  return out
}

const paths = prerenderPaths()
let count = 0
for (const path of paths) {
  const { html, status } = await render(path)
  if (status !== 200) throw new Error(`Prerender of ${path} returned ${status}`)
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page(html))
  count++
}

// 404 page for static hosts (served for unknown URLs).
const nf = await render(notFoundPath)
writeFileSync(join(dist, '404.html'), page(nf.html))

// robots.txt always; sitemap.xml only once the domain is known (absolute URLs are required).
const robots = ['User-agent: *', 'Allow: /', '']
if (site.url) {
  const today = new Date().toLocaleDateString('en-CA') // local date, YYYY-MM-DD
  const urls = paths.map((p) => `  <url><loc>${site.url}${p === '/' ? '/' : p}</loc><lastmod>${today}</lastmod></url>`).join('\n')
  writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  robots.push(`Sitemap: ${site.url}/sitemap.xml`, '')
} else {
  console.log('ℹ VITE_SITE_URL not set — sitemap.xml skipped (set it in .env.production once a domain exists).')
}
writeFileSync(join(dist, 'robots.txt'), robots.join('\n'))

rmSync(ssrDir, { recursive: true, force: true })
console.log(`✓ Prerendered ${count} pages + 404.html${site.url ? ' + sitemap.xml' : ''} + robots.txt`)
