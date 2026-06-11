import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import SectionHeader from '../SectionHeader'
import Reveal from '../Reveal'
import { FUTURE_SECTION, FUTURE_TIMELINE } from '../../data'

export default function FutureVisionSection() {
  const { t } = useLanguage()
  return (
    <section className="section bg-surface">
      <div className="container-main">
        <SectionHeader label={FUTURE_SECTION.label} title={FUTURE_SECTION.title} sub={FUTURE_SECTION.sub} />
        <div className="relative max-w-3xl mx-auto">
          {/* Centre spine — desktop */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 rounded-full hidden md:block"
            style={{ background: 'linear-gradient(to bottom,#2E7D32,#FBC02D)' }} />

          {FUTURE_TIMELINE.map((item, i) => {
            const isLeft = item.side === 'left'
            return (
              <Reveal key={i} delay={i * 0.12}>
                <div className={`relative flex mb-10 last:mb-0 ${isLeft ? 'md:justify-start' : 'md:justify-end'} justify-start`}>
                  {/* Centre dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 240, damping: 18, delay: i * 0.12 }}
                    className="hidden md:flex absolute left-1/2 top-6 -translate-x-1/2 z-10 w-5 h-5 rounded-full ring-4 ring-white"
                    style={{ background: item.color, boxShadow: `0 0 0 4px ${item.color}35` }}
                  />
                  {/* Card */}
                  <div className="card p-6 md:w-[44%] w-full border-t-[3px]"
                    style={{ borderTopColor: item.color }}>
                    <p className="font-heading font-black leading-none mb-2"
                      style={{ fontSize: 'clamp(2rem,5vw,2.5rem)', color: item.color }}>
                      {t(item.year)}
                    </p>
                    <h3 className="font-heading font-bold text-[17px] text-ink mb-2">{t(item.title)}</h3>
                    <p className="text-ink-muted text-sm leading-relaxed">{t(item.desc)}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
