/**
 * A status bar saying the site is still running on the scaffolded identity.
 *
 * ─── It removes itself ───────────────────────────────────────────────────────
 * Renders nothing once `content/profile.ts` holds real values, so setup has no
 * final step that reads "now go delete the banner". The edit that fixes the
 * problem is the edit that removes the warning.
 *
 * ─── Why a server component with no dismiss button ───────────────────────────
 * Dismissing needs state, state needs a client component, and a client component
 * for a message that should never be seen in production would spend part of the
 * home page's JS budget permanently — for a feature whose whole purpose is to
 * stop existing. It is also the wrong behaviour: this is a note to whoever is
 * setting the site up, and being able to hide it is being able to forget it.
 *
 * ─── Why the bottom ──────────────────────────────────────────────────────────
 * The nav is `fixed top-0`, so a bar above it in the document would simply be
 * covered. The bottom edge is free, and a problems bar pinned along the bottom is
 * where an editor would put this anyway — which is the aesthetic the site is
 * already working in. `layout.tsx` pads the body to match, so nothing is hidden
 * underneath it.
 */
export function SetupBar({ fields }: { fields: string[] }) {
  if (fields.length === 0) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-dashed border-line-bright bg-surface/95 backdrop-blur-md">
      {/* One line, always. `truncate` on the field list is what guarantees that,
          which is what lets layout.tsx reserve a fixed amount of body padding —
          a bar that wrapped to three lines on a phone would cover the content it
          was supposed to sit below. */}
      <p className="shell flex items-center gap-x-3 py-2.5 font-mono text-[0.6875rem] leading-relaxed">
        <span className="shrink-0 uppercase tracking-widest text-accent">Setup</span>
        <span className="shrink-0 text-muted">content/profile.ts</span>
        <span className="truncate text-dim">
          {fields.length} placeholder {fields.length === 1 ? 'field' : 'fields'}:{' '}
          {fields.join(', ')}
        </span>
      </p>
    </div>
  )
}
