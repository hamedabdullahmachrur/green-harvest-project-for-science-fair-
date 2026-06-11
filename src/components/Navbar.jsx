import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Leaf, Menu, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import LanguageToggle from './LanguageToggle'
import { NAV_ITEMS, UI } from '../data'

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const close = () => setMobileOpen(false)

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-surface/92 backdrop-blur-xl shadow-[0_2px_20px_rgba(0,0,0,0.08)]' : 'bg-transparent'
    }`}>
      <nav className="container-main flex items-center justify-between h-[68px]">

        {/* Logo — FIXED ENGLISH */}
        <Link to="/" onClick={close} className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-green group-hover:scale-105 transition-transform">
            <Leaf size={20} className="text-white" />
          </div>
          <div>
            <p className="font-heading font-extrabold text-[17px] text-primary leading-none">Green Harvest</p>
            <p className="font-heading font-medium text-[10px] text-ink-muted tracking-[2px] uppercase">Farm to Home</p>
          </div>
        </Link>

        {/* Desktop nav — NAV LABELS FIXED ENGLISH */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map(({ label, path }) => (
            <NavLink key={path} to={path} end={path === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {label /* FIXED ENGLISH */}
            </NavLink>
          ))}
          {/* Language toggle */}
          <LanguageToggle />
          <Link to="/contact" className="btn-primary text-sm py-2.5 px-5">
            {t(UI.getInvolved)}
          </Link>
        </div>

        {/* Mobile toggle */}
        <div className="md:hidden flex items-center gap-3">
          <LanguageToggle compact />
          <button onClick={() => setMobileOpen(o => !o)}
            className="p-2 rounded-xl text-primary hover:bg-primary/10 transition-colors" aria-label="Toggle menu">
            {mobileOpen ? <X size={24}/> : <Menu size={24}/>}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-surface/97 backdrop-blur-xl border-t border-ink-border"
          >
            <div className="container-main py-5 flex flex-col gap-4">
              {NAV_ITEMS.map(({ label, path }) => (
                <NavLink key={path} to={path} end={path === '/'} onClick={close}
                  className={({ isActive }) => `nav-link text-base${isActive ? ' active' : ''}`}>
                  {label /* FIXED ENGLISH */}
                </NavLink>
              ))}
              <Link to="/contact" onClick={close} className="btn-primary w-fit text-sm">
                {t(UI.getInvolved)}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
