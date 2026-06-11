import { CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import Reveal from '../Reveal'
import { WHY_ORGANIC } from '../../data'

export default function WhyOrganic() {
  const { t } = useLanguage()
  return (
    <section className="section bg-white">
      <div className="container-main">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <Reveal>
            <p className="label-tag mb-3">{t(WHY_ORGANIC.label)}</p>
            <h2 className="section-title mb-5">{t(WHY_ORGANIC.title)}</h2>
            <p className="section-sub mb-7">{t(WHY_ORGANIC.desc)}</p>
            <ul className="space-y-3.5">
              {WHY_ORGANIC.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-ink-muted text-[15px] leading-relaxed">{t(pt)}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-3xl p-10 text-center border border-ink-border"
              style={{ background: 'linear-gradient(135deg,#E8F5E9,#F1F8F1)' }}>
              <div className="text-7xl mb-5">🌱</div>
              <p className="font-heading font-black text-primary leading-none mb-1"
                style={{ fontSize: 'clamp(3rem,8vw,5rem)' }}>
                {t({ en: '100%', bn: '১০০%' })}
              </p>
              <p className="font-heading font-bold text-xl text-ink mb-1">{t(WHY_ORGANIC.certified)}</p>
              <p className="text-ink-muted text-sm">{t(WHY_ORGANIC.verified)}</p>
              <div className="mt-7 pt-7 border-t border-ink-border flex justify-center gap-8">
                {WHY_ORGANIC.stats.map((s, i) => (
                  <div key={i}>
                    <p className="font-heading font-extrabold text-xl text-primary">{t(s.v)}</p>
                    <p className="text-xs text-ink-muted">{t(s.l)}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
