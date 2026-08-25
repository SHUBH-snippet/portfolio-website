'use client'

import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import type { Project } from '@/content/work/projects'
import { HoverVideo } from './HoverVideo'
import { ArrowRight, ArrowUpRight } from '@/components/ui/Button'

/**
 * One project card.
 *
 * Two structural decisions:
 *
 * **The poster arrives as `children`.** This component is a Client Component —
 * it owns pointer state — but the poster is generated markup that never changes.
 * Passing a server-rendered `<PosterArt>` down as children keeps the generator
 * (and its PRNG) out of the client bundle entirely; only its SVG output crosses.
 *
 * **The card is not a link.** It holds up to three of them, and nesting anchors
 * is invalid. Instead the title is the link and its `::after` spans the whole
 * card, so the entire surface is clickable while the tab order still contains
 * exactly the links a keyboard user would expect. The action row is lifted above
 * that overlay with `z-10`.
 */
export function ProjectCard({
  project,
  children,
}: {
  project: Project
  children: ReactNode
}) {
  const [hovered, setHovered] = useState(false)
  const href = `/work/${project.slug}`

  return (
    <article
      // Pointer state drives the video, so a tap on a phone must not arm it —
      // the visitor is navigating, not previewing.
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') setHovered(true)
      }}
      onPointerLeave={() => setHovered(false)}
      className="group relative flex w-full flex-col overflow-hidden rounded-md border border-line bg-surface/40 transition-[transform,border-color,background-color] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-2 hover:border-line-bright hover:bg-surface focus-within:border-line-bright"
    >
      <div className="relative border-b border-line">
        <HoverVideo src={`/work/${project.slug}.mp4`} active={hovered} className="aspect-16/10">
          {children}
        </HoverVideo>

        {/* Declared, not implied. A written case study presented as shipped work
            would undermine every other claim on the page. */}
        {project.sample && (
          <span className="absolute left-3 top-3 rounded-sm border border-line-bright bg-canvas/85 px-2 py-1 font-mono text-label uppercase text-muted backdrop-blur-sm">
            Sample case study
          </span>
        )}

        <span className="absolute right-3 top-3 font-mono text-label uppercase text-dim tnum">
          {project.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-h3 font-medium tracking-tight text-ink">
          <Link
            href={href}
            className="transition-colors duration-200 after:absolute after:inset-0 after:content-[''] group-hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-sm border border-line bg-canvas/50 px-2 py-1 font-mono text-label uppercase text-dim"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 font-mono text-xs sm:mt-6">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
            >
              Live
              <span className="sr-only"> demo — {project.title}</span>
              <ArrowUpRight />
            </a>
          )}

          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
            >
              Code
              <span className="sr-only"> repository — {project.title}</span>
              <ArrowUpRight />
            </a>
          )}

          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
          >
            Read the build
            {/* Four cards means four links reading "Read the build". Listing
                links out of context is a normal way to navigate, so the name
                has to be unique — appended rather than aria-label'd, so the
                visible text still matches what voice control can say. */}
            <span className="sr-only"> — {project.title}</span>
            <ArrowRight />
          </Link>
        </div>
      </div>
    </article>
  )
}
