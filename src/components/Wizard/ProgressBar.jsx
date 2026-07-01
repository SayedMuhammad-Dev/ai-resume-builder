import { motion } from 'framer-motion'

const STEPS = ['Job Info', 'Personal', 'Experience', 'Education', 'Skills']

// Fixed progress bar for wizard steps 1-5 (currentStep 1..5).
export default function ProgressBar({ currentStep }) {
  const total = STEPS.length
  const label = STEPS[currentStep - 1] || ''
  const pct = (currentStep / total) * 100

  return (
    <div className="no-print sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto max-w-3xl px-6 py-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-dark">
            Step {currentStep} of {total}
          </span>
          <span className="text-sm font-medium text-primary-dark">{label}</span>
        </div>

        {/* Progress line */}
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-gray-100">
          <motion.div
            className="absolute left-0 top-0 h-full rounded-full bg-primary"
            initial={false}
            animate={{ width: `${pct}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          />
        </div>

        {/* Step dots */}
        <div className="mt-3 hidden justify-between sm:flex">
          {STEPS.map((s, i) => {
            const stepNum = i + 1
            const done = stepNum < currentStep
            const active = stepNum === currentStep
            return (
              <div key={s} className="flex flex-col items-center gap-1">
                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                    done
                      ? 'bg-primary text-white'
                      : active
                      ? 'bg-primary/20 text-primary-dark ring-2 ring-primary'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {done ? '✓' : stepNum}
                </div>
                <span className={`text-xs ${active ? 'font-semibold text-dark' : 'text-muted'}`}>{s}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
