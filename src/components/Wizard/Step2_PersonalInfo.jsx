import { useForm } from 'react-hook-form'

export default function Step2_PersonalInfo({ state, dispatch, onNext, onBack }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: state.personal })

  const onSubmit = (data) => {
    dispatch({ type: 'SET_PERSONAL', value: data })
    onNext()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-dark">Personal Information</h2>
        <p className="mt-1 text-muted">Tell us how employers can reach you.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label">Full Name *</label>
          <input
            className="input-field"
            placeholder="Sayed Muhammad"
            {...register('fullName', { required: 'Full name is required' })}
          />
          {errors.fullName && <p className="mt-1 text-sm text-red-500">{errors.fullName.message}</p>}
        </div>
        <div>
          <label className="field-label">Job Title / Role</label>
          <input
            className="input-field"
            placeholder="Frontend Developer | React Native & Web"
            {...register('role')}
          />
        </div>
        <div>
          <label className="field-label">Email *</label>
          <input
            className="input-field"
            placeholder="sayedmuhammad.dev@gmail.com"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
            })}
          />
          {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
        </div>
        <div>
          <label className="field-label">Phone *</label>
          <input
            className="input-field"
            placeholder="+92-303-9192964"
            {...register('phone', { required: 'Phone is required' })}
          />
          {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
        </div>
        <div>
          <label className="field-label">Location</label>
          <input className="input-field" placeholder="Islamabad, Pakistan" {...register('location')} />
        </div>
        <div>
          <label className="field-label">LinkedIn URL</label>
          <input
            className="input-field"
            placeholder="https://www.linkedin.com/in/sayed-muhammad-66b493179/"
            {...register('linkedin')}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="field-label">GitHub URL</label>
          <input className="input-field" placeholder="https://github.com/Sayedo5" {...register('github')} />
        </div>
      </div>

      <div>
        <label className="field-label">Professional Summary (optional)</label>
        <textarea
          rows={3}
          className="input-field resize-y"
          placeholder="Leave blank — AI will write this for you based on the job description"
          {...register('summary')}
        />
      </div>

      <div className="flex justify-between pt-2">
        <button type="button" onClick={onBack} className="btn-ghost">
          ← Back
        </button>
        <button type="submit" className="btn-primary">
          Next →
        </button>
      </div>
    </form>
  )
}
