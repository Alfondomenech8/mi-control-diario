import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { FoodDayEntry, MealKey, MealQuality, MealEntry } from '@/types'
import { todayStr } from '@/lib/utils'

const EMPTY_MEAL = (): MealEntry => ({ description: '', quality: null })

function emptyDay(date: string): FoodDayEntry {
  return {
    date,
    desayuno: EMPTY_MEAL(),
    comida: EMPTY_MEAL(),
    merienda: EMPTY_MEAL(),
    cena: EMPTY_MEAL(),
    snacks: EMPTY_MEAL(),
    aguaLitros: 0,
    peso: '',
    alcohol: false,
    cantidadAlcohol: '',
    notas: '',
  }
}

interface FoodStore {
  entries: FoodDayEntry[]       // all days stored

  // Get or create today's entry (returns it, does not mutate store)
  getToday: () => FoodDayEntry

  // Mutators — all operate on today's date
  updateMealDescription: (meal: MealKey, description: string) => void
  updateMealQuality: (meal: MealKey, quality: MealQuality) => void
  setAgua: (litros: number) => void
  setPeso: (peso: string) => void
  setAlcohol: (value: boolean) => void
  setCantidadAlcohol: (value: string) => void
  setNotas: (notas: string) => void

  // Get entry for a specific date
  getEntry: (date: string) => FoodDayEntry | null

  // Last N days entries (sorted desc)
  getLastDays: (n: number) => FoodDayEntry[]
}

function upsertToday(entries: FoodDayEntry[], updater: (day: FoodDayEntry) => FoodDayEntry): FoodDayEntry[] {
  const today = todayStr()
  const idx = entries.findIndex(e => e.date === today)
  if (idx >= 0) {
    const updated = [...entries]
    updated[idx] = updater(updated[idx])
    return updated
  }
  return [...entries, updater(emptyDay(today))]
}

export const useFoodStore = create<FoodStore>()(
  persist(
    (set, get) => ({
      entries: [],

      getToday: () => {
        const today = todayStr()
        return get().entries.find(e => e.date === today) ?? emptyDay(today)
      },

      updateMealDescription: (meal, description) =>
        set(s => ({ entries: upsertToday(s.entries, d => ({ ...d, [meal]: { ...d[meal], description } })) })),

      updateMealQuality: (meal, quality) =>
        set(s => ({ entries: upsertToday(s.entries, d => ({ ...d, [meal]: { ...d[meal], quality } })) })),

      setAgua: (litros) =>
        set(s => ({ entries: upsertToday(s.entries, d => ({ ...d, aguaLitros: litros })) })),

      setPeso: (peso) =>
        set(s => ({ entries: upsertToday(s.entries, d => ({ ...d, peso })) })),

      setAlcohol: (value) =>
        set(s => ({ entries: upsertToday(s.entries, d => ({
          ...d,
          alcohol: value,
          cantidadAlcohol: value ? d.cantidadAlcohol : '',
        })) })),

      setCantidadAlcohol: (value) =>
        set(s => ({ entries: upsertToday(s.entries, d => ({ ...d, cantidadAlcohol: value })) })),

      setNotas: (notas) =>
        set(s => ({ entries: upsertToday(s.entries, d => ({ ...d, notas })) })),

      getEntry: (date) => get().entries.find(e => e.date === date) ?? null,

      getLastDays: (n) =>
        [...get().entries]
          .sort((a, b) => b.date.localeCompare(a.date))
          .slice(0, n),
    }),
    { name: 'mcd-food-store' }
  )
)
