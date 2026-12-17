const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९']

/** 3 → "०३" (two-digit, Devanagari numerals). */
export function devaIndex(n: number): string {
  return String(n)
    .padStart(2, '0')
    .replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)])
}

/** Join class names, skipping falsy values. */
export function cx(...names: Array<string | false | null | undefined>): string {
  return names.filter(Boolean).join(' ')
}
