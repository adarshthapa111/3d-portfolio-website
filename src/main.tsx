import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { pageFor, pathKey } from './routes'
import './styles/global.css'

const root = document.getElementById('root')!
const path = pathKey(window.location.pathname)
const Page = pageFor(path)
const app = (
  <StrictMode>
    <Page />
  </StrictMode>
)

// The production build ships each page already rendered (scripts/prerender.mjs), so React
// picks up that HTML instead of rebuilding it. If the server handed over another page's HTML
// (or none, as the dev server does), build this page from scratch instead.
if (root.hasChildNodes() && root.dataset.page === path) {
  hydrateRoot(root, app)
} else {
  root.textContent = ''
  createRoot(root).render(app)
}
