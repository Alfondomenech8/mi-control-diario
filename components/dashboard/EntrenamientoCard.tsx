'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Dumbbell, ChevronRight, CheckCircle2 } from 'lucide-react'
import { useWorkoutStore } from '@/store/workoutStore'
import ProgressBar from './ProgressBar'

export default function EntrenamientoCard() {
  const { plan, sessionExercises, activeDay } = useWorkoutStore()

  const totalEx = sessionExercises.length
  const completedEx = sessionExercises.filter(e => e.completed).length
  const totalSets = sessionExercises.reduce((s, e) => s + e.sets.length, 0)
  const completedSets = sessionExercises.reduce((s, e) => s + e.sets.filter(x => x.completed).length, 0)
  const progress = totalSets > 0 ? completedSets / totalSets : 0
  const allDone = totalEx > 0 && completedEx === totalEx

  if (!plan) {
    return (
      <Link href="/entrenamiento">
        <motion.div
          whileTap={{ scale: 0.98 }}
          className="rounded-3xl bg-white border-2 border-dashed border-indigo-100 p-5 flex flex-col items-center justify-center gap-3 min-h-[160px]"
        >
          <div className="p-3 bg-indigo-50 rounded-2xl">
            <Dumbbell size={28} className="text-indigo-400" />
          </div>
          <div className="text-center">
            <p className="font-bold text-gray-700">Sin plan de entrenamiento</p>
            <p className="text-xs text-gray-400 mt-1">Toca para subir tu Excel</p>
          </div>
        </motion.div>
      </Link>
    )
  }

  return (
    <Link href="/entrenamiento">
      <motion.div
        whileTap={{ scale: 0.98 }}
        className={`rounded-3xl border p-5 space-y-3 shadow-sm transition-colors duration-300 ${
          allDone
            ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200'
            : 'bg-white border-indigo-100'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-xl ${allDone ? 'bg-green-100' : 'bg-indigo-50'}`}>
              <Dumbbell size={18} className={allDone ? 'text-green-600' : 'text-indigo-600'} />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">Entrenamiento</p>
              {activeDay && <p className="text-xs text-gray-400">{activeDay}</p>}
            </div>
          </div>
          {allDone ? (
            <CheckCircle2 size={22} className="text-green-500" />
          ) : (
            <ChevronRight size={18} className="text-gray-300" />
          )}
        </div>

        {/* Main metric */}
        <div>
          <div className="flex items-baseline gap-1">
            <span className={`text-4xl font-black ${allDone ? 'text-green-600' : 'text-indigo-600'}`}>
              {completedEx}
            </span>
            <span className="text-lg text-gray-400 font-medium">/{totalEx}</span>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            ejercicios · {completedSets}/{totalSets} series
          </p>
        </div>

        {/* Progress */}
        <ProgressBar value={progress} color={allDone ? 'bg-green-500' : 'bg-indigo-500'} />

        {/* CTA */}
        <div className={`w-full py-2.5 rounded-2xl text-center text-sm font-bold transition-colors ${
          allDone
            ? 'bg-green-100 text-green-700'
            : totalEx === 0
            ? 'bg-indigo-600 text-white'
            : 'bg-indigo-50 text-indigo-700'
        }`}>
          {allDone ? '✓ Completado' : totalEx === 0 ? 'Empezar entrenamiento' : 'Continuar'}
        </div>
      </motion.div>
    </Link>
  )
}
