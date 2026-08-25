import { profile } from '@/content/profile'
import { cn } from '@/lib/cn'

/**
 * Availability signal. Driven entirely by `profile.available`, so the site
 * can't go stale and claim you're looking after you've been hired.
 *
 * The ping ring is pure CSS animation, so the global reduced-motion backstop
 * in globals.css neutralises it without any JS involvement.
 */
export function AvailabilityDot({ className }: { className?: string }) {
  if (!profile.available) {
    return (
      <span className={cn('relative flex size-2 shrink-0', className)}>
        <span className="size-2 rounded-full bg-dim" />
      </span>
    )
  }

  return (
    <span className={cn('relative flex size-2 shrink-0', className)}>
      <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
      <span className="relative size-2 rounded-full bg-accent" />
    </span>
  )
}

/** Full pill: dot + status text + location. */
export function AvailabilityPill({ className }: { className?: string }) {
  const status = profile.available ? 'Open to full-time roles' : 'Not currently looking'

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 py-1.5 pl-3 pr-4',
        'font-mono text-label uppercase text-muted backdrop-blur-sm',
        className,
      )}
    >
      <AvailabilityDot />
      <span className="text-ink">{status}</span>
      {/* Location and note are secondary — dropped on narrow screens so the
          pill never wraps or overflows. */}
      <span aria-hidden className="hidden text-line-bright sm:inline">
        /
      </span>
      <span className="hidden sm:inline">{profile.location}</span>
      {profile.available && (
        <>
          <span aria-hidden className="hidden text-line-bright md:inline">
            /
          </span>
          <span className="hidden md:inline">{profile.availabilityNote}</span>
        </>
      )}
    </div>
  )
}
