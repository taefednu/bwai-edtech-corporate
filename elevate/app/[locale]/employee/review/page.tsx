'use client'

import { useState, useRef, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUp, Sparkles } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import ChatBubble from '@/components/ui/ChatBubble'
import { GlowCard } from '@/components/ui/spotlight-card'
import { DynamicIslandTOC } from '@/components/ui/dynamic-island-toc'
import { mockEmployee, mockMistakes, mockAiReviewChat } from '@/lib/mock-data'
import type { MockChatMessage, MockMistake } from '@/lib/mock-data'

type Step = 'cards' | 'theory'

const glowByColor: Record<string, 'red' | 'orange' | 'blue'> = {
  high: 'red',
  medium: 'orange',
  low: 'blue',
}

const severityBadge: Record<string, 'error' | 'warning' | 'default'> = {
  high: 'error',
  medium: 'warning',
  low: 'default',
}

const accentColor: Record<string, string> = {
  high: '#EF4444',
  medium: '#F59E0B',
  low: '#4F46E5',
}

const ease = [0.4, 0, 0.2, 1] as const

function ScriptWithTooltip({ mistake }: { mistake: MockMistake }) {
  const [isHovered, setIsHovered] = useState(false)
  const { scriptFragment, highlightText, description } = mistake
  const idx = scriptFragment.indexOf(highlightText)
  const before = idx >= 0 ? scriptFragment.slice(0, idx) : scriptFragment
  const after = idx >= 0 ? scriptFragment.slice(idx + highlightText.length) : ''
  const hasHighlight = idx >= 0

  return (
    <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
      {before}
      {hasHighlight && (
        <span className="relative inline">
          <span
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="px-1 rounded cursor-default transition-colors duration-150"
            style={{ color: '#EF4444', background: '#FEF2F2' }}
          >
            {highlightText}
          </span>
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 4, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.97 }}
                transition={{ duration: 0.15, ease }}
                className="absolute left-0 top-full mt-2 z-50 bg-white px-4 py-3 text-sm text-slate-700 leading-relaxed pointer-events-none"
                style={{
                  width: '280px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.14)',
                  border: '1px solid #E2E8F0',
                  borderRadius: '16px',
                }}
              >
                {description}
              </motion.div>
            )}
          </AnimatePresence>
        </span>
      )}
      {after}
    </p>
  )
}

function MistakeCard({ mistake, index }: { mistake: MockMistake; index: number }) {
  const t = useTranslations('review')
  const typeKey = `types.${mistake.type}` as
    | 'types.objection_handling'
    | 'types.closing'
    | 'types.rapport'
    | 'types.product_knowledge'
  const severityKey = `severity.${mistake.severity}` as
    | 'severity.high'
    | 'severity.medium'
    | 'severity.low'

  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.1, ease }}
    >
      <GlowCard glowColor={glowByColor[mistake.severity]} customSize className="flex flex-col">
        <div className="flex flex-col relative z-10">
          {/* Severity accent + card number */}
          <div className="flex items-center justify-between mb-4">
            <div
              className="h-[3px] rounded-full"
              style={{ width: '32px', background: accentColor[mistake.severity] }}
            />
            <span
              className="text-xs font-mono font-semibold tabular-nums"
              style={{ color: '#CBD5E1' }}
            >
              {num}/{mockMistakes.length}
            </span>
          </div>

          {/* Badges */}
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="info">{t(typeKey)}</Badge>
            <Badge variant={severityBadge[mistake.severity]}>{t(severityKey)}</Badge>
          </div>

          {/* Script fragment */}
          <p
            className="text-[10px] font-semibold uppercase tracking-wider mb-2"
            style={{ color: '#94A3B8' }}
          >
            {t('mistake')}
          </p>
          <ScriptWithTooltip mistake={mistake} />
        </div>
      </GlowCard>
    </motion.div>
  )
}

