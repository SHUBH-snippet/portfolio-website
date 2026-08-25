import { FEATURED_SLUG } from './work/projects'

/**
 * Copy for the Approach section — the centerpiece.
 *
 * The framing matters as much as the diagram. Left unexplained, an
 * architecture diagram on a portfolio reads as decoration; a visitor has to be
 * told, in one sentence, that the boxes are clickable and that what is behind
 * them is judgment rather than a stack list.
 */
export const approach = {
  label: 'Approach',
  /** Rendered as two lines; the second carries the accent. */
  headline: 'A stack list is a claim.',
  headlineAccent: 'A tradeoff is evidence.',
  lead: 'Below is a system I built, node by node. Every highlighted box was a decision — what forced it, what I picked it over, what it cost, and what I would do differently now. That last one is where the actual engineering is, and it is the part a CV has no room for.',
  /** Tells the visitor the diagram is interactive, and that the keyboard works. */
  hint: 'Click a node — or tab in and use ← →',
  featured: FEATURED_SLUG,
}
