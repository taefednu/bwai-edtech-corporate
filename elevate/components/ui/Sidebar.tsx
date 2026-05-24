'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import {
  BookOpen,
  MessageCircle,
  Clock,
  LayoutDashboard,
  Settings,
  Flame,
} from 'lucide-react'

interface SidebarProps {
  locale: string
  streak: number
}

const NAV_ITEMS = [
  { key: 'review', segment: 'review', icon: BookOpen },
  { key: 'practice', segment: 'practice', icon: MessageCircle },
  { key: 'history', segment: 'history', icon: Clock },
  { key: 'dashboard', segment: 'dashboard', icon: LayoutDashboard },
  { key: 'settings', segment: 'settings', icon: Settings },
] as const

export default function Sidebar({ locale, streak }: SidebarProps) {
  const pathname = usePathname()
  const t = useTranslations('nav')

  return (
    <aside className="w-60 h-screen flex flex-col bg-white border-r border-slate-200 flex-shrink-0">
      <div className="px-5 py-5 border-b border-slate-200">
        <span className="text-lg font-bold text-slate-900 tracking-tight">Elevate</span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ key, segment, icon: Icon }) => {
          const href = `/${locale}/employee/${segment}`
          const isActive = pathname.includes(`/${segment}`)
          return (
            <Link
              key={key}
              href={href}
              className={`relative flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-colors duration-150 ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-2 bottom-2 w-0.5 bg-indigo-600 rounded-full" />
              )}
              <Icon size={18} strokeWidth={isActive ? 2 : 1.5} />
              {t(key as 'review' | 'practice' | 'history' | 'dashboard' | 'settings')}
            </Link>
          )
        })}
      </nav>

      <div className="px-5 py-4 border-t border-slate-200">
        <div className="flex items-center gap-2">
          <Flame size={16} className="text-amber-500" />
          <span className="text-sm font-medium text-slate-700">{streak} {t('streak_suffix')}</span>
        </div>
      </div>
    </aside>
  )
}
