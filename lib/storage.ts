import { AppState } from '@/types'

const STORAGE_KEY = 'mi-control-diario-v1'

const defaultState: AppState = {
  workouts: [],
  foodDays: [],
  smoking: {
    quitDate: new Date().toISOString().split('T')[0],
    dailyLog: [],
    dailyTarget: 0,
  },
  nails: {
    startDate: new Date().toISOString().split('T')[0],
    dailyLog: [],
  },
  darkMode: false,
  lastUpdated: new Date().toISOString(),
}

export function loadState(): AppState {
  if (typeof window === 'undefined') return defaultState
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    return { ...defaultState, ...JSON.parse(raw) }
  } catch {
    return defaultState
  }
}

export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, lastUpdated: new Date().toISOString() }))
  } catch (e) {
    console.error('Failed to save state', e)
  }
}
