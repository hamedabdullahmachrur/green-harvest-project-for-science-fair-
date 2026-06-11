import PageTransition from '../components/PageTransition'
import AboutHero from '../components/sections/AboutHero'
import MissionVision from '../components/sections/MissionVision'
import WhyOrganic from '../components/sections/WhyOrganic'
import TeamSection from '../components/sections/TeamSection'
import FutureGoals from '../components/sections/FutureGoals'

export default function About() {
  return (
    <PageTransition>
      <AboutHero />
      <MissionVision />
      <WhyOrganic />
      <TeamSection />
      <FutureGoals />
    </PageTransition>
  )
}
