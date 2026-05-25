'use client'
import { useState, useMemo } from 'react'
import AppShell from '@/components/layout/AppShell'
import { useWorkoutStore } from '@/store/workoutStore'
import { useFoodStore } from '@/store/foodStore'
import { useSmokingStore } from '@/store/smokingStore'
import { useNailStore } from '@/store/nailStore'
import { todayStr } from '@/lib/utils'
import { ChevronLeft, ChevronRight, Dumbbell, Utensils, Pill, Hand } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { MealKey } from '@/types'

const MEAL_KEYS: MealKey[] = ['desayuno', 'comida', 'merienda', 'cena', 'snacks']
const MEAL_LABELS: Record<MealKey, string> = {
  desayuno: '🌅 Desayuno', comida: '🍽️ Comida', merienda: '🍎 Merienda',
  cena: '🌙 Cena', snacks: '🍫 Snacks',
}
const QUALITY_LABELS = { bien: '😊 Bien', regular: '😐 Regular', mal: '😞 Mal' }

function formatDateLong(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

function cap(s: string) { return s.charAt(0).toUpperCase() + s.slice(1) }

export default function HistorialPage() {
  const { history: workoutHistory } = useWorkoutStore()
  const { entries: foodEntries } = useFoodStore()
  const { entries: smokingEntries } = useSmokingStore()
  const { entries: nailEntries } = useNailStore()

  // Collect all unique dates that have any data
  const allDates = useMemo(() => {
    const set = new Set<string>()
    workoutHistory.forEach(e => set.add(e.date))
    foodEntries.forEach(e => set.add(e.date))
    smokingEntries.forEach(e => set.add(e.date))
    nailEntries.forEach(e => set.add(e.date))
    return [...set].sort((a, b) => b.localeCompare(a)) // newest first
  }, [workoutHistory, foodEntries, smokingEntries, nailEntries])

  const today = todayStr()
  const [selectedDate, setSelectedDate] = useState(today)

  const currentIdx = allDates.indexOf(selectedDate)

  function goNext() {
    if (currentIdx > 0) setSelectedDate(allDates[currentIdx - 1])
  }
  function goPrev() {
    if (currentIdx < allDates.length - 1) setSelectedDate(allDates[currentIdx + 1])
  }

  // Get data for selected date
  const workout = workoutHistory.find(e => e.date === selectedDate) ?? null
  const food = foodEntries.find(e => e.date === selectedDate) ?? null
  const smoking = smokingEntries.find(e => e.date === selectedDate) ?? null
  const nails = nailEntries.find(e => e.date === selectedDate) ?? null

  const hasData = !!(workout || food || smoking || nails)

  return (
    <AppShell title="Historial">
      {allDates.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="text-6xl">📅</div>
          <p className="text-gray-500 font-medium text-center">Sin historial aún</p>
          <p className="text-sm text-gray-400 text-center px-8">Los días que registres aparecerán aquí</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Date navigator */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-center justify-between">
              <button
                onClick={goPrev}
                disabled={currentIdx >= allDates.length - 1}
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center active:scale-90 transition-transform disabled:opacity-30"
              >
                <ChevronLeft size={18} className="text-gray-600" />
              </button>
              <div className="text-center">
                <p className="font-bold text-gray-900 text-sm">
                  {cap(formatDateLong(selectedDate))}
                </p>
                {selectedDate === today && (
                  <span className="text-xs bg-indigo-100 text-indigo-600 font-semibold px-2 py-0.5 rounded-full">Hoy</span>
                )}
              </div>
              <button
                onClick={goNext}
                disabled={currentIdx <= 0}
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center active:scale-90 transition-transform disabled:opacity-30"
              >
                <ChevronRight size={18} className="text-gray-600" />
              </button>
            </div>
            {/* Date dots */}
            <div className="flex gap-1 mt-3 justify-center flex-wrap">
              {allDates.slice(0, 14).map(d => (
                <button
                  key={d}
                  onClick={() => setSelectedDate(d)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    d === selectedDate ? 'bg-indigo-600 scale-125' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDate}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {!hasData ? (
                <div className="text-center py-12">
                  <p className="text-gray-300 text-5xl mb-3">📭</p>
                  <p className="text-gray-400 text-sm">Sin datos para este día</p>
                </div>
              ) : (
                <>
                  {/* Workout */}
                  {workout && (
                    <div className="bg-white rounded-2xl border border-indigo-100 p-4 space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-indigo-50 rounded-xl"><Dumbbell size={16} className="text-indigo-600" /></div>
                        <span className="font-bold text-gray-800">Entrenamiento</span>
                        <span className="ml-auto text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full font-semibold">
                          {workout.completedSets}/{workout.totalSets} series
                        </span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-500 rounded-full"
                          style={{ width: `${workout.totalSets > 0 ? (workout.completedSets / workout.totalSets) * 100 : 0}%` }}
                        />
                      </div>
                      <div className="space-y-2">
                        {workout.exercises.map(ex => (
                          <div key={ex.id} className="flex items-start gap-2 py-1.5 border-b border-gray-50 last:border-0">
                            <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                              ex.completed ? 'bg-green-500' : ex.started ? 'bg-yellow-400' : 'bg-gray-200'
                            }`} />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-gray-800 truncate">{ex.ejercicio}</p>
                              <p className="text-xs text-gray-400">
                                {ex.sets.filter(s => s.completed).length}/{ex.sets.length} series
                                {ex.pesoUsado ? ` · ${ex.pesoUsado}` : ''}
                              </p>
                            </div>
                            <span className="text-xs text-gray-300 flex-shrink-0">{ex.musculo}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Food */}
                  {food && (
                    <div className="bg-white rounded-2xl border border-orange-100 p-4 space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-orange-50 rounded-xl"><Utensils size={16} className="text-orange-600" /></div>
                        <span className="font-bold text-gray-800">Nutrición</span>
                        <span className="ml-auto text-xs text-gray-400">💧 {food.aguaLitros.toFixed(1)}L</span>
                      </div>
                      <div className="space-y-1.5">
                        {MEAL_KEYS.map(k => {
                          const meal = food[k]
                          if (!meal.description && !meal.quality) return null
                          return (
                            <div key={k} className="flex items-start gap-2">
                              <span className="text-xs text-gray-400 w-20 flex-shrink-0 pt-0.5">{MEAL_LABELS[k]}</span>
                              <div className="flex-1 min-w-0">
                                {meal.description && <p className="text-xs text-gray-700 truncate">{meal.description}</p>}
                                {meal.quality && (
                                  <span className={`text-xs font-medium ${
                                    meal.quality === 'bien' ? 'text-green-600' :
                                    meal.quality === 'regular' ? 'text-yellow-600' : 'text-red-600'
                                  }`}>
                                    {QUALITY_LABELS[meal.quality]}
                                  </span>
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                      {food.peso && (
                        <p className="text-xs text-gray-500 pt-1 border-t border-gray-50">⚖️ Peso: {food.peso} kg</p>
                      )}
                      {food.alcohol && (
                        <p className="text-xs text-purple-600 font-medium">🍷 Alcohol: {food.cantidadAlcohol || 'sí'}</p>
                      )}
                    </div>
                  )}

                  {/* Smoking */}
                  {smoking && (
                    <div className="bg-white rounded-2xl border border-violet-100 p-4 space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-violet-50 rounded-xl"><Pill size={16} className="text-violet-600" /></div>
                        <span className="font-bold text-gray-800">Tratamiento</span>
                        <span className="ml-auto text-xs text-gray-400">Día {smoking.treatmentDay}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex gap-1">
                          {smoking.pillsTaken.map((taken, i) => (
                            <span key={i} className={`text-sm ${taken ? '💊' : '⬜'}`}>{taken ? '💊' : '○'}</span>
                          ))}
                        </div>
                        <span className="text-xs text-gray-400">
                          {smoking.pillsTaken.filter(Boolean).length}/{smoking.pillsTaken.length} pastillas
                        </span>
                      </div>
                      <p className="text-xs">
                        {smoking.fumado
                          ? <span className="text-red-500">🚬 {smoking.cigarrillos} {smoking.cigarrillos === 1 ? 'cigarro' : 'cigarros'}</span>
                          : <span className="text-green-600">🚭 Sin fumar</span>
                        }
                        {smoking.ansiedad && (
                          <span className="text-gray-400 ml-2">
                            · Ansiedad: {smoking.ansiedad}
                          </span>
                        )}
                      </p>
                    </div>
                  )}

                  {/* Nails */}
                  {nails && (
                    <div className="bg-white rounded-2xl border border-emerald-100 p-4 space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-emerald-50 rounded-xl"><Hand size={16} className="text-emerald-600" /></div>
                        <span className="font-bold text-gray-800">Uñas</span>
                        <span className={`ml-auto text-xs font-bold px-2.5 py-1 rounded-full ${
                          nails.intensity === 'no'       ? 'bg-green-100 text-green-700' :
                          nails.intensity === 'un-poco'  ? 'bg-yellow-100 text-yellow-700' :
                          nails.intensity === 'bastante' ? 'bg-red-100 text-red-600' :
                          'bg-gray-100 text-gray-400'
                        }`}>
                          {nails.intensity === 'no' ? 'Limpio 💚' :
                           nails.intensity === 'un-poco' ? 'Un poco 💛' :
                           nails.intensity === 'bastante' ? 'Bastante ❤️' : 'Sin registrar'}
                        </span>
                      </div>
                      {nails.reasons.length > 0 && (
                        <p className="text-xs text-gray-500">Motivos: {nails.reasons.join(', ')}</p>
                      )}
                      {nails.notas && <p className="text-xs text-gray-400 italic">{nails.notas}</p>}
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </AppShell>
  )
}
