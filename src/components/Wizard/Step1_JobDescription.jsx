import { useForm } from 'react-hook-form'

export default function Step1_JobDescription({ state, dispatch, onNext }) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      jobDescription: state.jobDescription,
      jobTitle: state.jobTitle,
      companyName: state.companyName,
      jobLocation: state.jobLocation,
    },
  })

  const jobDescription = watch('jobDescription')
  const jobTitle = watch('jobTitle')

  const onSubmit = (data) => {
    dispatch({ type: 'SET_FIELD', field: 'jobDescription', value: data.jobDescription })
    dispatch({ type: 'SET_FIELD', field: 'jobTitle', value: data.jobTitle })
    dispatch({ type: 'SET_FIELD', field: 'companyName', value: data.companyName })
    dispatch({ type: 'SET_FIELD', field: 'jobLocation', value: data.jobLocation })
    onNext()
  }

  const missing = !jobDescription?.trim() && !jobTitle?.trim()

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-dark">What role are you applying for?</h2>
        <p className="mt-1 text-muted">Paste the job posting so AI can tailor your resume to it.</p>
      </div>

      <div>
        <label className="field-label">Job Description</label>
        <textarea
          rows={6}
          className="input-field min-h-[160px] resize-y"
          placeholder="Copy and paste the job posting you're applying for..."
          {...register('jobDescription')}
        />
      </div>

      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-sm font-medium text-muted">— OR —</span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      <div>
        <label className="field-label">Job Title</label>
        <input className="input-field" placeholder="React Developer" {...register('jobTitle')} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label">Company Name (optional)</label>
          <input className="input-field" placeholder="Acme Inc." {...register('companyName')} />
        </div>
        <div>
          <label className="field-label">Location (optional)</label>
          <input className="input-field" placeholder="Remote / Islamabad" {...register('jobLocation')} />
        </div>
      </div>

      {missing && (
        <p className="text-sm font-medium text-red-500">
          Please paste a job description or enter a job title to continue.
        </p>
      )}

      <div className="flex justify-end pt-2">
        <button type="submit" disabled={missing} className="btn-primary">
          Next Step →
        </button>
      </div>
    </form>
  )
}
