import { useLanguage } from '../../context/LanguageContext'
import SectionHeader from '../SectionHeader'
import Reveal from '../Reveal'
import { FUTURE_GOALS_SECTION, FUTURE_GOALS } from '../../data'

export default function FutureGoals() {
  const { t } = useLanguage()
  return (
    <section className="section relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg,#2E7D32 0%,#1B5E20 100%)' }}>
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-secondary/25 blur-[70px] pointer-events-none" />
      <div className="container-main relative z-10">
        <SectionHeader label={FUTURE_GOALS_SECTION.label} title={FUTURE_GOALS_SECTION.title} sub={FUTURE_GOALS_SECTION.sub} light />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-4xl mx-auto">
          {FUTURE_GOALS.map((g, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="glass rounded-3xl p-8 text-center border border-white/20 h-full flex flex-col items-center">
                <div className="text-5xl mb-5">{g.emoji}</div>
                <h3 className="font-heading font-bold text-white text-[18px] mb-3">{t(g.title)}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{t(g.desc)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
