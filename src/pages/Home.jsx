import PageTransition from '../components/PageTransition'
import HeroSection from '../components/sections/HeroSection'
import ProblemsSection from '../components/sections/ProblemsSection'
import WorkflowSection from '../components/sections/WorkflowSection'
import InnovationsSection from '../components/sections/InnovationsSection'
import FaqSection from '../components/sections/FaqSection'
import BusinessModelSection from '../components/sections/BusinessModelSection'
import SocialImpactSection from '../components/sections/SocialImpactSection'
import FutureVisionSection from '../components/sections/FutureVisionSection'

export default function Home() {
  return (
    <PageTransition>
      <HeroSection />
      <ProblemsSection />
      <WorkflowSection />
      <InnovationsSection />
      
      <BusinessModelSection />
      <SocialImpactSection />
      {/* <FutureVisionSection /> */}
      <FaqSection />
    </PageTransition>
  )
}
