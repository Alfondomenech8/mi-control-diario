'use client'
import { useState } from 'react'
import { ChevronDown, ChevronUp, TrendingUp } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useFoodStore } from '@/store/foodStore'
import { FoodDayEntry, MealKey } from '@/types'

const MEAL_KEYS: MealKey[] = ['desayuno', 'comida', 'merienda', 'cena', 'snacks']

function formatShortDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric' })
}

function analyzeWeek(days: FoodDayEntry[]) {
  const sinAlcohol = days.filter(d => !d.alcohol).length
  const totalBien = days.reduce((sum, d) =>
    sum + MEAL_KEYS.filter(k => d[k].quality === 'bien').length, 0)
  const totalMeals = days.reduce((sum, d) =>
    sum + MEAL_KEYS.filter(k => d[k].description || d[k].quality).length, 0)
  const diasRegistrados = days.filter(d =>
    MEAL_KEYS.some(k => d[k].description || d[k].quality)
  ).length
  const pesos = days.filter(d => d.peso).map(d => ({ date: d.date, peso: d.peso }))
  return { sinAlcohol, totalBien, totalMeals, diasRegistrados, pesos }
}

export default function WeeklySummary() {
  const { getLastDays } = useFoodStore()
  const [open, setOpen] = useState(false)

  const days = getLastDays(7)
  if (days.length === 0) return null

  const stats = analyzeWeek(days)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between p-4"
      >
        <div className="flex items-center gap-2">
          <TrendingUp size={16} className="text-indigo-400" />
          <span className="text-sm font-semibold text-gray-700">Resumen semanal</span>
        </div>
        {open ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t border-gray-50"
          >
            <div className="p-4 space-y-4">
              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-green-50 rounded-xl p-3">
                  <p className="text-2xl font-bold text-green-700">{stats.sinAlcohol}<span className="text-sm font-normal text-green-500">/{days.length}</span></p>
                  <p className="text-xs text-green-600 mt-0.5">Días sin alcohol</p>
                </div>
                <div className="bg-indigo-50 rounded-xl p-3">
                  <p className="text-2xl font-bold text-indigo-700">{stats.totalBien}</p>
                  <p className="text-xs text-indigo-600 mt-0.5">Comidas buenas 😊</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-2xl font-bold text-gray-700">{stats.totalMeals}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Comidas registradas</p>
                </div>
                <div className="bg-orange-50 rounded-xl p-3">
                  <p className="text-2xl font-bold text-orange-700">{stats.diasRegistrados}</p>
                  <p className="text-xs text-orange-600 mt-0.5">Días con registro</p>
                </div>
              </div>

              {/* Peso evolution */}
              {stats.pesos.length > 0 && (
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Evolución peso</p>
                  <div className="space-y-1">
                    {stats.pesos.map(p => (
                      <div key={p.date} className="flex justify-between items-center py-1.5 border-b border-gray-50 last:border-0">
                        <span className="text-sm text-gray-500">{formatShortDate(p.date)}</span>
                        <span className="text-sm font-bold text-gray-900">{p.peso} kg</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Daily breakdown */}
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Detalle diario</p>
                <div className="space-y-1">
                  {days.map(day => {
                    const mealsDone = MEAL_KEYS.filter(k => day[k].description || day[k].quality).length
                    const bien = MEAL_KEYS.filter(k => day[k].quality === 'bien').length
                    const mal = MEAL_KEYS.filter(k => day[k].quality === 'mal').length
                    // suppress unused variable warnings
                    void mealsDone; void bien; void mal
                    return (
                      <div key={day.date} className="flex items-center gap-2 py-1.5">
                        <span className="text-xs text-gray-400 w-20 flex-shrink-0">{formatShortDate(day.date)}</span>
                        <div className="flex gap-1 flex-1">
                          {MEAL_KEYS.map(k => (
                            <div key={k} className={`flex-1 h-2 rounded-full ${
                              day[k].quality === 'bien' ? 'bg-green-400' :
                              day[k].quality === 'regular' ? 'bg-yellow-400' :
                              day[k].quality === 'mal' ? 'bg-red-400' :
                              day[k].description ? 'bg-indigo-200' : 'bg-gray-100'
                            }`} />
                          ))}
                        </div>
                        {day.alcohol && <span className="text-xs">🍷</span>}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
