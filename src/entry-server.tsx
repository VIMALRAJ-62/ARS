/**
 * Build-time renderer (not a running server). scripts/prerender.mjs imports the
 * SSR build of this file and writes one static HTML file per URL.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { routes } from '@/routes'

export { notFoundPath, prerenderPaths } from '@/prerenderPaths'
export { site } from '@/config/site'

export async function render(path: string): Promise<{ html: string; status: number }> {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(`http://localhost${path}`))
  if (context instanceof Response) throw new Error(`Unexpected redirect while prerendering ${path}`)
  const router = createStaticRouter(handler.dataRoutes, context)
  const html = renderToString(
    <StrictMode>
      {/* hydrate={false}: the browser re-renders from scratch, so no router state is embedded */}
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )
  return { html, status: context.statusCode }
}
