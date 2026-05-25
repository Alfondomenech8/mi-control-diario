'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Dumbbell, Utensils, Pill, Hand } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { href: '/',              icon: Home,     label: 'Inicio'  },
  { href: '/entrenamiento', icon: Dumbbell, label: 'Gym'     },
  { href: '/comida',        icon: Utensils, label: 'Comida'  },
  { href: '/fumar',         icon: Pill,     label: 'Fumar'   },
  { href: '/unas',          icon: Hand,     label: 'Uñas'    },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      {/* Blur backdrop */}
      <div className="absolute inset-0 bg-white/90 backdrop-blur-xl border-t border-gray-100" />

      <div className="relative flex items-center justify-around h-16 px-1 pb-safe max-w-lg mx-auto">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = pathname === href
          return (
            <Link key={href} href={href} className="flex-1 flex justify-center">
              <motion.div
                whileTap={{ scale: 0.82 }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                className="relative flex flex-col items-center justify-center gap-0.5 w-14 py-1.5"
              >
                {/* Active background pill */}
                {active && (
                  <motion.div
                    layoutId="nav-active-bg"
                    className="absolute inset-0 bg-indigo-50 rounded-2xl"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}

                {/* Icon */}
                <Icon
                  size={22}
                  strokeWidth={active ? 2.5 : 1.75}
                  className={cn(
                    'relative z-10 transition-colors duration-150',
                    active ? 'text-indigo-600' : 'text-gray-400'
                  )}
                />

                {/* Label */}
                <span className={cn(
                  'relative z-10 text-[10px] font-semibold leading-none transition-colors duration-150',
                  active ? 'text-indigo-600' : 'text-gray-400'
                )}>
                  {label}
                </span>

                {/* Active dot */}
                {active && (
                  <motion.div
                    layoutId="nav-dot"
                    className="absolute -bottom-0.5 w-1 h-1 bg-indigo-600 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.div>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
