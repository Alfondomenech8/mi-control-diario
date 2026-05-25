'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Utensils, Droplets } from 'lucide-react'
import { useFoodStore } from '@/store/foodStore'
import { MealKey } from '@/types'
import ProgressBar from './ProgressBar'

const MEAL_KEYS: MealKey[] = ['desayuno', 'comida', 'merienda', 'cena', 'snacks']
const MEAL_EMOJI: Record<MealKey, string> = {
  desayuno: '🌅', comida: '🍽️', merienda: '🍎', cena: '🌙', snacks: '🍫'
}

export default function ComidaCard() {
  const { getToday } = useFoodStore()
  const today = getToday()

  const statuses = MEAL_KEYS.map(k => ({
    key: k,
    done: !!(today[k].description || today[k].quality),
    quality: today[k].quality,
  }))
  const completed = statuses.filter(s => s.done).length
  const bienCount = statuses.filter(s => s.quality === 'bien').length
  const progress = completed / 5
  const allDone = completed === 5

  return (
    <Link href="/comida">
      <motion.div
        whileTap={{ scale: 0.98 }}
        className={`rounded-3xl border p-5 space-y-3 shadow-sm transition-colors duration-300 ${
          allDone
            ? 'bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200'
            : 'bg-white border-orange-100'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-xl ${allDone ? 'bg-orange-100' : 'bg-orange-50'}`}>
              <Utensils size={18} className="text-orange-600" />
            </div>
            <p className="text-sm font-bold text-gray-800">Nutrición</p>
          </div>
          <div className="flex items-center gap-1 bg-blue-50 rounded-full px-2 py-1">
            <Droplets size={12} className="text-blue-500" />
            <span className="text-xs font-bold text-blue-600">
              {today.aguaLitros.toFixed(1).replace('.', ',')}L
            </span>
          </div>
        </div>

        {/* Meal dots */}
        <div className="flex gap-2">
          {statuses.map(s => (
            <div key={s.key} className="flex-1 flex flex-col items-center gap-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all ${
                s.quality === 'bien'    ? 'bg-green-500' :
                s.quality === 'regular' ? 'bg-yellow-400' :
                s.quality === 'mal'     ? 'bg-red-500' :
                s.done                  ? 'bg-orange-200' : 'bg-gray-100'
              }`}>
                {MEAL_EMOJI[s.key]}
              </div>
            </div>
          ))}
        </div>

        {/* Main metric */}
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-black text-orange-600">{completed}</span>
            <span className="text-lg text-gray-400 font-medium">/5</span>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            comidas{bienCount > 0 ? ` · ${bienCount} 😊 bien` : ''}
          </p>
        </div>

        <ProgressBar value={progress} color={allDone ? 'bg-orange-500' : 'bg-orange-400'} />

        <div className={`w-full py-2.5 rounded-2xl text-center text-sm font-bold ${
          allDone ? 'bg-orange-100 text-orange-700' : 'bg-orange-50 text-orange-700'
        }`}>
          {allDone ? '✓ Todo registrado' : completed === 0 ? 'Registrar comidas' : `Faltan ${5 - completed} comidas`}
        </div>
      </motion.div>
    </Link>
  )
}
