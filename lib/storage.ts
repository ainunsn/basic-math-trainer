import { SessionHistory, SessionSettings } from '@/types/math'
import { ProblemResult } from '@/types/math'

const SESSION_KEY = 'math-settings'
const HISTORY_KEY = 'math-history'

export function saveSettings(settings: SessionSettings) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(settings))
}

export function getSettings(): SessionSettings {
  const data = localStorage.getItem(SESSION_KEY)

  if (!data) {
    return {
      difficulty: 'beginner',
      operation: 'mixed',
      totalQuestions: 10,
    }
  }

  return JSON.parse(data)
}

export function saveSession(results: ProblemResult[]) {
  if (typeof window === 'undefined') return

  const history = getHistory()

  history.push({
    date: new Date().toISOString(),
    results,
  })

  localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
}

export function getHistory(): SessionHistory[] {
  if (typeof window === 'undefined') {
    return []
  }

  const data = localStorage.getItem(HISTORY_KEY)

  return data ? JSON.parse(data) : []
}
