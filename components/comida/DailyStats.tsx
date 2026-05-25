'use client'
import { useState } from 'react'
import { Scale, Wine, FileText, ChevronDown, ChevronUp } from 'lucide-react'
import { useFoodStore } from '@/store/foodStore'
import { AnimatePresence, motion } from 'framer-motion'

export default function DailyStats() {
  const { getToday, setPeso, setAlcohol, setCantidadAlcohol, setNotas } = useFoodStore()
  const today = getToday()
  const [notasOpen, setNotasOpen] = useState(false)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="divide-y divide-gray-50">

        {/* Peso */}
        <div className="flex items-center gap-3 px-4 py-3.5">
          <div className="p-2 bg-indigo-50 rounded-xl flex-shrink-0">
            <Scale size={18} className="text-indigo-500" />
          </div>
          <span className="text-sm font-semibold text-gray-700 flex-shrink-0">Peso</span>
          <input
            type="text"
            inputMode="decimal"
            placeholder="72.5 kg"
            value={today.peso}
            onChange={e => setPeso(e.target.value)}
            className="flex-1 text-right text-sm font-bold text-gray-900 bg-transparent focus:outline-none placeholder-gray-300"
          />
        </div>

        {/* Alcohol */}
        <div className="px-4 py-3.5 space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-50 rounded-xl flex-shrink-0">
              <Wine size={18} className="text-purple-500" />
            </div>
            <span className="text-sm font-semibold text-gray-700 flex-1">Alcohol</span>
            {/* Toggle */}
            <button
              onClick={() => setAlcohol(!today.alcohol)}
              className={`relative w-14 h-7 rounded-full transition-all duration-200 ${
                today.alcohol ? 'bg-purple-500' : 'bg-gray-200'
              }`}
            >
              <span className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-all duration-200 ${
                today.alcohol ? 'left-7' : 'left-0.5'
              }`} />
            </button>
          </div>
          <AnimatePresence>
            {today.alcohol && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden pl-11"
              >
                <input
                  type="text"
                  placeholder="¿Qué y cuánto? Ej: 2 cervezas"
                  value={today.cantidadAlcohol}
                  onChange={e => setCantidadAlcohol(e.target.value)}
                  className="w-full rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 text-sm focus:outline-none focus:border-indigo-300"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Notas */}
        <button
          onClick={() => setNotasOpen(v => !v)}
          className="w-full flex items-center gap-3 px-4 py-3.5"
        >
          <div className="p-2 bg-gray-50 rounded-xl flex-shrink-0">
            <FileText size={18} className="text-gray-400" />
          </div>
          <span className="text-sm font-semibold text-gray-700 flex-1 text-left">
            Notas del día
          </span>
          {today.notas
            ? <span className="text-xs text-indigo-500 font-medium">editado</span>
            : notasOpen
            ? <ChevronUp size={16} className="text-gray-400" />
            : <ChevronDown size={16} className="text-gray-400" />}
        </button>
        <AnimatePresence>
          {notasOpen && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4">
                <textarea
                  value={today.notas}
                  onChange={e => setNotas(e.target.value)}
                  placeholder="Cómo te sentiste hoy con la alimentación..."
                  rows={3}
                  className="w-full rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 text-sm focus:outline-none focus:border-indigo-300 resize-none"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
