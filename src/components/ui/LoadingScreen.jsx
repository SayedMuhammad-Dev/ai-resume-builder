import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MESSAGES = [
  { text: 'Analyzing job description...', duration: 1000 },
  { text: 'Tailoring your experience...', duration: 1500 },
  { text: 'Crafting your summary...', duration: 1500 },
  { text: 'Optimizing for ATS...', duration: 1000 },
  { text: 'Adding finishing touches...', duration: 1000 },
]

// Full-screen overlay shown while the resume is generated.
export default function LoadingScreen() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index >= MESSAGES.length - 1) return
    const t = setTimeout(() => setIndex((i) => i + 1), MESSAGES[index].duration)
    return () => clearTimeout(t)
  }, [index])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="no-print fixed inset-0 z-[200] flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm"
    >
      {/* Pulsing green logo/spinner */}
      <div className="relative mb-8 h-24 w-24">
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-primary/20"
          animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-3xl">✨</div>
      </div>

      <div className="h-8 text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="text-lg font-semibold text-dark"
          >
            {MESSAGES[index].text}
          </motion.p>
        </AnimatePresence>
      </div>

      <p className="mt-2 text-sm text-muted">Powered by Claude AI</p>
    </motion.div>
  )
}
