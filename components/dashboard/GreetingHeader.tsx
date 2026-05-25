'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

function getGreeting(): { text: string; emoji: string } {
  const h = new Date().getHours()
  if (h < 6)  return { text: 'Buenas noches', emoji: '🌙' }
  if (h < 12) return { text: 'Buenos días',   emoji: '☀️' }
  if (h < 18) return { text: 'Buenas tardes', emoji: '🌤️' }
  if (h < 22) return { text: 'Buenas noches', emoji: '🌙' }
  return       { text: 'Buenas noches',  emoji: '🌙' }
}

function formatDateES(date: Date): string {
  return date.toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

export default function GreetingHeader() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const { text, emoji } = getGreeting()
  const dateStr = formatDateES(new Date())
  const capitalized = dateStr.charAt(0).toUpperCase() + dateStr.slice(1)

  if (!mounted) {
    return <div className="h-16 animate-pulse" />
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-12 pb-2"
    >
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-black text-gray-900">{text}</h1>
        <motion.span
          animate={{ rotate: [0, -15, 15, -8, 0] }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-2xl"
        >
          {emoji}
        </motion.span>
      </div>
      <p className="text-sm text-gray-400 mt-0.5">{capitalized}</p>
    </motion.div>
  )
}
