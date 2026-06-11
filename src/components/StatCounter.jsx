import { useInView } from 'framer-motion'
import { useRef } from 'react'
import * as Icons from 'lucide-react'
import useCounter from '../hooks/useCounter'
import { useLanguage } from '../context/LanguageContext'

const toBangla = (n) => String(n).replace(/[0-9]/g, d => '০১২৩৪৫৬৭৮৯'[d])

export default function StatCounter({ icon, title, value, suffix, desc, color }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const count  = useCounter(value, 2000, inView)
  const { lang, t } = useLanguage()
  const LucideIcon = Icons[icon] ?? Icons.TrendingUp
  const displayNum = lang === 'bn' ? toBangla(count) : count.toLocaleString()

  return (
    <div ref={ref} className="glass rounded-3xl p-8 text-center border border-white/20">
      <div className="icon-box w-16 h-16 rounded-[20px] mx-auto mb-4 border-2"
        style={{ background:`${color}28`, borderColor:`${color}50` }}>
        <LucideIcon size={28} style={{ color }} />
      </div>
      <p className="font-bold text-white leading-none mb-2" style={{ fontSize:'clamp(2rem,4vw,2.75rem)' }}>
        {displayNum}{suffix}
      </p>
      <p className="font-semibold text-[#C8E6C9] text-[15px] mb-1">{t(title)}</p>
      <p className="text-white/55 text-sm">{t(desc)}</p>
    </div>
  )
}
