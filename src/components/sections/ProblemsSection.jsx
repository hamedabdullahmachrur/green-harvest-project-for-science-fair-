import * as Icons from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import SectionHeader from '../SectionHeader'
import Reveal from '../Reveal'
import { PROBLEMS_SECTION, PROBLEMS } from '../../data'

export default function ProblemsSection() {
  const { t } = useLanguage()
  return (
    <section className="section bg-white">
      <div className="container-main">
        <SectionHeader label={PROBLEMS_SECTION.label} title={PROBLEMS_SECTION.title} sub={PROBLEMS_SECTION.sub} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROBLEMS.map((p, i) => {
            const LucideIcon = Icons[p.icon] ?? Icons.AlertCircle
            return (
              <Reveal key={i} delay={i * 0.1}>
                <div className="card p-7 h-full flex flex-col" style={{ borderTop: `3px solid ${p.color}` }}>
                  <div className="icon-box w-14 h-14 mb-5" style={{ background: p.bg }}>
                    <LucideIcon size={26} style={{ color: p.color }} />
                  </div>
                  <h3 className="font-heading font-bold text-[17px] text-ink mb-3">{t(p.title)}</h3>
                  <p className="text-ink-muted text-sm leading-relaxed flex-1">{t(p.desc)}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
