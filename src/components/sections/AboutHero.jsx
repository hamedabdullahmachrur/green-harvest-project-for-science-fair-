import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { ABOUT_HERO } from '../../data'

export default function AboutHero() {
  const { t } = useLanguage()
  return (
    <section className="relative pt-20 pb-20 overflow-hidden"
      style={{ background: 'linear-gradient(135deg,#2E7D32 0%,#1B5E20 100%)' }}>
      <div className="absolute -top-32 -left-32 w-[450px] h-[450px] rounded-full bg-secondary/20 blur-[80px] pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-[300px] h-[300px] rounded-full bg-accent/20 blur-[60px] pointer-events-none" />
      <div className="container-main relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22,1,0.36,1] }}
        >
          <p className="label-tag text-secondary mb-4">{t(ABOUT_HERO.label)}</p>
          <h1 className="font-heading font-black text-white mb-5"
            style={{ fontSize: 'clamp(2rem,5vw,3.5rem)' }}>{t(ABOUT_HERO.title)}</h1>
          <p className="text-white/80 text-lg leading-relaxed max-w-xl mx-auto">{t(ABOUT_HERO.desc)}</p>
        </motion.div>
      </div>
    </section>
  )
}
