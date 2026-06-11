import { useLanguage } from '../../context/LanguageContext'
import { Heart, Star } from 'lucide-react'
import Reveal from '../Reveal'
import { MISSION_VISION } from '../../data'

const ICONS = { Heart, Star }

export default function MissionVision() {
  const { t } = useLanguage()
  return (
    <section className="section bg-surface">
      <div className="container-main">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MISSION_VISION.map((item, i) => {
            const Icon = ICONS[item.icon]
            return (
              <Reveal key={i} delay={i * 0.15}>
                <div className="card p-9 h-full border-2" style={{ borderColor: `${item.color}28` }}>
                  <div className="icon-box w-14 h-14 rounded-2xl mb-5" style={{ background: item.bg }}>
                    <Icon size={28} style={{ color: item.color }} />
                  </div>
                  <p className="label-tag mb-2" style={{ color: item.color }}>{t(item.label)}</p>
                  <h2 className="font-heading font-extrabold text-2xl text-ink mb-4">{t(item.title)}</h2>
                  <p className="text-ink-muted leading-relaxed">{t(item.desc)}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
