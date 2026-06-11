import * as Icons from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import SectionHeader from '../SectionHeader'
import Reveal from '../Reveal'
import { INNOVATIONS_SECTION, INNOVATIONS } from '../../data'

export default function InnovationsSection() {
  const { t } = useLanguage()
  return (
    <section className="section bg-white">
      <div className="container-main">
        <SectionHeader label={INNOVATIONS_SECTION.label} title={INNOVATIONS_SECTION.title} sub={INNOVATIONS_SECTION.sub} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INNOVATIONS.map((inn, i) => {
            const LucideIcon = Icons[inn.icon] ?? Icons.Box
            return (
              <Reveal key={i} delay={i * 0.1}>
                <div className="card p-8 text-center h-full flex flex-col items-center border" style={{ borderColor: `${inn.color}25` }}>
                  <div className="icon-box w-[72px] h-[72px] rounded-[22px] mb-5" style={{ background: `${inn.color}15` }}>
                    <LucideIcon size={32} style={{ color: inn.color }} />
                  </div>
                  <h3 className="font-heading font-bold text-[17px] text-ink mb-3">{t(inn.title)}</h3>
                  <p className="text-ink-muted text-sm leading-relaxed flex-1">{t(inn.desc)}</p>
                  {/* <div className="mt-5 text-xs font-bold tracking-wide uppercase px-3 py-1.5 rounded-full"
                    style={{ background: `${inn.color}12`, color: inn.color }}>
                    {t({ en: 'Learn More →', bn: 'আরও জানুন →' })}
                  </div> */}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
