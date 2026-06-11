import SectionHeader from '../SectionHeader'
import Reveal from '../Reveal'
import ImpactCard from './ImpactCard'
import { IMPACT_SECTION, IMPACT_STATS } from '../../data'

export default function SocialImpactSection() {
  return (
    <section
      className="section relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg,#2E7D32 0%,#1B5E20 100%)',
      }}
    >
      {/* Background Effects */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-secondary/25 blur-[70px] pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-accent/20 blur-[60px] pointer-events-none" />

      <div className="container-main relative z-10">
        {/* Section Title & Description from data.js */}
        <SectionHeader
          label={IMPACT_SECTION.label}
          title={IMPACT_SECTION.title}
          sub={IMPACT_SECTION.sub}
          light
        />

        {/* Impact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {IMPACT_STATS.map((item, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <ImpactCard {...item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}