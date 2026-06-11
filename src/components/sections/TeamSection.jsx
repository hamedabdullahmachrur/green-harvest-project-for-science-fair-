import { useLanguage } from '../../context/LanguageContext'
import SectionHeader from '../SectionHeader'
import Reveal from '../Reveal'
import { TEAM_SECTION, TEAM_MEMBERS } from '../../data'

export default function TeamSection() {
  const { t } = useLanguage()
  return (
    <section className="section bg-surface">
      <div className="container-main">
        <SectionHeader label={TEAM_SECTION.label} title={TEAM_SECTION.title} sub={TEAM_SECTION.sub} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((m, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="card p-7 text-center h-full flex flex-col items-center">
                <div className="text-5xl mb-4">{m.emoji}</div>
                <h3 className="font-heading font-bold text-[17px] text-ink mb-1">{t(m.name)}</h3>
                <p className="font-semibold text-[13px] text-primary mb-3 uppercase tracking-wide">{t(m.role)}</p>
                <p className="text-ink-muted text-sm leading-relaxed">{t(m.desc)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
