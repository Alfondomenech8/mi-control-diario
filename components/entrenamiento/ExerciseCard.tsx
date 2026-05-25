'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react'
import { WorkoutExercise } from '@/types'
import { useWorkoutStore } from '@/store/workoutStore'
import SetCircle from './SetCircle'

const MUSCLE_COLORS: Record<string, string> = {
  pecho: 'bg-red-100 text-red-700',
  espalda: 'bg-blue-100 text-blue-700',
  hombros: 'bg-yellow-100 text-yellow-700',
  biceps: 'bg-purple-100 text-purple-700',
  'bíceps': 'bg-purple-100 text-purple-700',
  triceps: 'bg-orange-100 text-orange-700',
  'tríceps': 'bg-orange-100 text-orange-700',
  piernas: 'bg-green-100 text-green-700',
  cuadriceps: 'bg-green-100 text-green-700',
  'cuádriceps': 'bg-green-100 text-green-700',
  isquiotibiales: 'bg-teal-100 text-teal-700',
  gluteos: 'bg-pink-100 text-pink-700',
  'glúteos': 'bg-pink-100 text-pink-700',
  abdominales: 'bg-indigo-100 text-indigo-700',
  core: 'bg-indigo-100 text-indigo-700',
  cardio: 'bg-sky-100 text-sky-700',
}

function getMuscleColor(musculo: string): string {
  const key = musculo.toLowerCase().trim()
  return MUSCLE_COLORS[key] ?? 'bg-gray-100 text-gray-600'
}

interface ExerciseCardProps {
  exercise: WorkoutExercise
}

export default function ExerciseCard({ exercise }: ExerciseCardProps) {
  const { toggleSet, markExerciseStarted, markExerciseCompleted, updatePeso, updateNotas } = useWorkoutStore()
  const [expanded, setExpanded] = useState(false)

  const completedSets = exercise.sets.filter(s => s.completed).length
  const progress = exercise.seriesTotal > 0 ? completedSets / exercise.seriesTotal : 0

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border overflow-hidden transition-colors duration-300 ${
        exercise.completed
          ? 'bg-green-50 border-green-200'
          : exercise.started
          ? 'bg-white border-indigo-200'
          : 'bg-white border-gray-100'
      } shadow-sm`}
      style={{
        borderLeftWidth: exercise.started ? 4 : undefined,
        borderLeftColor: exercise.completed ? '#86efac' : exercise.started ? '#818cf8' : undefined,
      }}
    >
      <div className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${getMuscleColor(exercise.musculo)}`}>
            {exercise.musculo || 'General'}
          </span>
          <span className="text-xs text-gray-400 text-right">{exercise.bloque}</span>
        </div>

        {/* Exercise name */}
        <div>
          <h3 className="text-base font-bold text-gray-900 leading-snug">{exercise.ejercicio}</h3>
          {exercise.repsTiempo && (
            <span className="inline-block mt-1 text-xs font-semibold bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full">
              {exercise.repsTiempo}
            </span>
          )}
        </div>

        {/* Plan notes */}
        {exercise.notasPlan && (
          <p className="text-xs text-gray-400 italic">{exercise.notasPlan}</p>
        )}

        {/* Sets row */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-500">
              Series: {completedSets}/{exercise.seriesTotal}
            </span>
            {completedSets > 0 && (
              <span className="text-xs text-indigo-600 font-semibold">
                {Math.round(progress * 100)}%
              </span>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            {exercise.sets.map(set => (
              <SetCircle
                key={set.index}
                index={set.index}
                completed={set.completed}
                onToggle={() => toggleSet(exercise.id, set.index)}
              />
            ))}
          </div>
        </div>

        {/* Expand toggle (peso + notas) */}
        {(exercise.started || exercise.pesoUsado || exercise.notasPersonales) && (
          <button
            onClick={() => setExpanded(v => !v)}
            className="w-full flex items-center justify-between py-1 text-xs text-gray-400"
          >
            <span>Peso y notas</span>
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        )}

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="expand"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden space-y-2"
            >
              <div>
                <label className="text-xs font-medium text-gray-500 block mb-1">Peso usado (kg)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="Ej: 20kg, 2x10kg..."
                  value={exercise.pesoUsado}
                  onChange={e => updatePeso(exercise.id, e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-indigo-400 bg-gray-50"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 block mb-1">Mis notas</label>
                <textarea
                  placeholder="Cómo fue, sensaciones..."
                  value={exercise.notasPersonales}
                  onChange={e => updateNotas(exercise.id, e.target.value)}
                  rows={2}
                  className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-indigo-400 bg-gray-50 resize-none"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action buttons */}
        <div className="pt-1">
          {exercise.completed ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-green-100"
            >
              <CheckCircle2 size={18} className="text-green-600" />
              <span className="text-sm font-semibold text-green-700">Completado</span>
            </motion.div>
          ) : exercise.started ? (
            <button
              onClick={() => { markExerciseCompleted(exercise.id); setExpanded(true) }}
              className="w-full py-3 rounded-xl border-2 border-green-400 text-green-700 font-semibold text-sm active:scale-95 transition-transform"
            >
              ✓ Marcar como completado
            </button>
          ) : (
            <button
              onClick={() => { markExerciseStarted(exercise.id); setExpanded(true) }}
              className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm active:scale-95 transition-transform shadow-sm"
            >
              Empezar ejercicio
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
