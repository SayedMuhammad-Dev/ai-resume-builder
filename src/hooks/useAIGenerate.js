import { useState, useCallback } from 'react'
import { callClaude, parseJsonFromText } from '../services/claudeApi'

// Central hook for all Claude API calls used across the wizard.
export function useAIGenerate() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Generate bullet points for a single experience entry (Step 3).
  const generateBullets = useCallback(async ({ jobTitle, company, jobDescription }) => {
    const prompt = `You are a professional resume writer. Generate 4-5 strong, ATS-friendly resume bullet points for this role.
Job Title: ${jobTitle || 'N/A'}
Company: ${company || 'N/A'}
Target Job Description: ${jobDescription || 'N/A'}
Use strong action verbs, be specific, include metrics where possible.
Return ONLY a JSON array of strings: ["bullet1", "bullet2", ...]`

    const text = await callClaude(prompt, 1000)
    const arr = parseJsonFromText(text)
    if (!Array.isArray(arr)) throw new Error('Expected an array of bullets')
    return arr.map(String)
  }, [])

  // Suggest skills for a category (Step 5).
  const suggestSkills = useCallback(async ({ category, jobDescription }) => {
    const prompt = `Analyze this job description and suggest 6-8 relevant ${category} skills that should be added to a resume for this role.
Job Description: ${jobDescription || 'N/A'}
Return ONLY a JSON array: ["skill1", "skill2", ...]`

    const text = await callClaude(prompt, 600)
    const arr = parseJsonFromText(text)
    if (!Array.isArray(arr)) throw new Error('Expected an array of skills')
    return arr.map(String)
  }, [])

  // Full resume generation (final step).
  const generateResume = useCallback(async (state) => {
    const { jobDescription, jobTitle, personal, experience, education, skills } = state

    const experienceJSON = JSON.stringify(
      experience.map((e) => ({
        title: e.title,
        company: e.company,
        location: e.location,
        startDate: e.startDate,
        endDate: e.current ? 'Present' : e.endDate,
      }))
    )
    const educationJSON = JSON.stringify(education)
    const skillsJSON = JSON.stringify(skills)

    const prompt = `You are an expert resume writer and ATS optimization specialist.
Based on the job description and candidate data below, generate a highly tailored, ATS-friendly resume.

JOB DESCRIPTION:
${jobDescription || jobTitle || 'General software / frontend development role'}

CANDIDATE DATA:
Name: ${personal.fullName}
Current Role: ${personal.role}
Experience: ${experienceJSON}
Education: ${educationJSON}
Skills: ${skillsJSON}
Existing Summary (if any): ${personal.summary || 'none'}

Your task:
1. Write a powerful 3-4 line Professional Summary tailored to this specific job description. Use keywords from the job posting.
2. For each experience entry, generate 4-5 strong bullet points using action verbs and quantified achievements where possible.
3. Suggest 5 additional technical skills from the job description that are not already in the candidate's skills list.

Return ONLY valid JSON in this exact format:
{
  "summary": "string",
  "experienceBullets": {
    "0": ["bullet1", "bullet2", "bullet3", "bullet4"],
    "1": ["bullet1", "bullet2", "bullet3", "bullet4"],
    "2": ["bullet1", "bullet2", "bullet3", "bullet4"]
  },
  "suggestedSkills": ["skill1", "skill2", "skill3", "skill4", "skill5"]
}`

    const text = await callClaude(prompt, 2000)
    const json = parseJsonFromText(text)
    return {
      summary: json.summary || '',
      experienceBullets: json.experienceBullets || {},
      suggestedSkills: Array.isArray(json.suggestedSkills) ? json.suggestedSkills : [],
    }
  }, [])

  // Wrap a call with shared loading/error state.
  const run = useCallback(async (fn) => {
    setLoading(true)
    setError(null)
    try {
      return await fn()
    } catch (err) {
      setError(err.message || 'AI request failed')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { loading, error, setError, run, generateBullets, suggestSkills, generateResume }
}
