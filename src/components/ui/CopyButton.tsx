import { useEffect, useState } from 'react'
import { cx } from '../../lib/format'
import { Icon } from './Icon'
import s from './CopyButton.module.css'

interface CopyButtonProps {
  text: string
  label?: string
  className?: string
}

/** Copies `text` to the clipboard and says so for a moment. */
export function CopyButton({ text, label = 'Copy', className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      // Clipboard blocked (e.g. insecure context): the text is still on screen to select.
    }
  }

  return (
    <button type="button" className={cx(s.button, className)} onClick={copy}>
      <Icon name={copied ? 'check' : 'copy'} size={16} />
      <span aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  )
}
