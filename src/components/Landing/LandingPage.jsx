import { motion } from 'framer-motion'

const features = [
  { icon: '🎯', title: 'AI Tailored', desc: 'Matches resume to job description' },
  { icon: '✅', title: 'ATS Friendly', desc: 'Optimized to pass tracking systems' },
  { icon: '⚡', title: 'Instant PDF', desc: 'Download in one click' },
]

// Animated CSS-only resume mockup shown on the right of the hero.
function ResumeMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: -2 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="relative mx-auto w-full max-w-sm"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="rounded-[16px] border border-gray-200 bg-white p-6 shadow-2xl"
      >
        <div className="mb-1 h-5 w-2/3 rounded bg-dark" />
        <div className="mb-3 h-3 w-1/2 rounded bg-primary" />
        <div className="mb-4 flex gap-2">
          <div className="h-2 w-16 rounded bg-gray-200" />
          <div className="h-2 w-16 rounded bg-gray-200" />
          <div className="h-2 w-16 rounded bg-gray-200" />
        </div>
        <div className="mb-2 h-2.5 w-1/3 rounded bg-primary/70" />
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded bg-gray-100" />
          <div className="h-2 w-11/12 rounded bg-gray-100" />
          <div className="h-2 w-3/4 rounded bg-gray-100" />
        </div>
        <div className="mb-2 mt-4 h-2.5 w-2/5 rounded bg-primary/70" />
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded bg-gray-100" />
          <div className="h-2 w-5/6 rounded bg-gray-100" />
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {[12, 16, 10, 14, 12].map((w, i) => (
            <div key={i} className="h-4 rounded-full bg-primary/10" style={{ width: `${w * 4}px` }} />
          ))}
        </div>
      </motion.div>

      {/* Floating AI badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, type: 'spring' }}
        className="absolute -right-4 -top-4 flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-white shadow-lg"
      >
        ✨ AI Generated
      </motion.div>
    </motion.div>
  )
}

export default function LandingPage({ hasSaved, onStart, onContinue, onStartFresh }) {
  return (
    <div className="min-h-screen bg-white">
      {/* Continue banner */}
      {hasSaved && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center gap-3 border-b border-primary/20 bg-primary/5 px-4 py-3 text-center sm:flex-row"
        >
          <span className="text-sm font-medium text-dark">
            👋 Welcome back! You have a saved resume draft.
          </span>
          <div className="flex gap-2">
            <button onClick={onContinue} className="rounded-[10px] bg-primary px-4 py-1.5 text-sm font-semibold text-white hover:bg-primary-dark">
              Continue
            </button>
            <button onClick={onStartFresh} className="rounded-[10px] border border-gray-300 bg-white px-4 py-1.5 text-sm font-semibold text-dark hover:bg-gray-50">
              Start Fresh
            </button>
          </div>
        </motion.div>
      )}

      {/* Nav */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2 text-xl font-extrabold text-dark">
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-primary text-white">R</span>
          ResumeAI
        </div>
        <button onClick={onStart} className="hidden text-sm font-semibold text-dark hover:text-primary sm:block">
          Start Building →
        </button>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-12 lg:grid-cols-2 lg:py-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary-dark">
            ✨ Powered by Claude AI
          </div>
          <h1 className="text-4xl font-extrabold leading-tight text-dark sm:text-5xl lg:text-6xl">
            Build Your Perfect Resume with <span className="text-primary">AI</span> in Seconds
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted">
            Paste a job description, fill your details, and let AI tailor a professional resume matched perfectly to the role.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onStart}
              className="btn-primary px-8 py-4 text-lg shadow-lg shadow-primary/30"
            >
              Start Building →
            </motion.button>
          </div>
        </motion.div>

        <ResumeMockup />
      </section>

      {/* Feature cards */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card text-center transition-shadow hover:shadow-md"
            >
              <div className="mb-3 text-4xl">{f.icon}</div>
              <h3 className="mb-1 text-lg font-bold text-dark">{f.title}</h3>
              <p className="text-sm text-muted">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
