'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'

/**
 * The email address, as a link *and* a copy button.
 *
 * Both affordances on purpose. `mailto:` is useless to anyone whose mail lives
 * in a browser tab, and a copy button alone is useless if the Clipboard API is
 * unavailable — it needs a secure context and can be refused outright. Showing
 * the address as text means the worst case is still "read it and type it".
 *
 * This is the only client component in the closing section of the page, and it
 * is deliberately this small: the section around it stays a server component so
 * the copy, the CTAs and the links ship as HTML.
 */

type Status = 'idle' | 'copied' | 'failed'

const RESET_MS = 2400

const LABELS: Record<Status, string> = {
  idle: 'Copy',
  copied: 'Copied',
  failed: 'Use link',
}

const ANNOUNCEMENTS: Record<Status, string> = {
  idle: '',
  copied: 'Email address copied to the clipboard.',
  failed: 'Copying was blocked. Use the email link instead.',
}

export function CopyEmail({ email, className }: { email: string; className?: string }) {
  const [status, setStatus] = useState<Status>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Clearing on unmount keeps a state update from firing after the section is
  // gone — cheap here, and the pattern anyone reading this should see.
  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  async function copy() {
    if (timer.current) clearTimeout(timer.current)

    try {
      // Not optional-chained: if `clipboard` is missing the TypeError lands in
      // the same place as a refused permission, which is the behaviour we want.
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }

    timer.current = setTimeout(() => setStatus('idle'), RESET_MS)
  }

  return (
    <div
      className={cn(
        'inline-flex items-stretch overflow-hidden rounded-sm border border-line bg-surface/60 font-mono',
        className,
      )}
    >
      <a
        href={`mailto:${email}`}
        className="flex items-center px-4 py-3 text-sm text-ink transition-colors hover:text-accent"
      >
        {email}
      </a>

      <span aria-hidden className="w-px bg-line" />

      <button
        type="button"
        onClick={copy}
        // A stable accessible name. The visible label changes to confirm the
        // copy; the live region below is what announces it, so the name staying
        // put is what stops a screen reader saying it twice.
        aria-label={`Copy email address ${email}`}
        className="flex items-center gap-2 px-4 py-3 text-label uppercase text-muted transition-colors hover:bg-surface hover:text-accent"
      >
        {status === 'copied' ? <CheckGlyph /> : <CopyGlyph />}
        <span className="hidden sm:inline">{LABELS[status]}</span>
      </button>

      <span role="status" aria-live="polite" className="sr-only">
        {ANNOUNCEMENTS[status]}
      </span>
    </div>
  )
}

/* ── Inline glyphs, matching Button.tsx — the site ships no icon package. ── */

function CopyGlyph() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" className="size-3.5">
      <rect x="5.75" y="5.75" width="8.5" height="8.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.25 3.75V3A1.25 1.25 0 0 0 9 1.75H3A1.25 1.25 0 0 0 1.75 3v6A1.25 1.25 0 0 0 3 10.25h.75" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function CheckGlyph() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" className="size-3.5 text-accent">
      <path d="m2.5 8.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  )
}
