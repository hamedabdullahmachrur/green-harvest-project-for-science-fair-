import { motion } from 'framer-motion'
const v = { initial:{opacity:0,y:14}, animate:{opacity:1,y:0}, exit:{opacity:0,y:-8} }
export default function PageTransition({ children }) {
  return <motion.div variants={v} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.32, ease: [0.22,1,0.36,1] }}>{children}</motion.div>
}
