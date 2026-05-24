'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import ScriptHighlight from '@/components/ui/ScriptHighlight'
import type { MockMistake } from '@/lib/mock-data'

const severityBarColor: Record<string, string> = {
  high: 'bg-red-500',
  medium: 'bg-amber-400',
  low: 'bg-slate-300',
}

const typeVariant: Record<string, 'error' | 'warning' | 'info' | 'default'> = {
  objection_handling: 'warning',
  closing: 'error',
  rapport: 'info',
  product_knowledge: 'default',
}

interface MistakeCardProps {
  mistake: MockMistake
  index: number
}

export default function MistakeCard({ mistake, index }: MistakeCardProps) {
  const [open, setOpen] = useState(false)
  const t = useTranslations('review')

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06, ease: [0.4, 0, 0.2, 1] }}
    >
      <Card className="overflow-hidden">
        <div className="flex">
          {/* Severity bar */}
          <div className={`w-1 flex-shrink-0 ${severityBarColor[mistake.severity]}`} />

          <div className="flex-1 min-w-0">
            {/* Header — always visible */}
            <button
              onClick={() => setOpen((o) => !o)}
              className="w-full flex items-start gap-3 px-5 py-4 text-left cursor-pointer hover:bg-slate-50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
              aria-expanded={open}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <Badge variant={typeVariant[mistake.type] ?? 'default'}>
                    {t(`types.${mistake.type}` as 'types.objection_handling')}
                  </Badge>
                  <span className="text-xs text-slate-400">
                    {t(`severity.${mistake.severity}` as 'severity.high')}
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed pr-4">
                  {mistake.description}
                </p>
              </div>
              <span className="flex-shrink-0 text-slate-400 mt-0.5">
                {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </span>
            </button>

            {/* Expanded content */}
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 space-y-4 border-t border-slate-100 pt-4">
                    {/* Script fragment */}
                    <ScriptHighlight
                      text={mistake.scriptFragment}
                      highlight={mistake.highlightText}
                    />

                    {/* What went wrong */}
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                        {t('what_went_wrong')}
                      </p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {mistake.whatWentWrong}
                      </p>
                    </div>

                    {/* How tops do it */}
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                        {t('how_tops_do_it')}
                      </p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {mistake.topPractice}
                      </p>
                    </div>

                    {/* World practice */}
                    <div className="bg-indigo-50 rounded-xl px-4 py-3">
                      <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1">
                        {t('world_practice')}
                      </p>
                      <p className="text-sm text-indigo-900 leading-relaxed">
                        {mistake.worldPractice}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
