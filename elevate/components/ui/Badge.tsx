import { ReactNode } from 'react'

const variantClass: Record<string, string> = {
  error: 'bg-red-50 text-red-700 border border-red-200',
  warning: 'bg-amber-50 text-amber-700 border border-amber-200',
  info: 'bg-indigo-50 text-indigo-700 border border-indigo-200',
  default: 'bg-slate-100 text-slate-600 border border-slate-200',
}

interface BadgeProps {
  children: ReactNode
  variant?: 'error' | 'warning' | 'info' | 'default'
}

export default function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full ${variantClass[variant]}`}
    >
      {children}
    </span>
  )
}
