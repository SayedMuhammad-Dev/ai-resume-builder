// PDF export via the browser's native print dialog.
// print.css hides everything except #resume-to-print when printing.
export function downloadPdf() {
  window.print()
}

// Build a plain-text version of the resume for the "Copy Text" button.
export function buildResumeText(state) {
  const { personal, experience, education, skills, aiGenerated } = state
  const lines = []

  lines.push(personal.fullName)
  if (personal.role) lines.push(personal.role)
  const contact = [
    personal.phone,
    personal.email,
    personal.location,
    personal.linkedin,
    personal.github,
  ].filter(Boolean)
  lines.push(contact.join('  |  '))
  lines.push('')

  const summary = aiGenerated.summary || personal.summary
  if (summary) {
    lines.push('PROFESSIONAL SUMMARY')
    lines.push(summary)
    lines.push('')
  }

  if (experience?.length) {
    lines.push('PROFESSIONAL EXPERIENCE')
    experience.forEach((exp, i) => {
      const end = exp.current ? 'Present' : exp.endDate
      lines.push(`${exp.title} — ${exp.company}, ${exp.location}  (${exp.startDate} - ${end})`)
      const bullets = aiGenerated.experienceBullets?.[i]?.length
        ? aiGenerated.experienceBullets[i]
        : exp.bullets
      ;(bullets || []).forEach((b) => lines.push(`  • ${b}`))
      lines.push('')
    })
  }

  if (education?.length) {
    lines.push('EDUCATION')
    education.forEach((ed) => {
      lines.push(`${ed.degree} — ${ed.institution}  (${ed.startYear} - ${ed.endYear})`)
      if (ed.grade) lines.push(`  Grade: ${ed.grade}`)
      if (ed.project) lines.push(`  Project: ${ed.project}`)
      if (ed.projectRole) lines.push(`  Role: ${ed.projectRole}`)
      lines.push('')
    })
  }

  lines.push('TECHNICAL SKILLS')
  if (skills.frontend?.length) lines.push(`Frontend & Programming: ${skills.frontend.join(', ')}`)
  if (skills.tools?.length) lines.push(`Databases & Tools: ${skills.tools.join(', ')}`)
  if (skills.soft?.length) lines.push(`Soft Skills: ${skills.soft.join(', ')}`)

  return lines.join('\n')
}
