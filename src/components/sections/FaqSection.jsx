import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import SectionHeader from '../SectionHeader'
import Reveal from '../Reveal'
import { FAQ_SECTION, FAQ_ITEMS } from '../../data'

function FaqItem({ q, a, isOpen, onToggle }) {
  const { t } = useLanguage()
  return (
    <div className="faq-item">
      <button
        onClick={onToggle}
        className="w-full flex justify-between items-center px-6 py-5 text-left hover:bg-[#F0FAF0] transition-colors duration-200 focus:outline-none"
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-[15px] text-ink pr-4">{t(q)}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.28, ease: 'easeInOut' }}
          className="flex-shrink-0"
        >
          <ChevronDown size={20} className="text-primary" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-ink-muted text-[15px] leading-relaxed">{t(a)}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FaqSection() {
  const [open, setOpen] = useState(null)
  return (
    <section className="section bg-surface">
      <div className="container-main max-w-3xl">
        <SectionHeader label={FAQ_SECTION.label} title={FAQ_SECTION.title} sub={FAQ_SECTION.sub} />
        {FAQ_ITEMS.map((item, i) => (
          <Reveal key={i} delay={i * 0.07}>
            <FaqItem
              q={item.q} a={item.a}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? null : i)}
            />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
