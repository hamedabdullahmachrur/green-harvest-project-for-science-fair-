import * as Icons from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import SectionHeader from '../SectionHeader'
import Reveal from '../Reveal'
import { BUSINESS_SECTION, BUSINESS_MODEL } from '../../data'

export default function BusinessModelSection() {
  const { t } = useLanguage()
  return (
    <section className="section bg-white">
      <div className="container-main">
        <SectionHeader label={BUSINESS_SECTION.label} title={BUSINESS_SECTION.title} sub={BUSINESS_SECTION.sub} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BUSINESS_MODEL.map((b, i) => {
            const LucideIcon = Icons[b.icon] ?? Icons.DollarSign
            return (
              <Reveal key={i} delay={i * 0.1}>
                <div className={`card p-7 h-full flex flex-col bg-gradient-to-b ${b.gradient} border border-ink-border`}>
                  <div className="icon-box w-14 h-14 rounded-2xl mb-5" style={{ background: `${b.accent}18` }}>
                    <LucideIcon size={26} style={{ color: b.accent }} />
                  </div>
                  <h3 className="font-heading font-bold text-[18px] text-ink mb-2">{t(b.title)}</h3>
                  <p className="text-ink-muted text-sm leading-relaxed flex-1">{t(b.desc)}</p>
                  <div className="mt-4 h-1 rounded-full w-10" style={{ background: b.accent }} />
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
