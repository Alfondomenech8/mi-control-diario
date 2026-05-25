// lib/historialUtils.ts
// Utility to get a unified snapshot of all habits for a given date.
// Does NOT store data — reads from each individual store.

import type { WorkoutSessionHistory, FoodDayEntry, SmokingDayEntry, NailDayEntry } from '@/types'

export interface DaySnapshot {
  date: string
  workout: WorkoutSessionHistory | null
  food: FoodDayEntry | null
  smoking: SmokingDayEntry | null
  nails: NailDayEntry | null
}
