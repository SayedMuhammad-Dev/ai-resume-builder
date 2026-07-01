// Fetch wrapper for the Anthropic Claude API.
// In dev, requests go through the Vite proxy at /api/anthropic (see vite.config.js),
// which injects the API key. In a proxied production deploy the same path is used.
// The prompt says to call https://api.anthropic.com directly with no key — we try the
// proxy path first and fall back to the direct URL.

const DIRECT_URL = 'https://api.anthropic.com/v1/messages'
const PROXY_URL = '/api/anthropic/v1/messages'

const MODEL = 'claude-sonnet-4-6'

async function post(url, prompt, maxTokens) {
  return fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      messages: [{ role: 'user', content: prompt }],
    }),
  })
}

/**
 * Send a prompt to Claude and return the raw text of the first content block.
 */
export async function callClaude(prompt, maxTokens = 1000) {
  let response
  try {
    // Prefer the proxy (dev + proxied prod). If it 404s (e.g. static host), fall back.
    response = await post(PROXY_URL, prompt, maxTokens)
    if (response.status === 404) {
      response = await post(DIRECT_URL, prompt, maxTokens)
    }
  } catch (err) {
    // Network error on proxy — try direct as a last resort.
    response = await post(DIRECT_URL, prompt, maxTokens)
  }

  if (!response.ok) {
    const body = await response.text().catch(() => '')
    throw new Error(`Claude API error ${response.status}: ${body.slice(0, 200)}`)
  }

  const data = await response.json()
  const text = data?.content?.[0]?.text
  if (!text) throw new Error('Claude API returned no text content')
  return text
}

/**
 * Extract a JSON value from Claude's text response. Handles fenced code blocks
 * and surrounding prose by grabbing the first {...} or [...] block.
 */
export function parseJsonFromText(text) {
  if (!text) throw new Error('Empty response')
  // Strip markdown code fences.
  let cleaned = text.trim().replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim()

  try {
    return JSON.parse(cleaned)
  } catch (_) {
    // Fallback: find the first balanced JSON object or array.
    const objMatch = cleaned.match(/\{[\s\S]*\}/)
    const arrMatch = cleaned.match(/\[[\s\S]*\]/)
    const candidate = objMatch?.[0] || arrMatch?.[0]
    if (candidate) {
      return JSON.parse(candidate)
    }
    throw new Error('Could not parse JSON from AI response')
  }
}
