import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useResumeData } from './hooks/useResumeData'
import { useAIGenerate } from './hooks/useAIGenerate'
import { hasSavedData, clearData } from './utils/localStorage'
import { ToastProvider, useToast } from './components/ui/Toast'
import ErrorBoundary from './components/ui/ErrorBoundary'

import LandingPage from './components/Landing/LandingPage'
import ProgressBar from './components/Wizard/ProgressBar'
import Step1 from './components/Wizard/Step1_JobDescription'
import Step2 from './components/Wizard/Step2_PersonalInfo'
import Step3 from './components/Wizard/Step3_Experience'
import Step4 from './components/Wizard/Step4_Education'
import Step5 from './components/Wizard/Step5_Skills'
import LoadingScreen from './components/ui/LoadingScreen'
import ResumePreview from './components/Preview/ResumePreview'

// Slide transition variants driven by navigation direction.
const variants = {
  enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
}

function Footer({ onClear }) {
  return (
    <footer className="no-print border-t border-gray-200 py-6 text-center">
      <p className="text-sm text-muted">
        Built with React + Claude AI ·{' '}
        <button onClick={onClear} className="font-medium text-red-500 hover:underline">
          Clear All Data
        </button>
      </p>
    </footer>
  )
}

function AppInner() {
  const { state, dispatch, hydrate, startFresh } = useResumeData()
  const ai = useAIGenerate()
  const { toast } = useToast()

  const [hasSaved, setHasSaved] = useState(false)
  const [direction, setDirection] = useState(1)
  const [generating, setGenerating] = useState(false)

  // On first load: hydrate from localStorage and detect a saved draft.
  useEffect(() => {
    setHasSaved(hasSavedData())
    hydrate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const step = state.currentStep

  const goTo = useCallback(
    (next) => {
      setDirection(next > step ? 1 : -1)
      dispatch({ type: 'SET_STEP', step: next })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [step, dispatch]
  )

  const clearAll = () => {
    if (!window.confirm('Clear all saved resume data? This cannot be undone.')) return
    startFresh()
    setHasSaved(false)
    goTo(0)
    toast('All data cleared.')
  }

  // Full resume generation → show loading overlay → reveal preview (step 6).
  const handleGenerate = async () => {
    setGenerating(true)
    const startedAt = performance.now()
    try {
      const result = await ai.generateResume(state)
      dispatch({ type: 'SET_AI_GENERATED', value: result })
      // Merge suggested skills into the frontend category (deduped).
      if (result.suggestedSkills?.length) {
        const existing = new Set(state.skills.frontend)
        const merged = [...state.skills.frontend, ...result.suggestedSkills.filter((s) => !existing.has(s))]
        dispatch({ type: 'SET_SKILLS', category: 'frontend', value: merged })
      }
      toast('Your AI resume is ready!')
    } catch (err) {
      toast('AI generation failed — showing your resume with manual data.', 'error')
    } finally {
      // Keep the loading screen up for the scripted messages (~6s) minimum feel.
      const elapsed = performance.now() - startedAt
      const remaining = Math.max(0, 5500 - elapsed)
      setTimeout(() => {
        setGenerating(false)
        goTo(6)
      }, remaining)
    }
  }

  // ---- Landing (step 0) ----
  if (step === 0) {
    return (
      <>
        <LandingPage
          hasSaved={hasSaved}
          onStart={() => goTo(1)}
          onContinue={() => {
            const saved = hydrate()
            goTo(saved?.currentStep && saved.currentStep > 0 ? saved.currentStep : 1)
          }}
          onStartFresh={() => {
            startFresh()
            setHasSaved(false)
            goTo(1)
          }}
        />
        <Footer onClear={clearAll} />
      </>
    )
  }

  // ---- Preview (step 6) ----
  if (step === 6) {
    return (
      <ErrorBoundary>
        <ResumePreview state={state} dispatch={dispatch} onEdit={() => goTo(5)} />
        <Footer onClear={clearAll} />
      </ErrorBoundary>
    )
  }

  // ---- Wizard (steps 1-5) ----
  const stepProps = {
    state,
    dispatch,
    ai,
    onNext: () => goTo(step + 1),
    onBack: () => goTo(step - 1),
  }

  const stepComponent = {
    1: <Step1 {...stepProps} />,
    2: <Step2 {...stepProps} />,
    3: <Step3 {...stepProps} />,
    4: <Step4 {...stepProps} />,
    5: <Step5 {...stepProps} onGenerate={handleGenerate} />,
  }[step]

  return (
    <div className="min-h-screen bg-white">
      <AnimatePresence>{generating && <LoadingScreen />}</AnimatePresence>

      <ProgressBar currentStep={step} />

      <main className="mx-auto max-w-3xl px-6 py-8">
        <ErrorBoundary>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {stepComponent}
            </motion.div>
          </AnimatePresence>
        </ErrorBoundary>
      </main>

      <Footer onClear={clearAll} />
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <AppInner />
    </ToastProvider>
  )
}
