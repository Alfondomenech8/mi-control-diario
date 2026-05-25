'use client'
import AppShell from '@/components/layout/AppShell'
import StreakHero from '@/components/unas/StreakHero'
import IntensityButtons from '@/components/unas/IntensityButtons'
import DetailForm from '@/components/unas/DetailForm'
import MonthCalendar from '@/components/unas/MonthCalendar'
import WeeklyNailStats from '@/components/unas/WeeklyNailStats'

export default function UnasPage() {
  return (
    <AppShell title="Hábito — Uñas">
      {/* Streak hero */}
      <StreakHero />

      {/* Main action: 3 big buttons */}
      <IntensityButtons />

      {/* Detail form: appears after selecting intensity */}
      <DetailForm />

      {/* Weekly mini-stats */}
      <WeeklyNailStats />

      {/* Monthly calendar */}
      <MonthCalendar />
    </AppShell>
  )
}
