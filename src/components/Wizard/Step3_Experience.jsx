import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useToast } from '../ui/Toast'

function Spinner() {
  return (
    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
  )
}

export default function Step3_Experience({ state, dispatch, onNext, onBack, ai }) {
  const { toast } = useToast()
  const [loadingIdx, setLoadingIdx] = useState(null)

  const update = (index, value) => dispatch({ type: 'UPDATE_EXPERIENCE', index, value })

  const setBullets = (index, bullets) =>
    dispatch({ type: 'SET_EXPERIENCE_BULLETS', index, bullets })

  const addBullet = (index, exp) => setBullets(index, [...(exp.bullets || []), ''])

  const updateBullet = (index, exp, bIdx, text) => {
    const next = [...exp.bullets]
    next[bIdx] = text
    setBullets(index, next)
  }

  const removeBullet = (index, exp, bIdx) =>
    setBullets(index, exp.bullets.filter((_, i) => i !== bIdx))

  const generateBullets = async (index, exp) => {
    setLoadingIdx(index)
    try {
      const bullets = await ai.run(() =>
        ai.generateBullets({
          jobTitle: exp.title,
          company: exp.company,
          jobDescription: state.jobDescription || state.jobTitle,
        })
      )
      setBullets(index, bullets)
      toast('AI generated bullet points!')
    } catch (err) {
      toast('AI failed — you can add bullets manually.', 'error')
    } finally {
      setLoadingIdx(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-dark">Work Experience</h2>
        <p className="mt-1 text-muted">Add your roles. Let AI write strong bullet points for each.</p>
      </div>

      <AnimatePresence initial={false}>
        {state.experience.map((exp, index) => (
          <motion.div
            key={exp.id}
            layout
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="card space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-dark">Experience {index + 1}</h3>
              {state.experience.length > 1 && (
                <button
                  onClick={() => dispatch({ type: 'REMOVE_EXPERIENCE', index })}
                  className="text-sm font-medium text-red-500 hover:text-red-600"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label">Job Title</label>
                <input
                  className="input-field"
                  value={exp.title}
                  onChange={(e) => update(index, { title: e.target.value })}
                  placeholder="Frontend Developer"
                />
              </div>
              <div>
                <label className="field-label">Company Name</label>
                <input
                  className="input-field"
                  value={exp.company}
                  onChange={(e) => update(index, { company: e.target.value })}
                  placeholder="Firefly Tech Solutions"
                />
              </div>
              <div>
                <label className="field-label">Location</label>
                <input
                  className="input-field"
                  value={exp.location}
                  onChange={(e) => update(index, { location: e.target.value })}
                  placeholder="Rawalpindi, Pakistan"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="field-label">Start Date</label>
                  <input
                    className="input-field"
                    value={exp.startDate}
                    onChange={(e) => update(index, { startDate: e.target.value })}
                    placeholder="Feb 2026"
                  />
                </div>
                <div>
                  <label className="field-label">End Date</label>
                  <input
                    className="input-field disabled:bg-gray-100"
                    value={exp.current ? 'Present' : exp.endDate}
                    disabled={exp.current}
                    onChange={(e) => update(index, { endDate: e.target.value })}
                    placeholder="Jan 2026"
                  />
                </div>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm font-medium text-dark">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[#00C853]"
                checked={exp.current}
                onChange={(e) => update(index, { current: e.target.checked })}
              />
              Currently working here
            </label>

            {/* Responsibilities */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="field-label mb-0">Responsibilities</label>
                <button
                  onClick={() => generateBullets(index, exp)}
                  disabled={loadingIdx === index}
                  className="btn-primary px-3 py-1.5 text-sm"
                >
                  {loadingIdx === index ? (
                    <>
                      <Spinner /> Generating...
                    </>
                  ) : (
                    <>✨ Generate Bullets with AI</>
                  )}
                </button>
              </div>

              <div className="space-y-2">
                <AnimatePresence initial={false}>
                  {(exp.bullets || []).map((bullet, bIdx) => (
                    <motion.div
                      key={bIdx}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-start gap-2"
                    >
                      <span className="mt-3 text-primary">•</span>
                      <textarea
                        rows={1}
                        className="input-field min-h-[42px] resize-y py-2"
                        value={bullet}
                        onChange={(e) => updateBullet(index, exp, bIdx, e.target.value)}
                        placeholder="Describe an achievement or responsibility..."
                      />
                      <button
                        onClick={() => removeBullet(index, exp, bIdx)}
                        className="mt-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] text-gray-400 hover:bg-red-50 hover:text-red-500"
                        aria-label="Remove bullet"
                      >
                        ×
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <button
                onClick={() => addBullet(index, exp)}
                className="mt-2 text-sm font-medium text-primary-dark hover:underline"
              >
                + Add Bullet
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      <button
        onClick={() => dispatch({ type: 'ADD_EXPERIENCE' })}
        className="btn-ghost w-full border-dashed"
      >
        + Add Experience
      </button>

      <div className="flex justify-between pt-2">
        <button onClick={onBack} className="btn-ghost">
          ← Back
        </button>
        <button onClick={onNext} className="btn-primary">
          Next →
        </button>
      </div>
    </div>
  )
}
