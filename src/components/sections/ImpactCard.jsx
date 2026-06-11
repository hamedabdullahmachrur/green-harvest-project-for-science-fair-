import * as Icons from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

export default function ImpactCard({
  icon,
  color,
  title,
  desc,
}) {
    
  const { lang  } = useLanguage()

  const Icon = Icons[icon]
  console.log(title, lang ) // {en: 'Eco-Friendly Agriculture', bn: 'পরিবেশবান্ধব কৃষিতে উৎসাহ'} undefined

  return (
    <div className="bg-white/15 backdrop-blur-md rounded-3xl p-8 border border-white/10 text-center hover:-translate-y-2 transition-all duration-300">
      <div
        className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6"
        style={{
          backgroundColor: `${color}20`,
          border: `2px solid ${color}40`,
        }}
      >
        {Icon && (
          <Icon
            size={30}
            style={{ color }}
          />
        )}
      </div>

      <h3 className="text-2xl font-bold text-white mb-3">
        {title[lang ]}
      </h3>

      <p className="text-white/80 leading-relaxed">
        {desc[lang ]}
      </p>
    </div>
  )
}