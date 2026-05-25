'use client'
import { MealKey, MealQuality } from '@/types'
import { useFoodStore } from '@/store/foodStore'
import QualityPicker from './QualityPicker'

const MEAL_CONFIG: Record<MealKey, { emoji: string; name: string; placeholder: string }> = {
  desayuno: { emoji: '🌅', name: 'Desayuno', placeholder: 'Avena, tostadas, café...' },
  comida:   { emoji: '🍽️', name: 'Comida',   placeholder: 'Menú del día, ensalada...' },
  merienda: { emoji: '🍎', name: 'Merienda', placeholder: 'Fruta, yogur, frutos secos...' },
  cena:     { emoji: '🌙', name: 'Cena',     placeholder: 'Verduras, proteína...' },
  snacks:   { emoji: '🍫', name: 'Snacks',   placeholder: 'Algo entre horas...' },
}

const QUALITY_BADGE: Record<NonNullable<MealQuality>, string> = {
  bien:    'bg-green-100 text-green-700',
  regular: 'bg-yellow-100 text-yellow-700',
  mal:     'bg-red-100 text-red-600',
}

const QUALITY_LABEL: Record<NonNullable<MealQuality>, string> = {
  bien:    'Bien 😊',
  regular: 'Regular 😐',
  mal:     'Mal 😞',
}

const BORDER_STYLE: Record<NonNullable<MealQuality>, string> = {
  bien:    'border-l-4 border-l-green-400',
  regular: 'border-l-4 border-l-yellow-400',
  mal:     'border-l-4 border-l-red-400',
}

interface Props { meal: MealKey }

export default function MealCard({ meal }: Props) {
  const { getToday, updateMealDescription, updateMealQuality } = useFoodStore()
  const today = getToday()
  const entry = today[meal]
  const cfg = MEAL_CONFIG[meal]

  const borderClass = entry.quality
    ? BORDER_STYLE[entry.quality]
    : entry.description
    ? 'border-l-4 border-l-indigo-200'
    : ''

  return (
    <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden ${borderClass}`}>
      <div className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">{cfg.emoji}</span>
            <span className="font-bold text-gray-900">{cfg.name}</span>
          </div>
          {entry.quality ? (
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${QUALITY_BADGE[entry.quality]}`}>
              {QUALITY_LABEL[entry.quality]}
            </span>
          ) : (
            <span className="text-xs text-gray-300 font-medium">pendiente</span>
          )}
        </div>

        {/* Textarea */}
        <textarea
          value={entry.description}
          onChange={e => updateMealDescription(meal, e.target.value)}
          placeholder={cfg.placeholder}
          rows={2}
          className="w-full rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-indigo-300 resize-none leading-relaxed"
        />

        {/* Quality picker */}
        <QualityPicker
          value={entry.quality}
          onChange={q => updateMealQuality(meal, q)}
        />
      </div>
    </div>
  )
}
