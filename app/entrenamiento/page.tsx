'use client'
import { useEffect } from 'react'
import { useWorkoutStore } from '@/store/workoutStore'
import AppShell from '@/components/layout/AppShell'
import ExcelUpload from '@/components/entrenamiento/ExcelUpload'
import DayTabs from '@/components/entrenamiento/DayTabs'
import ExerciseCard from '@/components/entrenamiento/ExerciseCard'
import DailyProgress from '@/components/entrenamiento/DailyProgress'
import WorkoutHistory from '@/components/entrenamiento/WorkoutHistory'
import { Dumbbell } from 'lucide-react'

export default function EntrenamientoPage() {
  const { plan, activeDay, sessionExercises, setActiveDay } = useWorkoutStore()

  // On mount, if plan exists and activeDay is set but sessionExercises is empty, init session
  useEffect(() => {
    if (plan && activeDay && sessionExercises.length === 0) {
      setActiveDay(activeDay)
    }
  }, [plan, activeDay])

  const activeDayData = plan?.days.find(d => d.dia === activeDay)

  // Group session exercises by bloque
  const byBloque: Record<string, typeof sessionExercises> = {}
  for (const ex of sessionExercises) {
    const key = ex.bloque || 'Principal'
    if (!byBloque[key]) byBloque[key] = []
    byBloque[key].push(ex)
  }

  return (
    <AppShell
      title="Entrenamiento"
      subtitle={activeDay ? activeDayData?.dia : undefined}
    >
      {/* Excel Upload */}
      <ExcelUpload />

      {plan && (
        <>
          {/* Day selector tabs */}
          <DayTabs />

          {/* Daily progress */}
          {sessionExercises.length > 0 && <DailyProgress />}

          {/* Exercise cards grouped by bloque */}
          {sessionExercises.length > 0 ? (
            Object.entries(byBloque).map(([bloque, exercises]) => (
              <div key={bloque} className="space-y-3">
                {bloque !== 'Principal' && bloque !== '' && (
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">
                    {bloque}
                  </h3>
                )}
                {exercises.map(exercise => (
                  <ExerciseCard key={exercise.id} exercise={exercise} />
                ))}
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <Dumbbell size={40} className="text-gray-200 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">Selecciona un día para comenzar</p>
            </div>
          )}

          {/* History */}
          <WorkoutHistory />
        </>
      )}

      {!plan && (
        <div className="text-center py-8 px-4">
          <Dumbbell size={48} className="text-gray-200 mx-auto mb-4" />
          <h2 className="text-lg font-bold text-gray-700 mb-2">Sin plan de entrenamiento</h2>
          <p className="text-sm text-gray-400">
            Sube tu archivo Excel con el plan para empezar a entrenar
          </p>
        </div>
      )}
    </AppShell>
  )
}
