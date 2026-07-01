const STORAGE_KEY = 'resumeBuilderData'

export function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (err) {
    console.warn('Failed to save resume data', err)
  }
}

export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch (err) {
    console.warn('Failed to load resume data', err)
    return null
  }
}

export function clearData() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (err) {
    console.warn('Failed to clear resume data', err)
  }
}

export function hasSavedData() {
  return !!loadData()
}
