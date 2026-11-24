import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'

// Self-hosted fonts (no third-party requests; only the glyph ranges a page uses are downloaded)
import '@fontsource-variable/inter/wght.css'
import '@fontsource/space-grotesk/latin-500.css'
import '@fontsource/space-grotesk/latin-600.css'
import '@fontsource/space-grotesk/latin-700.css'
import '@/styles/index.css'

import { routes } from '@/routes'

const router = createBrowserRouter(routes)

function mount() {
  // Production pages ship prerendered HTML (scripts/prerender.mjs). The app renders
  // fresh over it; drop the prerendered <head> tags first so React's own <title>/<meta>
  // replace them without duplicates.
  document.querySelectorAll('[data-prerender]').forEach((el) => el.remove())
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  )
}

// Wait for lazy route code before the first render, so the prerendered page stays
// on screen instead of briefly going blank.
if (router.state.initialized) {
  mount()
} else {
  const unsubscribe = router.subscribe((state) => {
    if (state.initialized) {
      unsubscribe()
      mount()
    }
  })
}
