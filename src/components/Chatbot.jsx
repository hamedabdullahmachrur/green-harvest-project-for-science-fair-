import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, X, Send } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { CHATBOT } from '../data'

const matchKey = (msg) => {
  const m = msg.toLowerCase()
  if (m.match(/hello|hi|hey|salaam|salam|নমস্কার|সালাম/)) return 'hello'
  if (m.match(/organic|chemical|pesticide|জৈব|কীটনাশক|রাসায়নিক/))  return 'organic'
  if (m.match(/quality|check|inspect|গুণমান|পরীক্ষা|মান/))          return 'quality'
  if (m.match(/subscri|box|week|month|সাবস্ক্রিপশন|বক্স|সাপ্তাহিক/)) return 'subscription'
  if (m.match(/farmer|income|fair|কৃষক|আয়|মূল্য/))                  return 'farmer'
  if (m.match(/deliver|transport|ডেলিভারি|পরিবহন/))                  return 'delivery'
  if (m.match(/price|cost|দাম|মূল্য|সস্তা/))                         return 'price'
  return 'default'
}

export default function Chatbot() {
  const { t, lang } = useLanguage()
  const [open,  setOpen]  = useState(false)
  const [msgs,  setMsgs]  = useState([])
  const [input, setInput] = useState('')
  const endRef = useRef(null)

  // Reset welcome message when language changes
  useEffect(() => {
    setMsgs([{ from: 'bot', text: t(CHATBOT.welcome) }])
  }, [lang])

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs])

  const send = (text) => {
    const txt = (text ?? input).trim()
    if (!txt) return
    setInput('')
    setMsgs(m => [...m, { from: 'user', text: txt }])
    setTimeout(() => {
      const key = matchKey(txt)
      setMsgs(m => [...m, { from: 'bot', text: t(CHATBOT.responses[key]) }])
    }, 550)
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{   opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22,1,0.36,1] }}
            className="fixed bottom-24 right-6 z-50 w-[340px] max-sm:w-[calc(100vw-32px)] max-sm:right-4 rounded-2xl shadow-[0_16px_60px_rgba(0,0,0,0.18)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-secondary px-5 py-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <Bot size={19} className="text-white"/>
              </div>
              <div className="flex-1">
                <p className="font-bold text-white text-[15px] leading-none">{t(CHATBOT.name)}</p>
                <p className="text-white/75 text-xs mt-0.5">{t(CHATBOT.online)}</p>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white transition-colors">
                <X size={18}/>
              </button>
            </div>

            {/* Messages */}
            <div className="bg-white flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-2.5 max-h-[280px]">
              {msgs.map((m, i) => (
                <div key={i} className={`text-sm leading-relaxed px-3.5 py-2.5 rounded-2xl max-w-[88%] whitespace-pre-wrap ${
                  m.from === 'bot'
                    ? 'bg-[#F0FAF0] text-ink self-start rounded-tl-sm'
                    : 'bg-primary text-white self-end rounded-tr-sm'
                }`}>{m.text}</div>
              ))}
              <div ref={endRef}/>
            </div>

            {/* Quick chips — bilingual */}
            <div className="bg-white px-4 pb-2 pt-2 border-t border-ink-border flex flex-wrap gap-1.5">
              {CHATBOT.chips.map((chip, i) => (
                <button key={i} onClick={() => send(t(chip))}
                  className="text-[11px] font-bold text-primary bg-primary/10 hover:bg-primary/20 rounded-full px-3 py-1 transition-colors">
                  {t(chip)}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="bg-[#F8FFF8] border-t border-ink-border px-3 py-3 flex gap-2 items-center">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
                placeholder={t(CHATBOT.name === 'en' ? 'Ask something…' : { en:'Ask something…', bn:'কিছু জিজ্ঞেস করুন…' })}
                className="flex-1 bg-white border border-ink-border rounded-full px-4 py-2 text-sm outline-none focus:border-primary transition-colors"
              />
              <button onClick={() => send()} className="w-9 h-9 rounded-full bg-primary flex items-center justify-center hover:bg-primary-dark transition-colors flex-shrink-0">
                <Send size={15} className="text-white"/>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary shadow-green flex items-center justify-center border-2 border-white"
        aria-label="Open AI chatbot"
      >
        <AnimatePresence mode="wait">
          {open
            ? <motion.span key="x"   initial={{rotate:-90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:90,opacity:0}}  transition={{duration:0.2}}><X   size={22} className="text-white"/></motion.span>
            : <motion.span key="bot" initial={{rotate:90,opacity:0}}  animate={{rotate:0,opacity:1}} exit={{rotate:-90,opacity:0}} transition={{duration:0.2}}><Bot size={24} className="text-white"/></motion.span>
          }
        </AnimatePresence>
      </motion.button>
    </>
  )
}
