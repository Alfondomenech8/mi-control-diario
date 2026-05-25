import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { NailDayEntry, NailIntensity, NailMoment, NailReason } from '@/types'
import { todayStr } from '@/lib/utils'

function emptyEntry(date: string): NailDayEntry {
  return { date, intensity: null, moments: [], reasons: [], notas: '' }
}

function upsert(
  entries: NailDayEntry[],
  date: string,
  updater: (e: NailDayEntry) => NailDayEntry
): NailDayEntry[] {
  const idx = entries.findIndex(e => e.date === date)
  if (idx >= 0) {
    const next = [...entries]
    next[idx] = updater(next[idx])
    return next
  }
  return [...entries, updater(emptyEntry(date))]
}

interface NailStore {
  entries: NailDayEntry[]

  getToday: () => NailDayEntry
  getEntry: (date: string) => NailDayEntry | null
  getMonthEntries: (year: number, month: number) => NailDayEntry[]
  getLastDays: (n: number) => NailDayEntry[]

  // Streak: consecutive days with intensity === 'no'
  getStreak: () => number
  getBestStreak: () => number

  setIntensity: (date: string, intensity: NailIntensity) => void
  toggleMoment: (date: string, moment: NailMoment) => void
  toggleReason: (date: string, reason: NailReason) => void
  setNotas: (date: string, notas: string) => void
}

export const useNailStore = create<NailStore>()(
  persist(
    (set, get) => ({
      entries: [],

      getToday: () => {
        const today = todayStr()
        return get().entries.find(e => e.date === today) ?? emptyEntry(today)
      },

      getEntry: (date) =>
        get().entries.find(e => e.date === date) ?? null,

      getMonthEntries: (year, month) =>
        get().entries.filter(e => {
          const [y, m] = e.date.split('-').map(Number)
          return y === year && m === month
        }),

      getLastDays: (n) =>
        [...get().entries]
          .sort((a, b) => b.date.localeCompare(a.date))
          .slice(0, n),

      getStreak: () => {
        const { entries } = get()
        const today = todayStr()
        const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date))
        let streak = 0
        let check = today
        for (const e of sorted) {
          if (e.date !== check) break
          if (e.intensity !== 'no') break
          streak++
          const d = new Date(check + 'T00:00:00')
          d.setDate(d.getDate() - 1)
          check = d.toISOString().split('T')[0]
        }
        return streak
      },

      getBestStreak: () => {
        const { entries } = get()
        const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date))
        let best = 0, current = 0, prevDate: string | null = null
        for (const e of sorted) {
          if (e.intensity !== 'no') { current = 0; prevDate = null; continue }
          if (!prevDate) { current = 1 }
          else {
            const prev = new Date(prevDate + 'T00:00:00')
            prev.setDate(prev.getDate() + 1)
            const expected = prev.toISOString().split('T')[0]
            current = e.date === expected ? current + 1 : 1
          }
          prevDate = e.date
          best = Math.max(best, current)
        }
        return best
      },

      setIntensity: (date, intensity) =>
        set(s => ({ entries: upsert(s.entries, date, e => ({ ...e, intensity })) })),

      toggleMoment: (date, moment) =>
        set(s => ({ entries: upsert(s.entries, date, e => ({
          ...e,
          moments: e.moments.includes(moment)
            ? e.moments.filter(m => m !== moment)
            : [...e.moments, moment]
        })) })),

      toggleReason: (date, reason) =>
        set(s => ({ entries: upsert(s.entries, date, e => ({
          ...e,
          reasons: e.reasons.includes(reason)
            ? e.reasons.filter(r => r !== reason)
            : [...e.reasons, reason]
        })) })),

      setNotas: (date, notas) =>
        set(s => ({ entries: upsert(s.entries, date, e => ({ ...e, notas })) })),
    }),
    { name: 'mcd-nail-store' }
  )
)
