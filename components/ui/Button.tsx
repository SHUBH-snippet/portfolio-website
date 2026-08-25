import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-medium ' +
  'transition-all duration-200 ease-[var(--ease-out-expo)] whitespace-nowrap'

const variants: Record<Variant, string> = {
  // The accent is spent here deliberately — this is the conversion action.
  primary: 'bg-accent text-accent-ink hover:brightness-110 hover:-translate-y-0.5',
  secondary:
    'border border-line text-ink hover:border-line-bright hover:bg-surface hover:-translate-y-0.5',
  ghost: 'text-muted hover:text-ink',
}

interface ButtonProps {
  children: ReactNode
  href?: string
  variant?: Variant
  className?: string
  /** Set for file downloads and external links. */
  download?: boolean
  external?: boolean
  onClick?: () => void
  'aria-label'?: string
}

export function Button({
  children,
  href,
  variant = 'primary',
  className,
  download,
  external,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], className)

  if (!href) {
    return (
      <button type="button" className={classes} onClick={onClick} {...rest}>
        {children}
      </button>
    )
  }

  // Downloads and external links need a plain anchor; next/link would try to
  // client-navigate a PDF.
  if (download || external) {
    return (
      <a
        href={href}
        className={classes}
        {...(download ? { download: '' } : {})}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  )
}

/* ── Inline glyphs. Kept local so the site ships no icon dependency. ── */

export function ArrowDown({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      className={cn('size-4 transition-transform duration-200 group-hover:translate-y-0.5', className)}
    >
      <path d="M8 2v12m0 0 4.5-4.5M8 14l-4.5-4.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      className={cn('size-4 transition-transform duration-200 group-hover:translate-x-0.5', className)}
    >
      <path d="M2 8h12m0 0-4.5-4.5M14 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      className={cn(
        'size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
        className,
      )}
    >
      <path d="M4 12 12 4m0 0H5.5M12 4v6.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
