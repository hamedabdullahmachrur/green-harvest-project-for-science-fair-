import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import PageTransition from '../components/PageTransition'
import { NOT_FOUND, UI } from '../data'

export default function NotFound() {
  const { t } = useLanguage()
  return (
    <PageTransition>
      <div className="min-h-screen bg-surface flex items-center justify-center px-6 pt-20">
        <div className="text-center max-w-md">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0], y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="text-8xl mb-6 inline-block"
          >🌿</motion.div>
          <h1 className="font-heading font-black text-primary mb-2"
            style={{ fontSize: 'clamp(5rem,15vw,8rem)', lineHeight: 1 }}>
            {t(NOT_FOUND.title)}
          </h1>
          <h2 className="font-heading font-bold text-2xl text-ink mb-4">{t(NOT_FOUND.h2)}</h2>
          <p className="text-ink-muted mb-8 leading-relaxed">{t(NOT_FOUND.desc)}</p>
          <Link to="/" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft size={18} />{t(UI.backHome)}
          </Link>
        </div>
      </div>
    </PageTransition>
  )
}
