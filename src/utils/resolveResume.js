// Merge AI-generated content with manual form data into the final resume shape
// consumed by all templates.
export function resolveResume(state) {
  const { personal, experience, education, skills, aiGenerated } = state

  const summary = aiGenerated.summary || personal.summary || ''

  const resolvedExperience = experience.map((exp, i) => {
    const aiBullets = aiGenerated.experienceBullets?.[i]
    const bullets =
      aiBullets && aiBullets.length
        ? aiBullets
        : (exp.bullets || []).filter((b) => b && b.trim())
    return { ...exp, endLabel: exp.current ? 'Present' : exp.endDate, bullets }
  })

  return {
    personal,
    summary,
    experience: resolvedExperience,
    education,
    skills,
    suggestedSkills: aiGenerated.suggestedSkills || [],
  }
}
