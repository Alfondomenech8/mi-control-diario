import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { WorkoutPlan, WorkoutDay, WorkoutExercise, WorkoutSessionHistory } from '@/types'
import { todayStr } from '@/lib/utils'

interface WorkoutStore {
  // Plan loaded from Excel
  plan: WorkoutPlan | null
  setPlan: (plan: WorkoutPlan) => void
  clearPlan: () => void

  // Active session
  activeDay: string | null
  setActiveDay: (day: string) => void

  // Session exercises (mutable copy of plan exercises for today's session)
  sessionExercises: WorkoutExercise[]
  initSession: (dayName: string, exercises: WorkoutExercise[]) => void
  resetSession: () => void

  // Exercise mutations
  toggleSet: (exerciseId: string, setIndex: number) => void
  markExerciseStarted: (exerciseId: string) => void
  markExerciseCompleted: (exerciseId: string) => void
  updatePeso: (exerciseId: string, peso: string) => void
  updateNotas: (exerciseId: string, notas: string) => void

  // History
  history: WorkoutSessionHistory[]
  saveSession: () => void
  clearHistory: () => void
}

function deepCloneExercises(exercises: WorkoutExercise[]): WorkoutExercise[] {
  return exercises.map(e => ({
    ...e,
    sets: e.sets.map(s => ({ ...s })),
  }))
}

export const useWorkoutStore = create<WorkoutStore>()(
  persist(
    (set, get) => ({
      plan: null,
      activeDay: null,
      sessionExercises: [],
      history: [],

      setPlan: (plan) => set({ plan, activeDay: plan.days[0]?.dia ?? null }),
      clearPlan: () => set({ plan: null, activeDay: null, sessionExercises: [] }),

      setActiveDay: (day) => {
        const { plan } = get()
        const dayData = plan?.days.find(d => d.dia === day)
        if (!dayData) return
        set({ activeDay: day })
        // Check if there's already a session for today with this day
        const today = todayStr()
        const existingHistory = get().history.find(
          h => h.date === today && h.dayName === day
        )
        if (existingHistory) {
          set({ sessionExercises: deepCloneExercises(existingHistory.exercises) })
        } else {
          set({ sessionExercises: deepCloneExercises(dayData.exercises) })
        }
      },

      initSession: (dayName, exercises) => {
        set({ activeDay: dayName, sessionExercises: deepCloneExercises(exercises) })
      },

      resetSession: () => {
        const { plan, activeDay } = get()
        const dayData = plan?.days.find(d => d.dia === activeDay)
        if (!dayData) return
        set({
          sessionExercises: deepCloneExercises(dayData.exercises),
        })
      },

      toggleSet: (exerciseId, setIndex) =>
        set(state => ({
          sessionExercises: state.sessionExercises.map(ex => {
            if (ex.id !== exerciseId) return ex
            const newSets = ex.sets.map(s =>
              s.index === setIndex ? { ...s, completed: !s.completed } : s
            )
            const allDone = newSets.every(s => s.completed)
            return { ...ex, sets: newSets, started: true, completed: allDone }
          }),
        })),

      markExerciseStarted: (exerciseId) =>
        set(state => ({
          sessionExercises: state.sessionExercises.map(ex =>
            ex.id === exerciseId ? { ...ex, started: true } : ex
          ),
        })),

      markExerciseCompleted: (exerciseId) =>
        set(state => ({
          sessionExercises: state.sessionExercises.map(ex => {
            if (ex.id !== exerciseId) return ex
            const allSets = ex.sets.map(s => ({ ...s, completed: true }))
            return { ...ex, started: true, completed: true, sets: allSets }
          }),
        })),

      updatePeso: (exerciseId, peso) =>
        set(state => ({
          sessionExercises: state.sessionExercises.map(ex =>
            ex.id === exerciseId ? { ...ex, pesoUsado: peso } : ex
          ),
        })),

      updateNotas: (exerciseId, notas) =>
        set(state => ({
          sessionExercises: state.sessionExercises.map(ex =>
            ex.id === exerciseId ? { ...ex, notasPersonales: notas } : ex
          ),
        })),

      saveSession: () => {
        const { activeDay, sessionExercises, history } = get()
        if (!activeDay) return
        const today = todayStr()
        const totalSets = sessionExercises.reduce((sum, ex) => sum + ex.sets.length, 0)
        const completedSets = sessionExercises.reduce(
          (sum, ex) => sum + ex.sets.filter(s => s.completed).length, 0
        )
        const session: WorkoutSessionHistory = {
          id: `${today}-${activeDay}-${Date.now()}`,
          date: today,
          dayName: activeDay,
          exercises: deepCloneExercises(sessionExercises),
          completedAt: new Date().toISOString(),
          totalSets,
          completedSets,
        }
        // Replace any existing session for same date+day, or add new
        const filtered = history.filter(h => !(h.date === today && h.dayName === activeDay))
        set({ history: [session, ...filtered] })
      },

      clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'mcd-workout-store',
    }
  )
)
