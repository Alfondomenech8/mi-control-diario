'use client'
import { motion } from 'framer-motion'
import { Save, RotateCcw, Trophy } from 'lucide-react'
import { useWorkoutStore } from '@/store/workoutStore'

export default function DailyProgress() {
  const { sessionExercises, saveSession, resetSession } = useWorkoutStore()

  if (sessionExercises.length === 0) return null

  const totalExercises = sessionExercises.length
  const completedExercises = sessionExercises.filter(e => e.completed).length
  const totalSets = sessionExercises.reduce((sum, e) => sum + e.sets.length, 0)
  const completedSets = sessionExercises.reduce(
    (sum, e) => sum + e.sets.filter(s => s.completed).length, 0
  )
  const percent = totalSets > 0 ? Math.round((completedSets / totalSets) * 100) : 0
  const isAllDone = completedExercises === totalExercises

  return (
    <div className={`rounded-2xl border p-4 space-y-3 ${
      isAllDone ? 'bg-green-50 border-green-200' : 'bg-white border-gray-100 shadow-sm'
    }`}>
      {isAllDone ? (
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-100 rounded-xl">
            <Trophy size={20} className="text-green-600" />
          </div>
          <div>
            <p className="font-bold text-green-800">¡Entrenamiento completado!</p>
            <p className="text-xs text-green-600">Todos los ejercicios finalizados</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-gray-900">{percent}%</p>
            <p className="text-xs text-gray-500 mt-0.5">
              {completedExercises}/{totalExercises} ejercicios · {completedSets}/{totalSets} series
            </p>
          </div>
          <div className="text-right text-xs text-gray-400">
            {totalSets - completedSets} series<br />pendientes
          </div>
        </div>
      )}

      {/* Progress bar */}
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${isAllDone ? 'bg-green-500' : 'bg-indigo-500'}`}
          animate={{ width: `${percent}%` }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-2 pt-1">
        <button
          onClick={saveSession}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold active:scale-95 transition-transform"
        >
          <Save size={15} />
          Guardar sesión
        </button>
        <button
          onClick={resetSession}
          className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-gray-200 text-gray-500 text-sm active:scale-95 transition-transform"
        >
          <RotateCcw size={14} />
          Reiniciar
        </button>
      </div>
    </div>
  )
}
