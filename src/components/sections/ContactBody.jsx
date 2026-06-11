import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle2 } from 'lucide-react'
import * as Icons from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import Reveal from '../Reveal'
import { CONTACT_FORM, CONTACT_INFO, CONTACT_TEAM_CARD, UI } from '../../data'

function InputField({ label, id, type = 'text', placeholder, value, onChange }) {
  const [focused, setFocused] = useState(false)
  return (
    <div className="mb-5">
      <label htmlFor={id} className="block font-semibold text-sm text-ink mb-2">{label}</label>
      <input
        id={id} type={type} placeholder={placeholder} value={value} onChange={onChange}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        className="w-full px-4 py-3.5 rounded-2xl border bg-white text-sm outline-none transition-all duration-200"
        style={{
          borderColor: focused ? '#2E7D32' : '#D8EDD8',
          boxShadow:   focused ? '0 0 0 3px rgba(46,125,50,0.12)' : 'none',
        }}
      />
    </div>
  )
}

export default function ContactBody() {
  const { t } = useLanguage()
  const [form, setForm]         = useState({ name: '', email: '', message: '' })
  const [sent, setSent]         = useState(false)
  const [msgFocused, setMsgFocused] = useState(false)

  const update = (f) => (e) => setForm(p => ({ ...p, [f]: e.target.value }))

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section className="section bg-surface">
      <div className="container-main">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

          {/* ── Form ── */}
          <Reveal>
            <div className="card p-9">
              <h2 className="font-heading font-extrabold text-2xl text-ink mb-2">{t(CONTACT_FORM.title)}</h2>
              <p className="text-ink-muted text-sm mb-7">{t(CONTACT_FORM.sub)}</p>

              <AnimatePresence>
                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                    className="flex items-center gap-3 bg-[#E8F5E9] border border-secondary rounded-2xl px-5 py-3.5 mb-6 text-primary font-semibold text-sm"
                  >
                    <CheckCircle2 size={18} />{t(CONTACT_FORM.success)}
                  </motion.div>
                )}
              </AnimatePresence>

              <InputField id="name"  label={t(CONTACT_FORM.nameLabel)}  placeholder={t(CONTACT_FORM.namePH)}  value={form.name}  onChange={update('name')} />
              <InputField id="email" label={t(CONTACT_FORM.emailLabel)} placeholder={t(CONTACT_FORM.emailPH)} value={form.email} onChange={update('email')} type="email" />

              <div className="mb-6">
                <label htmlFor="msg" className="block font-semibold text-sm text-ink mb-2">{t(CONTACT_FORM.msgLabel)}</label>
                <textarea id="msg" rows={5}
                  placeholder={t(CONTACT_FORM.msgPH)}
                  value={form.message} onChange={update('message')}
                  onFocus={() => setMsgFocused(true)} onBlur={() => setMsgFocused(false)}
                  className="w-full px-4 py-3.5 rounded-2xl border bg-white text-sm outline-none transition-all duration-200 resize-y"
                  style={{
                    borderColor: msgFocused ? '#2E7D32' : '#D8EDD8',
                    boxShadow:   msgFocused ? '0 0 0 3px rgba(46,125,50,0.12)' : 'none',
                  }}
                />
              </div>

              <button onClick={handleSubmit} className="btn-primary w-full justify-center">
                <Send size={16} />{t(UI.sendMessage)}
              </button>
            </div>
          </Reveal>

          {/* ── Info ── */}
          <Reveal delay={0.15}>
            <div className="rounded-3xl p-8 text-center mb-8 border border-ink-border"
              style={{ background: 'linear-gradient(135deg,#E8F5E9,#F1F8F1)' }}>
              <div className="text-6xl mb-3">🌿</div>
              {/* Logo fixed English */}
              <h3 className="font-heading font-bold text-xl text-ink mb-1">Green Harvest</h3>
              <p className="text-ink-muted text-sm">{t({ en: 'Science Fair Project 2026', bn: 'বিজ্ঞান মেলা প্রকল্প ২০২৬' })}</p>
            </div>

            <div className="divide-y divide-ink-border">
              {CONTACT_INFO.map((item, i) => {
                const LucideIcon = Icons[item.icon] ?? Icons.Info
                const value = typeof item.value === 'object' ? t(item.value) : item.value
                return (
                  <div key={i} className="flex items-center gap-4 py-4">
                    <div className="icon-box w-11 h-11 rounded-xl flex-shrink-0" style={{ background: `${item.color}15` }}>
                      <LucideIcon size={20} style={{ color: item.color }} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-ink-muted uppercase tracking-wide mb-0.5">{t(item.label)}</p>
                      <p className="font-semibold text-[15px] text-ink">{value}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 rounded-2xl p-5 border border-ink-border"
              style={{ background: 'linear-gradient(135deg,#E8F5E9,#F1F8F1)' }}>
              <h4 className="font-heading font-bold text-primary text-[15px] mb-2">{t(CONTACT_TEAM_CARD.title)}</h4>
              <p className="text-ink-muted text-sm leading-7">
                {t(CONTACT_TEAM_CARD.cat)}<br />
                {t(CONTACT_TEAM_CARD.school)}<br />
                {t(CONTACT_TEAM_CARD.advisor)}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
