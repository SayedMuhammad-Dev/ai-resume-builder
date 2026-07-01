import { motion, AnimatePresence } from 'framer-motion'

export default function Step4_Education({ state, dispatch, onNext, onBack }) {
  const update = (index, value) => dispatch({ type: 'UPDATE_EDUCATION', index, value })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-dark">Education</h2>
        <p className="mt-1 text-muted">Add your degrees and academic projects.</p>
      </div>

      <AnimatePresence initial={false}>
        {state.education.map((ed, index) => (
          <motion.div
            key={ed.id}
            layout
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="card space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-dark">Education {index + 1}</h3>
              {state.education.length > 1 && (
                <button
                  onClick={() => dispatch({ type: 'REMOVE_EDUCATION', index })}
                  className="text-sm font-medium text-red-500 hover:text-red-600"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="field-label">Degree / Qualification</label>
                <input
                  className="input-field"
                  value={ed.degree}
                  onChange={(e) => update(index, { degree: e.target.value })}
                  placeholder="Bachelor of Computer Science (BCS)"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="field-label">Institution Name</label>
                <input
                  className="input-field"
                  value={ed.institution}
                  onChange={(e) => update(index, { institution: e.target.value })}
                  placeholder="COMSATS University Islamabad, Abbottabad Campus"
                />
              </div>
              <div>
                <label className="field-label">Start Year</label>
                <input
                  className="input-field"
                  value={ed.startYear}
                  onChange={(e) => update(index, { startYear: e.target.value })}
                  placeholder="Mar 2022"
                />
              </div>
              <div>
                <label className="field-label">End Year</label>
                <input
                  className="input-field"
                  value={ed.endYear}
                  onChange={(e) => update(index, { endYear: e.target.value })}
                  placeholder="Jan 2026"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="field-label">Grade / GPA / CGPA (optional)</label>
                <input
                  className="input-field"
                  value={ed.grade}
                  onChange={(e) => update(index, { grade: e.target.value })}
                  placeholder="3.5 / 4.0"
                />
              </div>
              <div>
                <label className="field-label">Final Year Project (optional)</label>
                <input
                  className="input-field"
                  value={ed.project}
                  onChange={(e) => update(index, { project: e.target.value })}
                  placeholder="Credit Card Fraud Detection System"
                />
              </div>
              <div>
                <label className="field-label">Role in Project (optional)</label>
                <input
                  className="input-field"
                  value={ed.projectRole}
                  onChange={(e) => update(index, { projectRole: e.target.value })}
                  placeholder="Web Developer and Documentation"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      <button
        onClick={() => dispatch({ type: 'ADD_EDUCATION' })}
        className="btn-ghost w-full border-dashed"
      >
        + Add Education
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
