'use client'
import AppShell from '@/components/layout/AppShell'
import DayProgress from '@/components/comida/DayProgress'
import MealCard from '@/components/comida/MealCard'
import WaterTracker from '@/components/comida/WaterTracker'
import DailyStats from '@/components/comida/DailyStats'
import WeeklySummary from '@/components/comida/WeeklySummary'
import { MealKey } from '@/types'

const MEALS: MealKey[] = ['desayuno', 'comida', 'merienda', 'cena', 'snacks']

export default function ComidaPage() {
  return (
    <AppShell title="Nutrición" subtitle="Registro diario">
      {/* Progress overview */}
      <DayProgress />

      {/* Meal cards */}
      {MEALS.map(meal => (
        <MealCard key={meal} meal={meal} />
      ))}

      {/* Water tracker */}
      <WaterTracker />

      {/* Peso + alcohol + notas */}
      <DailyStats />

      {/* Weekly summary */}
      <WeeklySummary />
    </AppShell>
  )
}
