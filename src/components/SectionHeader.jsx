import Reveal from './Reveal'
import { useLanguage } from '../context/LanguageContext'

export default function SectionHeader({ label, title, sub, center = true, light = false }) {
  const { t } = useLanguage()
  return (
    <Reveal className={`mb-14 ${center ? 'text-center' : ''}`}>
      {label && <p className={`label-tag mb-3 ${light ? 'text-secondary' : ''}`}>{t(label)}</p>}
      <h2 className={`section-title mb-4 ${center ? 'mx-auto' : ''} ${light ? 'text-white' : ''}`}>{t(title)}</h2>
      {sub && <p className={`section-sub ${center ? 'mx-auto max-w-lg' : 'max-w-xl'} ${light ? 'text-white/70' : ''}`}>{t(sub)}</p>}
    </Reveal>
  )
}
