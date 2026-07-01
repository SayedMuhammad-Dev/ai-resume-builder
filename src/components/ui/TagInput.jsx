import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Reusable tag input: type a value, press Enter or comma to add; click × to remove.
export default function TagInput({ tags = [], onChange, placeholder = 'Type and press Enter...' }) {
  const [value, setValue] = useState('')

  const addTag = (raw) => {
    const trimmed = raw.trim().replace(/,$/, '').trim()
    if (!trimmed) return
    if (tags.includes(trimmed)) {
      setValue('')
      return
    }
    onChange([...tags, trimmed])
    setValue('')
  }

  const removeTag = (idx) => {
    onChange(tags.filter((_, i) => i !== idx))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addTag(value)
    } else if (e.key === 'Backspace' && !value && tags.length) {
      removeTag(tags.length - 1)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-[10px] border border-gray-300 bg-white p-2 transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
      <AnimatePresence>
        {tags.map((tag, idx) => (
          <motion.span
            key={tag}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 py-1 pl-3 pr-2 text-sm font-medium text-primary-dark"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(idx)}
              className="flex h-4 w-4 items-center justify-center rounded-full text-primary-dark/70 hover:bg-primary/20 hover:text-primary-dark"
              aria-label={`Remove ${tag}`}
            >
              ×
            </button>
          </motion.span>
        ))}
      </AnimatePresence>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => addTag(value)}
        placeholder={tags.length ? '' : placeholder}
        className="min-w-[120px] flex-1 border-none bg-transparent px-2 py-1 text-sm outline-none placeholder:text-gray-400"
      />
    </div>
  )
}
