import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TagInput from '../ui/TagInput'
import { useToast } from '../ui/Toast'

const CATEGORIES = [
  { key: 'frontend', label: 'Frontend & Programming Skills', aiLabel: 'frontend & programming' },
  { key: 'tools', label: 'Tools & Databases', aiLabel: 'tools & database' },
  { key: 'soft', label: 'Soft Skills', aiLabel: 'soft' },
]

function Spinner() {
  return (
    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
  )
}

export default function Step5_Skills({ state, dispatch, onGenerate, onBack, ai }) {
  const { toast } = useToast()
  const [suggestions, setSuggestions] = useState({})
  const [loadingCat, setLoadingCat] = useState(null)

  const setSkills = (category, value) => dispatch({ type: 'SET_SKILLS', category, value })

  const suggest = async (cat) => {
    setLoadingCat(cat.key)
    try {
      const skills = await ai.run(() =>
        ai.suggestSkills({ category: cat.aiLabel, jobDescription: state.jobDescription || state.jobTitle })
      )
      // Exclude skills already present.
      const existing = new Set(state.skills[cat.key])
      setSuggestions((s) => ({ ...s, [cat.key]: skills.filter((sk) => !existing.has(sk)) }))
      toast('AI suggested new skills!')
    } catch (err) {
      toast('AI failed — add skills manually.', 'error')
    } finally {
      setLoadingCat(null)
    }
  }

  const addSuggestion = (catKey, skill) => {
    if (!state.skills[catKey].includes(skill)) {
      setSkills(catKey, [...state.skills[catKey], skill])
    }
    setSuggestions((s) => ({ ...s, [catKey]: (s[catKey] || []).filter((x) => x !== skill) }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-dark">Skills</h2>
        <p className="mt-1 text-muted">Add your skills or let AI suggest relevant ones for the role.</p>
      </div>

      {CATEGORIES.map((cat) => (
        <div key={cat.key} className="card space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold text-dark">{cat.label}</h3>
            <button
              onClick={() => suggest(cat)}
              disabled={loadingCat === cat.key}
              className="btn-ghost px-3 py-1.5 text-sm"
            >
              {loadingCat === cat.key ? (
                <>
                  <Spinner /> Suggesting...
                </>
              ) : (
                <>✨ Suggest Skills with AI</>
              )}
            </button>
          </div>

          <TagInput
            tags={state.skills[cat.key]}
            onChange={(tags) => setSkills(cat.key, tags)}
            placeholder="Type a skill and press Enter..."
          />

          <AnimatePresence>
            {suggestions[cat.key]?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-2 overflow-hidden"
              >
                <p className="text-xs font-medium text-muted">Click to add:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestions[cat.key].map((skill) => (
                    <button
                      key={skill}
                      onClick={() => addSuggestion(cat.key, skill)}
                      className="rounded-full border border-primary bg-primary/5 px-3 py-1 text-sm font-medium text-primary-dark transition-colors hover:bg-primary hover:text-white"
                    >
                      + {skill}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}

      <div className="flex justify-between pt-2">
        <button onClick={onBack} className="btn-ghost">
          ← Back
        </button>
        <button onClick={onGenerate} className="btn-primary shadow-lg shadow-primary/30">
          Generate My Resume ✨
        </button>
      </div>
    </div>
  )
}
