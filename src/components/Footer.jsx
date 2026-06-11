import { Link } from 'react-router-dom'
import { Leaf } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { NAV_ITEMS, FOOTER } from '../data'

const SOCIAL = ['🌍', '📘', '📸', '🐦']

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="bg-[#0A1F0C] text-white/70 pt-16 pb-8">
      <div className="container-main">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand — Logo FIXED ENGLISH */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Leaf size={20} className="text-white" />
              </div>
              <div>
                <p className="font-heading font-extrabold text-[17px] text-white leading-none">Green Harvest</p>
                <p className="font-heading font-medium text-[10px] text-secondary tracking-[2px] uppercase">Farm to Home</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-white/60 max-w-[220px]">{t(FOOTER.tagline)}</p>
            <div className="flex gap-2.5 mt-5">
              {SOCIAL.map((icon, i) => (
                <div key={i} className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center cursor-pointer text-base hover:bg-secondary/30 transition-colors">{icon}</div>
              ))}
            </div>
          </div>

          {/* Quick Links — LABELS FIXED ENGLISH */}
          <div>
            <h4 className="font-heading font-bold text-[15px] text-white mb-4">{t(FOOTER.quickLinks)}</h4>
            {NAV_ITEMS.map(({ label, path }) => (
              <Link key={path} to={path} className="block text-sm text-white/60 hover:text-secondary transition-colors mb-2.5">
                {label /* FIXED ENGLISH */}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-[15px] text-white mb-4">{t(FOOTER.contact)}</h4>
            {[
              ['📞', '+8801878-588169' ],
              [ '✉️', 'bahs104057@gmail.com' ],
              ['📍', t({ en: 'Chattogram  ,Bangladesh', bn: 'চট্টগ্রাম , বাংলাদেশ' })],
            ].map(([icon, val]) => (
              <div key={val} className="flex items-center gap-2.5 text-sm mb-3">
                <span>{icon}</span><span>{val}</span>
              </div>
            ))}
          </div>

          {/* Team */}
          <div>
            <h4 className="font-heading font-bold text-[15px] text-white mb-4">{t(FOOTER.team)}</h4>
            <p className="text-sm text-white/60 whitespace-pre-line leading-7">{t(FOOTER.teamBody)}</p>
            <div className="mt-4 bg-secondary/20 border border-secondary/30 rounded-xl px-3.5 py-2.5 text-sm text-secondary font-medium">
              {t(FOOTER.badge)}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-white/40">{t(FOOTER.copy)}</p>
          <p className="text-xs text-secondary font-medium">{t(FOOTER.love)}</p>
        </div>
      </div>
    </footer>
  )
}
