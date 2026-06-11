import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { HERO, HERO_STATS, HERO_BADGES, UI } from '../../data'
import FarmIllustration from '../FarmIllustration'

const c = { hidden:{}, show:{ transition:{ staggerChildren:0.11 } } }
const it = { hidden:{opacity:0,y:24}, show:{opacity:1,y:0,transition:{duration:0.55,ease:[0.22,1,0.36,1]}} }

export default function HeroSection() {
  const { t } = useLanguage()
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      style={{ background:'linear-gradient(150deg,#F8FFF8 0%,#E8F5E9 55%,#C8E6C9 100%)' }}>
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-secondary/20 blur-[80px] pointer-events-none"/>
      <div className="absolute -bottom-32 -left-32 w-[380px] h-[380px] rounded-full bg-accent/20 blur-[70px] pointer-events-none"/>

      <div className="container-main w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-16 md:py-0">
        {/* Left */}
        <motion.div variants={c} initial="hidden" animate="show">
          <motion.div variants={it}>
            <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary font-bold text-[13px] tracking-wide uppercase rounded-full px-4 py-2 mb-6">
              <Icons.Leaf size={14}/>{t(HERO.badge)}
            </span>
          </motion.div>

          <motion.div variants={it}>
            <h1 className="font-heading font-black leading-[1.05] mb-3" style={{ fontSize:'clamp(40px,7vw,72px)' }}>
              <span className="text-primary">{t(HERO.titleLine1)}</span><br/>
              <span className="text-ink">{t(HERO.titleLine2)}</span>
            </h1>
            <p className="font-heading font-bold tracking-[3px] uppercase text-secondary mb-5"
               style={{ fontSize:'clamp(13px,2vw,18px)' }}>{t(HERO.subtitle)}</p>
          </motion.div>

          <motion.div variants={it}>
            <p className="text-ink text-xl font-semibold mb-2 leading-snug">{t(HERO.heading)}</p>
            <p className="section-sub max-w-md mb-9">{t(HERO.desc)}</p>
          </motion.div>

          <motion.div variants={it} className="flex flex-wrap gap-3 mb-10">
            <a href="#solution" onClick={e=>{ e.preventDefault(); document.getElementById('solution')?.scrollIntoView({behavior:'smooth'}) }} className="btn-primary">
              {t(UI.exploreSolution)}<ArrowRight size={17}/>
            </a>
            <Link to="/about" className="btn-outline">{t(UI.learnMore)}</Link>
          </motion.div>

          {/* <motion.div variants={it} className="flex flex-wrap gap-8 pt-8 border-t border-ink-border">
            {HERO_STATS.map((s, i) => (
              <div key={i}>
                <p className="font-heading font-black text-[22px] text-primary leading-none">{t(s.value)}</p>
                <p className="text-sm text-ink-muted mt-0.5">{t(s.label)}</p>
              </div>
            ))}
          </motion.div> */}
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity:0, x:40 }} animate={{ opacity:1, x:0 }}
          transition={{ duration:0.7, delay:0.2, ease:[0.22,1,0.36,1] }}
          className="relative flex justify-center"
        >
          <FarmIllustration/>
          {HERO_BADGES.map(({ icon, label, color, delay, pos }) => {
            const LucideIcon = Icons[icon] ?? Icons.Leaf
            return (
              <motion.div key={icon}
                initial={{ opacity:0, scale:0.8 }}
                animate={{ opacity:1, scale:1, y:[0,-10,0] }}
                transition={{ opacity:{duration:0.4,delay:delay+0.6}, scale:{duration:0.4,delay:delay+0.6}, y:{duration:3,repeat:Infinity,ease:'easeInOut',delay} }}
                className={`absolute ${pos} flex items-center gap-2 text-white rounded-full px-3.5 py-2 shadow-lg font-bold text-xs whitespace-nowrap z-10`}
                style={{ background:color }}
              >
                <LucideIcon size={13}/>{t(label)}
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
