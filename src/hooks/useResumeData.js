import { useReducer, useEffect, useRef, useCallback } from 'react'
import { saveData, loadData, clearData } from '../utils/localStorage'

export const initialState = {
  currentStep: 0,
  jobDescription: '',
  jobTitle: '',
  companyName: '',
  jobLocation: '',
  personal: {
    fullName: '',
    role: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    summary: '',
  },
  experience: [
    {
      id: 1,
      title: 'React Native App Frontend Developer',
      company: 'Firefly Tech Solutions',
      location: 'Rawalpindi, Pakistan',
      startDate: 'Feb 2026',
      endDate: '',
      current: true,
      bullets: [],
    },
    {
      id: 2,
      title: 'Frontend Web Developer',
      company: 'Firnas.tech',
      location: 'Abbottabad, Pakistan',
      startDate: 'Jan 2025',
      endDate: 'Jan 2026',
      current: false,
      bullets: [],
    },
    {
      id: 3,
      title: 'Web Development Intern',
      company: 'Firnas.tech',
      location: 'Abbottabad, Pakistan',
      startDate: 'Oct 2024',
      endDate: 'Dec 2024',
      current: false,
      bullets: [],
    },
  ],
  education: [
    {
      id: 1,
      degree: 'Bachelor of Computer Science (BCS)',
      institution: 'COMSATS University Islamabad, Abbottabad Campus',
      startYear: 'Mar 2022',
      endYear: 'Jan 2026',
      grade: '',
      project: 'Credit Card Fraud Detection System',
      projectRole: 'Web Developer and Documentation',
    },
  ],
  skills: {
    frontend: [
      'React Native',
      'JavaScript',
      'CSS',
      'React',
      'Python',
      'Java',
      'C++',
      'C',
      'C# (.NET – Basics)',
    ],
    tools: ['Firebase', 'MongoDB', 'GitHub', 'Git', 'Figma'],
    soft: ['Communication', 'Teamwork', 'Problem Solving', 'Time Management'],
  },
  aiGenerated: {
    summary: '',
    experienceBullets: {},
    suggestedSkills: [],
  },
  selectedTemplate: 'sayed',
}

let idCounter = 1000
const nextId = () => ++idCounter

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...initialState, ...action.payload }

    case 'RESET':
      return { ...initialState }

    case 'SET_STEP':
      return { ...state, currentStep: action.step }

    case 'SET_FIELD':
      return { ...state, [action.field]: action.value }

    case 'SET_PERSONAL':
      return { ...state, personal: { ...state.personal, ...action.value } }

    // ---- Experience ----
    case 'ADD_EXPERIENCE':
      return {
        ...state,
        experience: [
          ...state.experience,
          {
            id: nextId(),
            title: '',
            company: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            bullets: [''],
          },
        ],
      }
    case 'REMOVE_EXPERIENCE':
      return {
        ...state,
        experience: state.experience.filter((_, i) => i !== action.index),
      }
    case 'UPDATE_EXPERIENCE':
      return {
        ...state,
        experience: state.experience.map((exp, i) =>
          i === action.index ? { ...exp, ...action.value } : exp
        ),
      }
    case 'SET_EXPERIENCE_BULLETS':
      return {
        ...state,
        experience: state.experience.map((exp, i) =>
          i === action.index ? { ...exp, bullets: action.bullets } : exp
        ),
      }

    // ---- Education ----
    case 'ADD_EDUCATION':
      return {
        ...state,
        education: [
          ...state.education,
          {
            id: nextId(),
            degree: '',
            institution: '',
            startYear: '',
            endYear: '',
            grade: '',
            project: '',
            projectRole: '',
          },
        ],
      }
    case 'REMOVE_EDUCATION':
      return {
        ...state,
        education: state.education.filter((_, i) => i !== action.index),
      }
    case 'UPDATE_EDUCATION':
      return {
        ...state,
        education: state.education.map((ed, i) =>
          i === action.index ? { ...ed, ...action.value } : ed
        ),
      }

    // ---- Skills ----
    case 'SET_SKILLS':
      return {
        ...state,
        skills: { ...state.skills, [action.category]: action.value },
      }

    // ---- AI ----
    case 'SET_AI_GENERATED':
      return { ...state, aiGenerated: { ...state.aiGenerated, ...action.value } }

    case 'SET_TEMPLATE':
      return { ...state, selectedTemplate: action.template }

    default:
      return state
  }
}

export function useResumeData() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const debounceRef = useRef(null)
  const hydratedRef = useRef(false)

  // Debounced auto-save (800ms) on every state change after hydration.
  useEffect(() => {
    if (!hydratedRef.current) return
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => saveData(state), 800)
    return () => debounceRef.current && clearTimeout(debounceRef.current)
  }, [state])

  const hydrate = useCallback(() => {
    const saved = loadData()
    if (saved) dispatch({ type: 'HYDRATE', payload: saved })
    hydratedRef.current = true
    return saved
  }, [])

  const startFresh = useCallback(() => {
    clearData()
    dispatch({ type: 'RESET' })
    hydratedRef.current = true
  }, [])

  return { state, dispatch, hydrate, startFresh }
}
