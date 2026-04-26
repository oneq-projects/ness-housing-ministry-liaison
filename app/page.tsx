import { Architecture } from '@/components/architecture'
import { Benefits } from '@/components/benefits'
import { FinalCta } from '@/components/final-cta'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { ProblemSolution } from '@/components/problem-solution'
import { Steps } from '@/components/steps'
import { Timeline } from '@/components/timeline'

export default function Page() {
  return (
    <>
      <Hero />
      <ProblemSolution />
      <Steps />
      <Benefits />
      <Architecture />
      <Timeline />
      <FinalCta />
      <Footer />
    </>
  )
}
