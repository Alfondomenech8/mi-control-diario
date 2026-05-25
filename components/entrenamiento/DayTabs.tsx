'use client'
import { useRef, useEffect } from 'react'
import { useWorkoutStore } from '@/store/workoutStore'
import { todayStr } from '@/lib/utils'

export default function DayTabs() {
  const { plan, activeDay, setActiveDay, history } = useWorkoutStore()
  const scrollRef = useRef<HTMLDivElement>(null)
  const today = todayStr()

  if (!plan) return null

  // Scroll active tab into view
  useEffect(() => {
    if (!scrollRef.current || !activeDay) return
    const activeEl = scrollRef.current.querySelector('[data-active="true"]') as HTMLElement
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    }
  }, [activeDay])

  return (
    <div
      ref={scrollRef}
      className="flex gap-2 overflow-x-auto pb-1"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      {plan.days.map(day => {
        const isActive = activeDay === day.dia
        const histEntry = history.find(h => h.date === today && h.dayName === day.dia)
        const isDayComplete = histEntry
          ? histEntry.completedSets === histEntry.totalSets && histEntry.totalSets > 0
          : false

        return (
          <button
            key={day.dia}
            data-active={isActive}
            onClick={() => setActiveDay(day.dia)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 relative ${
              isActive
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-500'
            }`}
          >
            {day.dia}
            {isDayComplete && (
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white" />
            )}
          </button>
        )
      })}
    </div>
  )
}
