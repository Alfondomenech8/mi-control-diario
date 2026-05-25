'use client'
import { useSmokingStore } from '@/store/smokingStore'
import AppShell from '@/components/layout/AppShell'
import TreatmentSetup from '@/components/fumar/TreatmentSetup'
import TodayPills from '@/components/fumar/TodayPills'
import SmokingLog from '@/components/fumar/SmokingLog'
import StreakAndProgress from '@/components/fumar/StreakAndProgress'
import WeeklySmokingChart from '@/components/fumar/WeeklySmokingChart'

export default function FumarPage() {
  const { startDate } = useSmokingStore()

  if (!startDate) {
    return (
      <AppShell title="Dejar de Fumar">
        <TreatmentSetup />
      </AppShell>
    )
  }

  return (
    <AppShell title="Dejar de Fumar">
      {/* Streak + treatment progress */}
      <StreakAndProgress />

      {/* Today's pills */}
      <TodayPills />

      {/* Smoking + anxiety log */}
      <SmokingLog />

      {/* Weekly chart */}
      <WeeklySmokingChart />
    </AppShell>
  )
}
