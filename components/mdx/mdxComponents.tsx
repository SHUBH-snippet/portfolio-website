import Link from 'next/link'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { ArchitectureDiagram } from '@/components/work/ArchitectureDiagram'
import { ArrowUpRight } from '@/components/ui/Button'
import type { Architecture } from '@/lib/diagram'

/**
 * The MDX component map for a case study.
 *
 * Deliberately small. Everything that is only a matter of appearance — headings,
 * lists, tables, inline code, and the markup rehype-pretty-code emits around a
 * fence — is styled by the `.prose` rules in globals.css instead of being wrapped
 * in a component here. A map with twenty one-line wrappers in it is twenty places
 * for the article's typography to drift out of step with the rest of the site.
 *
 * What is left are the three things CSS genuinely cannot do: route a link, give a
 * heading a stable id, and render the diagram.
 *
 * It is a factory rather than a constant so `<Architecture />` can close over
 * this study's data. An author writing a case study should not have to pass the
 * architecture back into a component that already knows which page it is on.
 */
export function mdxComponents({
  architecture,
  slug,
}: {
  architecture: Architecture
  slug: string
}) {
  return {
    a: ProseLink,
    h2: (props: ComponentPropsWithoutRef<'h2'>) => <Heading level={2} {...props} />,
    h3: (props: ComponentPropsWithoutRef<'h3'>) => <Heading level={3} {...props} />,

    /** The centerpiece. `lib/work.ts` fails the build if a case study omits it. */
    Architecture: () => (
      <ArchitectureDiagram
        architecture={architecture}
        // Namespaces the SVG marker ids. The home page uses "home"; using the
        // slug here means two diagrams could coexist on one page without their
        // arrowheads colliding.
        idPrefix={slug}
        className="my-12"
      />
    ),
  }
}

/* ────────────────────────────────────────────────────────────────────────── */

function ProseLink({ href = '', children, ...rest }: ComponentPropsWithoutRef<'a'>) {
  // Anything not rooted at "/" or "#" leaves the site.
  const external = !/^[/#]/.test(href)

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className="group" {...rest}>
        {children}
        <ArrowUpRight className="ml-0.5 inline-block align-[-0.1em]" />
      </a>
    )
  }

  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  )
}

/**
 * Headings get an id derived from their own text, so a section of a case study
 * can be linked directly — the reason these pages have their own URLs in the
 * first place is that they get pasted into applications.
 *
 * The `#` sits inside the heading rather than floating in the margin: absolute
 * positioning outside the text box is what makes these vanish on mobile.
 */
function Heading({
  level,
  children,
  ...rest
}: { level: 2 | 3; children?: ReactNode } & Omit<ComponentPropsWithoutRef<'h2'>, 'children'>) {
  const Tag = level === 2 ? 'h2' : 'h3'
  const id = slugify(textOf(children))

  return (
    <Tag id={id || undefined} className="group/h scroll-mt-24" {...rest}>
      {children}
      {id && (
        <a
          href={`#${id}`}
          // Decorative for anyone reading linearly; the heading text is already
          // the link target. Hidden from the a11y tree rather than given a label
          // nobody needs to hear four times per page.
          aria-hidden
          tabIndex={-1}
          className="ml-2 font-mono text-accent opacity-0 transition-opacity group-hover/h:opacity-60 hover:!opacity-100"
        >
          #
        </a>
      )}
    </Tag>
  )
}

/** Flattens heading children to text. MDX hands over strings, or arrays of them
 *  once a heading contains inline code or emphasis. */
function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (node && typeof node === 'object' && 'props' in node) {
    const props = (node as { props?: { children?: ReactNode } }).props
    return textOf(props?.children)
  }
  return ''
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
