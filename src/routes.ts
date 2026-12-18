import type { ComponentType } from 'react'
import App from './App'
import { CareerKytPage } from './pages/CareerKytPage'

/** Every page on the site. The build renders each one to HTML (scripts/prerender.mjs). */
export const PAGES: Record<string, ComponentType> = {
  '/': App,
  '/careerkyt': CareerKytPage,
}

/** '/careerkyt/' → '/careerkyt'; unknown paths → '/'. */
export function pathKey(path: string): string {
  const clean = path.replace(/\/+$/, '') || '/'
  return clean in PAGES ? clean : '/'
}

/** The page for a URL path; unknown paths get the home page. */
export function pageFor(path: string): ComponentType {
  return PAGES[pathKey(path)]
}
