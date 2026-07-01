import { motion } from 'framer-motion'
import Template_Classic from './Template_Classic'
import Template_Modern from './Template_Modern'
import Template_Minimal from './Template_Minimal'
import Template_Sayed from './Template_Sayed'
import { resolveResume } from '../../utils/resolveResume'
import { downloadPdf, buildResumeText } from '../../utils/pdfExport'
import { useToast } from '../ui/Toast'

const TEMPLATES = {
  classic: Template_Classic,
  modern: Template_Modern,
  minimal: Template_Minimal,
  sayed: Template_Sayed,
}

const TEMPLATE_OPTIONS = [
  { value: 'classic', label: 'Classic' },
  { value: 'modern', label: 'Modern' },
  { value: 'minimal', label: 'Minimal' },
  { value: 'sayed', label: "Sayed's Format" },
]

export default function ResumePreview({ state, dispatch, onEdit }) {
  const { toast } = useToast()
  const data = resolveResume(state)
  const Template = TEMPLATES[state.selectedTemplate] || Template_Sayed

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(buildResumeText(state))
      toast('Resume text copied to clipboard!')
    } catch (err) {
      toast('Could not copy text.', 'error')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Toolbar */}
      <div className="no-print sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <button onClick={onEdit} className="btn-ghost px-4 py-2 text-sm">
            ← Edit Resume
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={state.selectedTemplate}
              onChange={(e) => dispatch({ type: 'SET_TEMPLATE', template: e.target.value })}
              className="rounded-[10px] border border-gray-300 bg-white px-3 py-2 text-sm font-medium outline-none focus:border-primary"
            >
              {TEMPLATE_OPTIONS.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>

            <button onClick={copyText} className="btn-ghost px-4 py-2 text-sm">
              📋 Copy Text
            </button>
            <button onClick={downloadPdf} className="btn-primary px-4 py-2 text-sm">
              ⬇ Download PDF
            </button>
          </div>
        </div>
      </div>

      {/* Resume sheet */}
      <div className="mx-auto max-w-5xl px-4 py-8">
        <motion.div
          key={state.selectedTemplate}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          id="resume-to-print"
          className="mx-auto overflow-hidden rounded-[10px] bg-white shadow-xl ring-1 ring-gray-200"
        >
          <Template data={data} />
        </motion.div>
      </div>
    </div>
  )
}
