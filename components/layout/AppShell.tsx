import BottomNav from './BottomNav'

interface AppShellProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
  headerRight?: React.ReactNode
}

export default function AppShell({ children, title, subtitle, headerRight }: AppShellProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      {title && (
        <header className="sticky top-0 z-40 bg-gray-50/90 dark:bg-gray-950/90 backdrop-blur-md px-4 pt-12 pb-3">
          <div className="flex items-end justify-between max-w-lg mx-auto w-full">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
              {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>}
            </div>
            {headerRight && <div>{headerRight}</div>}
          </div>
        </header>
      )}
      <main className="flex-1 px-4 py-4 pb-24 space-y-4 max-w-lg mx-auto w-full">
        {children}
      </main>
      <BottomNav />
    </div>
  )
}
