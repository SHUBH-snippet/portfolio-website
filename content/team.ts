/**
 * Copy for the "How I work" section.
 *
 * This is the section almost no early-career portfolio has, and the one that
 * decides a full-time hire. A grid of projects answers "can you build it"; a
 * manager also needs "will code review with you be productive, will you write
 * things down, what do you do when the ticket is wrong." These four practices
 * are the answer, each written as a claim with a concrete tell — the specific,
 * checkable behaviour is what separates this from a list of adjectives.
 *
 * Written for someone with one internship rather than five years of tenure. Each
 * one is a habit I can point at evidence for, including the one that admits a
 * gap: a practice nobody can check is indistinguishable from an adjective.
 */

export interface Practice {
  /** Two-digit index, mono. Matches the SectionLabel register. */
  n: string
  title: string
  /** Two sentences. The first states the practice; the second is the tell —
   *  the observable thing I actually do, which is what makes it falsifiable. */
  body: string
}

export const team = {
  label: 'How I work',
  headline: 'The parts that don’t',
  headlineAccent: 'show up in a screenshot.',
  lead: 'A portfolio can show what I built. It can’t show what I’m like in a review, or on the day the requirements turn out to be wrong. These are the habits I’d want a teammate to be able to count on — stated plainly enough to be held to, including the one that is still a gap.',
  practices: [
    {
      n: '01',
      title: 'I write down why, not just what',
      body: 'Each of the four write-ups on this site ends with what I would do differently, because the reasoning is the part that decays fastest. When a choice looks wrong six months later, having the tradeoff written down is what makes it a decision to revisit instead of an argument to start over.',
    },
    {
      n: '02',
      title: 'I ask the awkward question on day one',
      body: 'Ambiguity does not get cheaper by waiting. At Bangmetric the fastest improvement I made to a form was asking a process owner what a mandatory field was actually used for — the answer was nothing, and it was removed rather than automated.',
    },
    {
      n: '03',
      title: 'I try to break my own work first',
      body: 'Before anything is called done I go looking for the empty state, the double submit, the number that only looks right — which is how the checkout race and the off-by-one month boundary in these projects were found. My automated coverage is thinner than I want it to be, and that is the honest gap I am closing rather than one I would rather you not ask about.',
    },
    {
      n: '04',
      title: 'A correction is information, not a verdict',
      body: 'Six months as the most junior person in the room is good training for hearing "that is not how we do it here" without treating it as an argument to win. I would rather be told my approach is wrong on day one than be quietly right on my own for a fortnight.',
    },
  ] satisfies Practice[],
}
