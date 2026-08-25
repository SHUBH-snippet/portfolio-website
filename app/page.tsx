import { Hero } from '@/components/home/Hero'
import { ProofStrip } from '@/components/home/ProofStrip'
import { WorkGrid } from '@/components/home/WorkGrid'
import { Approach } from '@/components/home/Approach'
import { StackSpine } from '@/components/home/StackSpine'
import { Experience } from '@/components/home/Experience'
import { TeamSection } from '@/components/home/TeamSection'
import { About } from '@/components/home/About'
import { HireBlock } from '@/components/home/HireBlock'

/**
 * The home page is one long scroll, ordered by the question a hiring manager is
 * asking at that depth:
 *
 *   Hero        what are you, and are you available?
 *   ProofStrip  any reason to keep scrolling?
 *   Work        can you actually build things?
 *   Approach    do you have judgment?          <- the differentiator
 *   Stack       do you know my stack?
 *   Experience  has anyone paid you to do it, and are you qualified?
 *   Team        will you be good to work with?
 *   About       who are you?
 *   Hire        how do I contact you?
 *
 * Experience sits after the evidence rather than before it, deliberately. Read
 * first, "six-month internship" is a ceiling; read after the work and the
 * reasoning, it is context. The section indices in each component (01, 02, …)
 * are manual, so inserting anything here means renumbering everything below it.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <WorkGrid />
      <Approach />
      <StackSpine />
      <Experience />
      <TeamSection />
      <About />
      <HireBlock />
    </>
  )
}
