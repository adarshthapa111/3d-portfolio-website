import { Fragment } from 'react'

const DEVANAGARI_RUN = /([\u0900-\u097F]+(?:\s+[\u0900-\u097F]+)*)/

/**
 * Renders mixed English/Nepali text, wrapping every Devanagari run in
 * lang="ne" so it gets the Devanagari typeface and is read out correctly.
 */
export function DevaText({ text }: { text: string }) {
  return (
    <>
      {text.split(DEVANAGARI_RUN).map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} lang="ne">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}
