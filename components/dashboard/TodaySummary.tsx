'use client'
import { useWorkoutStore } from '@/store/workoutStore'
import { useFoodStore } from '@/store/foodStore'
import { useSmokingStore } from '@/store/smokingStore'
import { useNailStore } from '@/store/nailStore'
import { MealKey } from '@/types'

const MEAL_KEYS: MealKey[] = ['desayuno', 'comida', 'merienda', 'cena', 'snacks']

export default function TodaySummary() {
  const { sessionExercises } = useWorkoutStore()
  const { getToday: foodToday } = useFoodStore()
  const { getTodayEntry, startDate } = useSmokingStore()
  const { getToday: nailToday } = useNailStore()

  const food = foodToday()
  const smokingEntry = getTodayEntry()
  const nail = nailToday()

  const workoutDone = sessionExercises.filter(e => e.completed).length
  const workoutTotal = sessionExercises.length
  const mealsLogged = MEAL_KEYS.filter(k => food[k].description || food[k].quality).length
  const pillsTaken = smokingEntry?.pillsTaken.filter(Boolean).length ?? 0
  const pillsTotal = smokingEntry?.pillsTaken.length ?? 0
  const nailLogged = nail.intensity !== null

  const items = [
    {
      label: 'Gym',
      value: workoutTotal > 0 ? `${workoutDone}/${workoutTotal}` : '—',
      ok: workoutTotal > 0 && workoutDone === workoutTotal,
      color: 'text-indigo-600 bg-indigo-50',
    },
    {
      label: 'Comida',
      value: `${mealsLogged}/5`,
      ok: mealsLogged === 5,
      color: 'text-orange-600 bg-orange-50',
    },
    {
      label: 'Pastillas',
      value: startDate ? `${pillsTaken}/${pillsTotal}` : '—',
      ok: pillsTotal > 0 && pillsTaken === pillsTotal,
      color: 'text-violet-600 bg-violet-50',
    },
    {
      label: 'Uñas',
      value: nailLogged ? (nail.intensity === 'no' ? '💚' : nail.intensity === 'un-poco' ? '💛' : '❤️') : '—',
      ok: nail.intensity === 'no',
      color: 'text-emerald-600 bg-emerald-50',
    },
  ]

  return (
    <div className="flex gap-2">
      {items.map(item => (
        <div
          key={item.label}
          className={`flex-1 rounded-2xl px-2 py-3 text-center ${item.ok ? 'bg-green-50' : item.color}`}
        >
          <p className={`text-base font-black ${item.ok ? 'text-green-600' : ''}`}>
            {item.ok ? '✓' : item.value}
          </p>
          <p className="text-[10px] text-gray-400 mt-0.5 leading-tight">{item.label}</p>
        </div>
      ))}
    </div>
  )
}
