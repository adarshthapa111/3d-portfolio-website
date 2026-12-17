/**
 * The page follows Adarsh's own journey: from home in Tamghas, Gulmi, through
 * school and college, to work in Kathmandu. Every section is one stop. The
 * navigation, the journey rail and every section heading read from this list,
 * so reorder or rename stops here only (and keep App.tsx in the same order).
 */
export interface Stop {
  /** DOM id of the section (also the #hash in the URL). */
  id: string
  /** Short label for the navigation and the journey rail. */
  label: string
  /** A Nepali word that names the section, shown in Devanagari. */
  deva: string
  /** How to say that word, and what it means. */
  devaLatin: string
  /** Where this part of the story happens, if it has a place. */
  where?: string
}

export const stops: Stop[] = [
  { id: 'top', label: 'Home', deva: 'नमस्ते', devaLatin: 'namaste', where: 'Tamghas, Gulmi' },
  { id: 'about', label: 'About', deva: 'परिचय', devaLatin: 'parichaya · introduction', where: 'Gulmi to Kathmandu' },
  {
    id: 'education',
    label: 'Education',
    deva: 'शिक्षा',
    devaLatin: 'shiksha · learning',
    where: 'Tamghas, then Kathmandu',
  },
  { id: 'work', label: 'Work', deva: 'विजय', devaLatin: 'vijaya · victory', where: 'Kupondole, Lalitpur' },
  { id: 'projects', label: 'Projects', deva: 'अभियान', devaLatin: 'abhiyan · campaign', where: 'Built in Kathmandu' },
  { id: 'skills', label: 'Skills', deva: 'सीप', devaLatin: 'seep · skill' },
  { id: 'contact', label: 'Contact', deva: 'सम्पर्क', devaLatin: 'sampark · contact', where: 'Kathmandu, today' },
]

/** The two ends of the journey rail. */
export const JOURNEY = { from: 'Tamghas', to: 'Kathmandu' }

export function getStop(id: string): Stop {
  const stop = stops.find((s) => s.id === id)
  if (!stop) throw new Error(`Unknown stop: ${id}`)
  return stop
}

export function stopIndex(id: string): number {
  return stops.findIndex((s) => s.id === id)
}
