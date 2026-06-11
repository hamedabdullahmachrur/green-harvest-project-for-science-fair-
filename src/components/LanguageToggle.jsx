import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { LANG_LABELS } from '../data'

export default function LanguageToggle({ compact = false }) {
  const { lang, setLang } = useLanguage()

  return (
    <div className="lang-toggle" title="Switch language / ভাষা পরিবর্তন করুন">
      {['en', 'bn'].map((l) => (
        <motion.button
          key={l}
          onClick={() => setLang(l)}
          className={`lang-opt ${lang === l ? 'lang-opt-active' : 'lang-opt-inactive'}`}
          whileTap={{ scale: 0.92 }}
          layout
        >
          {compact
            ? (l === 'en' ? '🇬🇧' : '🇧🇩')
            : `${l === 'en' ? '🇬🇧 ' : '🇧🇩 '}${LANG_LABELS[l]}`}
        </motion.button>
      ))}
    </div>
  )
}
