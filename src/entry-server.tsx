import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { pageFor, PAGES } from './routes'

export const paths = Object.keys(PAGES)

/** Renders one page to HTML at build time (see scripts/prerender.mjs). */
export function render(path: string): string {
  const Page = pageFor(path)
  return renderToString(
    <StrictMode>
      <Page />
    </StrictMode>,
  )
}
