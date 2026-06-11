import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import SectionHeader from '../SectionHeader'
import Reveal from '../Reveal'
import { WORKFLOW_SECTION, WORKFLOW_STEPS } from '../../data'

export default function WorkflowSection() {
  const { t } = useLanguage()
  return (
    <section className="section bg-surface" id="solution">
      <div className="container-main">
        <SectionHeader label={WORKFLOW_SECTION.label} title={WORKFLOW_SECTION.title} sub={WORKFLOW_SECTION.sub} />

        <div className="max-w-2xl mx-auto">
          {WORKFLOW_STEPS.map((step, i) => {
            const isLast = i === WORKFLOW_STEPS.length - 1
            return (
              <Reveal key={i} delay={i * 0.1}>
                <div className="flex gap-6 relative pb-0">
                  {/* Dot + dashed line */}
                  <div className="flex flex-col items-center flex-shrink-0 w-14">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: i * 0.1 }}
                      className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-2xl shadow-green z-10 ring-4 ring-white"
                    >
                      {step.emoji}
                    </motion.div>
                    {!isLast && (
                      <div className="flex-1 w-0.5 mt-1 mb-1" style={{
                        background: 'repeating-linear-gradient(to bottom,#66BB6A 0,#66BB6A 8px,transparent 8px,transparent 16px)',
                        minHeight: 48,
                      }} />
                    )}
                  </div>

                  {/* Card */}
                  <div className={`card flex gap-4 p-6 flex-1 ${isLast ? 'mb-0' : 'mb-5'} items-start`}>
                    <div className="flex-1">
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center font-bold text-[11px] flex-shrink-0">
                          {i + 1}
                        </span>
                        {/* TITLE IS FIXED ENGLISH — plain string, no t() */}
                        <h3 className="font-heading font-bold text-[17px] text-ink">{step.title}</h3>
                      </div>
                      {/* Description IS bilingual */}
                      <p className="text-ink-muted text-sm leading-relaxed">{t(step.desc)}</p>
                    </div>
                    <div
                      className="w-[80px] h-[64px] rounded-2xl flex-shrink-0 flex items-center justify-center text-4xl"
                      style={{ background: step.bg }}
                    >
                      {step.emoji}
                    </div>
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
