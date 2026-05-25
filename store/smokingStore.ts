import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { SmokingDayEntry, AnxietyLevel } from '@/types'
import { todayStr } from '@/lib/utils'

// Treatment schedule: day number → pills count
export const TREATMENT: Record<number, number> = {
  1: 6, 2: 6, 3: 6,
  4: 5, 5: 5, 6: 5, 7: 5, 8: 5, 9: 5, 10: 5, 11: 5, 12: 5,
  13: 4, 14: 4, 15: 4, 16: 4,
  17: 3, 18: 3, 19: 3, 20: 3,
  21: 1, 22: 1, 23: 1, 24: 1, 25: 1,
}

export const TREATMENT_TOTAL_DAYS = 25
export const START_TREATMENT_DAY = 4 // user starts at day 4

function daysBetween(a: string, b: string): number {
  const d1 = new Date(a + 'T00:00:00')
  const d2 = new Date(b + 'T00:00:00')
  return Math.round((d2.getTime() - d1.getTime()) / 86400000)
}

function makeEmptyEntry(date: string, treatmentDay: number): SmokingDayEntry {
  const pills = TREATMENT[treatmentDay] ?? 0
  return {
    date,
    treatmentDay,
    pillsTaken: Array(pills).fill(false),
    fumado: false,
    cigarrillos: 0,
    ansiedad: null,
    notas: '',
  }
}

interface SmokingStore {
  // Setup
  startDate: string | null        // date when user began Day 4
  setStartDate: (date: string) => void
  resetTreatment: () => void

  // Daily entries
  entries: SmokingDayEntry[]

  // Computed
  getTodayEntry: () => SmokingDayEntry | null
  getCurrentTreatmentDay: () => number   // returns -1 if not started or past day 25
  getEntry: (date: string) => SmokingDayEntry | null
  getLastDays: (n: number) => SmokingDayEntry[]

  // Smoke-free streak (consecutive days fumado=false, most recent first)
  getSmokeStreak: () => number

  // Mutators
  togglePill: (date: string, pillIndex: number) => void
  setFumado: (date: string, fumado: boolean) => void
  setCigarrillos: (date: string, count: number) => void
  setAnsiedad: (date: string, level: AnxietyLevel) => void
  setNotas: (date: string, notas: string) => void
}

function upsertEntry(
  entries: SmokingDayEntry[],
  date: string,
  treatmentDay: number,
  updater: (e: SmokingDayEntry) => SmokingDayEntry
): SmokingDayEntry[] {
  const idx = entries.findIndex(e => e.date === date)
  if (idx >= 0) {
    const updated = [...entries]
    updated[idx] = updater(updated[idx])
    return updated
  }
  return [...entries, updater(makeEmptyEntry(date, treatmentDay))]
}

export const useSmokingStore = create<SmokingStore>()(
  persist(
    (set, get) => ({
      startDate: null,
      entries: [],

      setStartDate: (date) => {
        // Initialize today's entry when setting start date
        const entry = makeEmptyEntry(date, START_TREATMENT_DAY)
        set(s => ({
          startDate: date,
          entries: s.entries.some(e => e.date === date)
            ? s.entries
            : [...s.entries, entry],
        }))
      },

      resetTreatment: () => set({ startDate: null, entries: [] }),

      getTodayEntry: () => {
        const { startDate, entries } = get()
        if (!startDate) return null
        const today = todayStr()
        const diff = daysBetween(startDate, today)
        const treatmentDay = START_TREATMENT_DAY + diff
        if (treatmentDay < 1 || treatmentDay > TREATMENT_TOTAL_DAYS) return null
        return entries.find(e => e.date === today) ?? makeEmptyEntry(today, treatmentDay)
      },

      getCurrentTreatmentDay: () => {
        const { startDate } = get()
        if (!startDate) return -1
        const today = todayStr()
        const diff = daysBetween(startDate, today)
        const day = START_TREATMENT_DAY + diff
        return day >= 1 && day <= TREATMENT_TOTAL_DAYS ? day : -1
      },

      getEntry: (date) => {
        const { entries, startDate } = get()
        if (!startDate) return null
        const found = entries.find(e => e.date === date)
        if (found) return found
        const diff = daysBetween(startDate, date)
        const treatmentDay = START_TREATMENT_DAY + diff
        if (treatmentDay < 1 || treatmentDay > TREATMENT_TOTAL_DAYS) return null
        return makeEmptyEntry(date, treatmentDay)
      },

      getLastDays: (n) =>
        [...get().entries]
          .sort((a, b) => b.date.localeCompare(a.date))
          .slice(0, n),

      getSmokeStreak: () => {
        const { entries, startDate } = get()
        if (!startDate) return 0
        const today = todayStr()
        const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date))
        let streak = 0
        let checkDate = today
        for (const entry of sorted) {
          if (entry.date !== checkDate) break
          if (entry.fumado) break
          streak++
          const d = new Date(checkDate + 'T00:00:00')
          d.setDate(d.getDate() - 1)
          checkDate = d.toISOString().split('T')[0]
        }
        return streak
      },

      togglePill: (date, pillIndex) =>
        set(s => {
          const { startDate } = s
          if (!startDate) return s
          const diff = daysBetween(startDate, date)
          const treatmentDay = START_TREATMENT_DAY + diff
          return {
            entries: upsertEntry(s.entries, date, treatmentDay, e => {
              const newPills = [...e.pillsTaken]
              newPills[pillIndex] = !newPills[pillIndex]
              return { ...e, pillsTaken: newPills }
            })
          }
        }),

      setFumado: (date, fumado) =>
        set(s => {
          const { startDate } = s
          if (!startDate) return s
          const diff = daysBetween(startDate, date)
          const treatmentDay = START_TREATMENT_DAY + diff
          return {
            entries: upsertEntry(s.entries, date, treatmentDay, e => ({
              ...e,
              fumado,
              cigarrillos: fumado ? e.cigarrillos : 0,
            }))
          }
        }),

      setCigarrillos: (date, count) =>
        set(s => {
          const { startDate } = s
          if (!startDate) return s
          const diff = daysBetween(startDate, date)
          const treatmentDay = START_TREATMENT_DAY + diff
          return {
            entries: upsertEntry(s.entries, date, treatmentDay, e => ({ ...e, cigarrillos: count }))
          }
        }),

      setAnsiedad: (date, level) =>
        set(s => {
          const { startDate } = s
          if (!startDate) return s
          const diff = daysBetween(startDate, date)
          const treatmentDay = START_TREATMENT_DAY + diff
          return {
            entries: upsertEntry(s.entries, date, treatmentDay, e => ({ ...e, ansiedad: level }))
          }
        }),

      setNotas: (date, notas) =>
        set(s => {
          const { startDate } = s
          if (!startDate) return s
          const diff = daysBetween(startDate, date)
          const treatmentDay = START_TREATMENT_DAY + diff
          return {
            entries: upsertEntry(s.entries, date, treatmentDay, e => ({ ...e, notas }))
          }
        }),
    }),
    { name: 'mcd-smoking-store' }
  )
)
