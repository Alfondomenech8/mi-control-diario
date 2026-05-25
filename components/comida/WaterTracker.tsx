'use client'
import { motion } from 'framer-motion'
import { Droplets } from 'lucide-react'
import { useFoodStore } from '@/store/foodStore'

const MAX = 3     // litros
const STEP = 0.25

export default function WaterTracker() {
  const { getToday, setAgua } = useFoodStore()
  const today = getToday()
  const litros = today.aguaLitros
  const drops = Math.round(MAX / STEP) // 12 drops

  const filledDrops = Math.round(litros / STEP)

  function increase() { setAgua(Math.min(litros + STEP, MAX)) }
  function decrease() { setAgua(Math.max(litros - STEP, 0)) }
  function setDrop(i: number) {
    const target = (i + 1) * STEP
    setAgua(litros === target ? target - STEP : target)
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
      <div className="flex items-center gap-2 mb-1">
        <Droplets size={18} className="text-blue-500" />
        <span className="font-bold text-gray-900">Agua</span>
      </div>

      {/* Drop visualization */}
      <div className="flex gap-1.5 flex-wrap">
        {Array.from({ length: drops }, (_, i) => (
          <button
            key={i}
            onClick={() => setDrop(i)}
            className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-150 active:scale-90 ${
              i < filledDrops
                ? 'bg-blue-500 text-white'
                : 'bg-blue-50 text-blue-200'
            }`}
          >
            <span className="text-xs">💧</span>
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={decrease}
          disabled={litros <= 0}
          className="w-12 h-12 rounded-full bg-gray-100 text-gray-600 text-2xl font-bold disabled:opacity-30 active:scale-90 transition-transform flex items-center justify-center"
        >
          −
        </button>
        <div className="text-center">
          <motion.p
            key={litros}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="text-3xl font-bold text-blue-600"
          >
            {litros.toFixed(2).replace('.', ',')} L
          </motion.p>
          <p className="text-xs text-gray-400">objetivo: 2,00 L</p>
        </div>
        <button
          onClick={increase}
          disabled={litros >= MAX}
          className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 text-2xl font-bold disabled:opacity-30 active:scale-90 transition-transform flex items-center justify-center"
        >
          +
        </button>
      </div>
    </div>
  )
}