export default function ReviewPage() {
  const params = useParams()
  const router = useRouter()
  const locale = params.locale as string
  const t = useTranslations('review')

  const [step, setStep] = useState<Step>('cards')
  const [showChat, setShowChat] = useState(false)
  const [chatMessages, setChatMessages] = useState<MockChatMessage[]>(mockAiReviewChat)
  const [inputValue, setInputValue] = useState('')
  const chatEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages])

  const handleSend = () => {
    const content = inputValue.trim()
    if (!content) return
    setChatMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', content }])
    setInputValue('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value)
    const ta = e.target
    ta.style.height = 'auto'
    ta.style.height = `${Math.min(ta.scrollHeight, 120)}px`
  }

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#FAFAFA' }}>
      <div className="flex-1 flex flex-col min-h-0">
        <AnimatePresence mode="wait">
          {step === 'cards' ? (
            <motion.div
              key="cards"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.3, ease } }}
              exit={{ opacity: 0, x: -20, transition: { duration: 0.2, ease } }}
              className="flex-1 flex flex-col min-h-0"
            >
              <header className="px-8 pt-10 pb-6 flex-shrink-0 text-center">
                <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#94A3B8' }}>
                  {mockEmployee.name}
                </p>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-3">
                  {t('title')}
                </h1>
                <div className="flex items-center justify-center gap-2">
                  {mockMistakes.map((m) => (
                    <div
                      key={m.id}
                      className="h-1.5 rounded-full"
                      style={{
                        width: '20px',
                        background: accentColor[m.severity],
                        opacity: 0.7,
                      }}
                    />
                  ))}
                </div>
              </header>

              <div className="flex-1 overflow-y-auto">
                <div className="min-h-full flex flex-col items-center justify-center px-8 py-6 gap-6">
                  <div className="grid grid-cols-3 gap-5 w-full items-start">
                    {mockMistakes.map((mistake, i) => (
                      <MistakeCard key={mistake.id} mistake={mistake} index={i} />
                    ))}
                  </div>
                  <p className="text-xs text-slate-400 text-center">
                    {t('hover_hint')}
                  </p>
                </div>
              </div>

              <footer
                className="flex-shrink-0 px-6 py-4 flex items-center justify-between"
                style={{ borderTop: '1px solid #E2E8F0', background: '#FAFAFA' }}
              >
                <button
                  onClick={() => setShowChat(true)}
                  className="text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors duration-150 cursor-pointer"
                >
                  {t('has_questions')}
                </button>
                <button
                  onClick={() => setStep('theory')}
                  className="px-6 py-2.5 text-sm font-semibold rounded-xl cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white transition-colors duration-200"
                >
                  {t('next')} →
                </button>
              </footer>
            </motion.div>
          ) : (
            <motion.div
              key="theory"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.3, ease } }}
              exit={{ opacity: 0, x: -20, transition: { duration: 0.2, ease } }}
              className="flex-1 flex flex-col min-h-0"
            >
              <div className="flex-1 overflow-y-auto">
                <DynamicIslandTOC selector="[data-toc]">
                  <div className="px-8 py-12 pb-32">
                    <div className="max-w-2xl mx-auto space-y-10">
                      <motion.section
                        data-toc
                        data-toc-title={t('what_went_wrong')}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0, ease }}
                        className="pb-8"
                        style={{ borderBottom: '1px solid #E2E8F0' }}
                      >
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                          {t('what_went_wrong')}
                        </p>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {mockMistakes[0].whatWentWrong}
                        </p>
                      </motion.section>

                      <motion.section
                        data-toc
                        data-toc-title={t('how_tops_do_it')}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.08, ease }}
                        className="pb-8"
                        style={{ borderBottom: '1px solid #E2E8F0' }}
                      >
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                          {t('how_tops_do_it')}
                        </p>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {mockMistakes[0].topPractice}
                        </p>
                      </motion.section>

                      <motion.section
                        data-toc
                        data-toc-title={t('world_practice')}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.16, ease }}
                      >
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                          {t('world_practice')}
                        </p>
                        <blockquote
                          className="pl-5 py-1"
                          style={{ borderLeft: '3px solid #4F46E5' }}
                        >
                          <p className="text-sm leading-relaxed font-medium" style={{ color: '#1e1b4b' }}>
                            {mockMistakes[0].worldPractice}
                          </p>
                        </blockquote>
                      </motion.section>
                    </div>
                  </div>
                </DynamicIslandTOC>
              </div>

              <footer
                className="flex-shrink-0 px-6 py-4 flex items-center justify-between bg-white"
                style={{ borderTop: '1px solid #E2E8F0' }}
              >
                <button
                  onClick={() => setShowChat(true)}
                  className="text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors duration-150 cursor-pointer"
                >
                  {t('has_questions')}
                </button>
                <button
                  onClick={() => router.push(`/${locale}/employee/practice`)}
                  className="px-6 py-2.5 text-sm font-semibold rounded-xl cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white transition-colors duration-200"
                >
                  {t('start_practice')} →
                </button>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Chat sidebar */}
      <AnimatePresence>
        {showChat && (
          <motion.aside
            initial={{ x: 340, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 340, opacity: 0 }}
            transition={{ duration: 0.28, ease }}
            className="w-80 h-screen flex flex-col flex-shrink-0 sticky top-0 bg-white"
            style={{ borderLeft: '1px solid #E2E8F0' }}
          >
            <div
              className="px-4 py-3 flex items-center gap-3 flex-shrink-0"
              style={{ borderBottom: '1px solid #E2E8F0' }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: '#EEF2FF' }}
              >
                <Sparkles size={14} style={{ color: '#4F46E5' }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-900">{t('ask_ai')}</p>
                <p className="text-xs font-medium" style={{ color: '#10B981' }}>● Онлайн</p>
              </div>
              <button
                onClick={() => setShowChat(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors duration-150 cursor-pointer flex-shrink-0"
                aria-label="Закрыть"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ background: '#F8FAFC' }}>
              {chatMessages.map((msg) => (
                <ChatBubble key={msg.id} role={msg.role} content={msg.content} />
              ))}
              <div ref={chatEndRef} />
            </div>

            <div className="px-3 py-3 flex-shrink-0 bg-white" style={{ borderTop: '1px solid #E2E8F0' }}>
              <div
                className="flex items-end gap-2 px-3 py-2.5"
                style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '14px' }}
              >
                <textarea
                  ref={textareaRef}
                  value={inputValue}
                  onChange={handleInput}
                  onKeyDown={handleKeyDown}
                  placeholder={t('ask_ai_placeholder')}
                  rows={1}
                  className="flex-1 text-sm bg-transparent text-slate-800 placeholder:text-slate-400 outline-none resize-none min-w-0 leading-relaxed py-0.5"
                  style={{ maxHeight: '120px' }}
                />
                <motion.button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  whileTap={inputValue.trim() ? { scale: 0.88 } : {}}
                  className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer disabled:cursor-default"
                  style={{
                    background: inputValue.trim() ? '#4F46E5' : '#E2E8F0',
                    transition: 'background 0.15s ease',
                  }}
                  aria-label="Отправить"
                >
                  <ArrowUp size={14} style={{ color: inputValue.trim() ? '#ffffff' : '#94A3B8' }} />
                </motion.button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  )
}
