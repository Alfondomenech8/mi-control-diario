'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { CalendarDays, Settings, ChevronRight } from 'lucide-react'
import BottomNav from '@/components/layout/BottomNav'
import GreetingHeader from '@/components/dashboard/GreetingHeader'
import TodaySummary from '@/components/dashboard/TodaySummary'
import EntrenamientoCard from '@/components/dashboard/EntrenamientoCard'
import ComidaCard from '@/components/dashboard/ComidaCard'
import FumarCard from '@/components/dashboard/FumarCard'
import UnasCard from '@/components/dashboard/UnasCard'
import SkeletonCard from '@/components/dashboard/SkeletonCard'

const STAGGER = 0.07

function CardWrapper({ children, index }: { children: React.ReactNode; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * STAGGER, duration: 0.35, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-lg mx-auto px-4 pb-24 space-y-4">
        {/* Greeting */}
        <GreetingHeader />

        {/* Quick access to historial + ajustes */}
        <div className="flex gap-2 -mt-2">
          <Link href="/historial" className="flex-1">
            <motion.div
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-3"
            >
              <CalendarDays size={16} className="text-indigo-400" />
              <span className="text-sm font-semibold text-gray-700">Ver historial</span>
              <ChevronRight size={14} className="text-gray-300 ml-auto" />
            </motion.div>
          </Link>
          <Link href="/ajustes">
            <motion.div
              whileTap={{ scale: 0.96 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-3 flex items-center justify-center"
            >
              <Settings size={18} className="text-gray-400" />
            </motion.div>
          </Link>
        </div>

        {/* Quick summary row */}
        {mounted ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <TodaySummary />
          </motion.div>
        ) : (
          <div className="flex gap-2">
            {[0, 1, 2, 3].map(i => (
              <div key={i} className="flex-1 h-16 rounded-2xl bg-gray-100 animate-pulse" />
            ))}
          </div>
        )}

        {/* Section label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1 pt-1"
        >
          Hábitos de hoy
        </motion.p>

        {/* Habit cards */}
        {mounted ? (
          <>
            <CardWrapper index={0}><EntrenamientoCard /></CardWrapper>
            <CardWrapper index={1}><ComidaCard /></CardWrapper>
            <CardWrapper index={2}><FumarCard /></CardWrapper>
            <CardWrapper index={3}><UnasCard /></CardWrapper>
          </>
        ) : (
          <>
            {[0, 1, 2, 3].map(i => <SkeletonCard key={i} />)}
          </>
        )}
      </div>

      <BottomNav />
    </div>
  )
}
