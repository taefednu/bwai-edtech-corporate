'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Icon, PEOPLE, Avatar } from '@/lib/icons'

interface Moment {
  time: string; sev: string; sevColor: string; title: string
  sub: string; whatHappened: string; whatToDo: string; probability: number
}

interface Annotation {
  moment: number; kind: 'critical' | 'missed'
  title: string; note: string; probability?: number
}

interface ChatMsg { role: 'user' | 'ai'; text?: string; time?: string; kind?: 'reply' | 'thinking' }

const moments: Moment[] = [
  { time: '09:12', sev: 'Критичный', sevColor: 'red', title: 'Возражение по карте Humo', sub: 'Клиент дал понять, что карта ему не нужна, а вы не смогли это изменить.', whatHappened: 'Клиент не увидел ценности карты для себя и решил, что она ему не нужна.', whatToDo: 'Выяснить потребность клиента и показать ценность карты под неё.', probability: -47 },
  { time: '10:03', sev: 'Средний', sevColor: 'yellow', title: 'Пропущенный сигнал интереса', sub: 'Клиент спросил про карту, но вы не развили тему и вернулись к своему вопросу.', whatHappened: 'Вы услышали вопрос клиента, но ответили формально, не превратив его в диалог.', whatToDo: 'Подхватить вопрос клиента и уточнить, почему это важно для него.', probability: -18 },
  { time: '11:18', sev: 'Средний', sevColor: 'yellow', title: 'Слабое закрытие диалога', sub: 'Разговор закончился без чёткого следующего шага — клиент не получил причины вернуться.', whatHappened: 'Вы закрыли диалог фразой «хорошо, спасибо», не договорившись о следующем контакте.', whatToDo: 'Договориться о конкретном следующем шаге — звонок, встреча, отправление предложения.', probability: -24 },
]

const markers = [
  { pos: 0.18, sev: 'red', label: 'Возражение' },
  { pos: 0.46, sev: 'yellow', label: 'Сигнал интереса' },
  { pos: 0.83, sev: 'yellow', label: 'Закрытие' },
]

const popularQuestions = ['Что надо было сказать?', 'Как отвечают топ-продавцы?', 'Покажи пример диалога', 'Давай короткую версию']

const lineAnnotations: Record<number, Annotation> = {
  0: { moment: 0, kind: 'missed', title: 'Слабая подача', note: 'Предложили продукт сразу, без выяснения потребности.' },
  1: { moment: 0, kind: 'critical', title: 'Здесь сделка ушла', note: 'Клиент закрылся, потому что не увидел ценности.', probability: -47 },
  2: { moment: 0, kind: 'critical', title: 'Согласие на отказ', note: 'Согласились с отказом и не вернули диалог.' },
  3: { moment: 2, kind: 'missed', title: 'Нет следующего шага', note: 'Не договорились ни о звонке, ни о встрече.' },
}

function fmt(sec: number) {
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function DialogueMsg({ idx, hovered, setHovered, person, time, mine = false, children, showAnalysis = false }: {
  idx: number; hovered: number | null; setHovered: (n: number | null) => void
  person: { name: string; short?: string; hue: number }; time: string
  mine?: boolean; children: React.ReactNode; showAnalysis?: boolean
}) {
  const ann = lineAnnotations[idx]
  const isHovered = hovered === idx
  const hasAnn = !!ann
  return (
    <div
      className={`msg-row${hasAnn ? ` annotated ${ann.kind}` : ''}${isHovered ? ' hovered' : ''}`}
      onMouseEnter={() => setHovered(idx)}
      onMouseLeave={() => setHovered(null)}
    >
      {hasAnn && (
        <div className={`line-indicator ${ann.kind}`}>
          {ann.kind === 'critical' ? <Icon.AlertCircle /> : <Icon.Lightbulb />}
        </div>
      )}
      <Avatar name={person.name} hue={person.hue} />
      <div className="msg-body">
        <div className="msg-head">
          <span className="msg-name">{person.short || person.name}</span>
          <span className="msg-time">{time}</span>
          {hasAnn && <span className={`line-pill ${ann.kind}`}>{ann.title}</span>}
        </div>
        <div className={`msg-bubble${mine ? ' msg-mine' : ''}${hasAnn ? ` bubble-${ann.kind}` : ''}`}>{children}</div>
        {hasAnn && (
          <div className="line-ann">
            <span>{ann.note}</span>
            {ann.probability && <span className="line-ann-prob">{ann.probability}%</span>}
          </div>
        )}
      </div>
      {showAnalysis && (
        <div className="ai-analysis">
          <div className="ai-analysis-head">
            <span className="ai-analysis-icon"><Icon.Brain style={{ color: '#EF4444' }} /></span>
            <span className="ai-analysis-title">AI-анализ</span>
          </div>
          <div className="ai-analysis-body">
            <p>Здесь клиент дал сигнал потери интереса. Вы начали с предложения продукта, а не с понимания его потребности.</p>
            <p>Вероятность сделки снизилась на <span className="red-strong">47%</span>.</p>
          </div>
        </div>
      )}
    </div>
  )
}

function LessonItem({ title, kicker, children, defaultOpen = false, icon }: {
  title: string; kicker: string; children?: React.ReactNode; defaultOpen?: boolean; icon: React.ReactNode
}) {
  const [open, setOpen] = useState(!!defaultOpen)
  return (
    <div className={`lesson${open ? ' open' : ''}`}>
      <button className="lesson-head" onClick={() => setOpen((o) => !o)}>
        <span className="lesson-icon">{icon}</span>
        <span className="lesson-text">
          <span className="lesson-title">{title}</span>
          <span className="lesson-kicker">{kicker}</span>
        </span>
        <span className="lesson-chev">{open ? <Icon.ChevronUp /> : <Icon.ChevronDown />}</span>
      </button>
      {open && <div className="lesson-body fade-up">{children}</div>}
    </div>
  )
}

function Segmented({ value, onChange, options }: {
  value: string; onChange: (v: string) => void
  options: { value: string; label: string; icon?: React.ReactNode }[]
}) {
  return (
    <div className="segmented">
      {options.map((opt) => (
        <button key={opt.value} className={value === opt.value ? 'on' : ''} onClick={() => onChange(opt.value)}>
          {opt.icon}{opt.label}
        </button>
      ))}
    </div>
  )
}

export default function ReviewPage() {
  const router = useRouter()
  const params = useParams()
  const locale = params.locale as string

  const [activeMoment, setActiveMoment] = useState(0)
  const [aiPanelOpen, setAiPanelOpen] = useState(true)
  const [qInput, setQInput] = useState('')
  const [reaction, setReaction] = useState<'up' | 'down' | null>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0.62)
  const [speed, setSpeed] = useState(1)
  const [showAlt, setShowAlt] = useState(false)
  const [hoveredMsg, setHoveredMsg] = useState<number | null>(null)
  const [chatHistory, setChatHistory] = useState<ChatMsg[]>([
    { role: 'user', text: 'А если клиент реально не хочет вторую карту?', time: '09:17' },
    { role: 'ai', kind: 'reply' },
  ])

  const m = moments[activeMoment]
  const isLast = activeMoment === moments.length - 1

  const goNext = useCallback(() => {
    if (isLast) { router.push(`/${locale}/employee/practice`) }
    else { setActiveMoment((i) => i + 1); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  }, [isLast, locale, router])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'TEXTAREA') return
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft' && activeMoment > 0) setActiveMoment((i) => i - 1)
      if (e.key === 'Escape' && aiPanelOpen) setAiPanelOpen(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [activeMoment, aiPanelOpen, goNext])

  const sendQuestion = (q: string) => {
    if (!q.trim()) return
    setChatHistory((prev) => [...prev, { role: 'user', text: q, time: '09:18' }, { role: 'ai', kind: 'thinking' }])
    setQInput('')
  }

  return (
    <div className="s1-wrap" key={activeMoment}>
      <div className="s1-progress-strip">
        <div className="s1-prog-inner">
          <span className="s1-prog-eyebrow">Разбор вчерашнего дня</span>
          <div className="s1-prog-segs">
            {moments.map((mm, i) => (
              <button
                key={i}
                className={`s1-prog-seg${i === activeMoment ? ' on' : i < activeMoment ? ' done' : ''}`}
                onClick={() => setActiveMoment(i)}
              >
                <span className={`s1-prog-seg-dot ${mm.sevColor}`}/>
                <span className="s1-prog-seg-text">
                  <span className="s1-prog-seg-time">{mm.time}</span>
                  <span className="s1-prog-seg-title">{mm.title}</span>
                </span>
                {i < activeMoment && <Icon.Check style={{ color: 'var(--success)' }}/>}
              </button>
            ))}
          </div>
          <span className="s1-prog-counter">{activeMoment + 1} / {moments.length}</span>
        </div>
      </div>

      <div className="s1-grid" data-ai-open={aiPanelOpen ? 'true' : 'false'}>
        <main className="s1-main">
          <header className="s1-mainhead fade-up">
            <div className="s1-mainhead-top">
              <div className={`badge badge-${m.sevColor}`}>
                <Icon.Heart /> {m.sev === 'Критичный' ? 'Критичный момент' : m.sev + ' момент'}
              </div>
              <div className="s1-mainhead-right">
                {!aiPanelOpen && (
                  <button className="ai-reopen-inline" onClick={() => setAiPanelOpen(true)}>
                    <span className="ai-reopen-dot"><Icon.Brain style={{ color: '#4F46E5' }} /></span>
                    Открыть AI-тренера
                  </button>
                )}
              </div>
            </div>
            <h1 className="s1-title">{m.title}<span className="s1-time">{m.time}</span></h1>
            <p className="s1-sub">{m.sub}</p>
            <div className="s1-meta-row">
              <span className="s1-meta-item"><Icon.Target style={{ color: 'var(--error)' }}/> Вероятность сделки: <b className="s1-prob">{m.probability}%</b></span>
              <span className="s1-meta-item"><Icon.Clock style={{ color: 'var(--text-3)' }}/> Длительность 1:24</span>
              <span className="s1-meta-item"><Icon.Users style={{ color: 'var(--text-3)' }}/> Отделение №14</span>
            </div>
          </header>

          <section className="dialogue card fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="dialogue-head">
              <div className="dialogue-meta">
                <span>Отделение №14, ул. Амира Темура</span>
                <span className="dot-sep">•</span><span>Очный разговор</span>
                <span className="dot-sep">•</span><span>Запись 01:24</span>
              </div>
              <span className="dialogue-hint">Наведите на реплики, чтобы увидеть разбор</span>
            </div>
            <div className="msgs">
              <DialogueMsg idx={0} hovered={hoveredMsg} setHovered={setHoveredMsg} person={PEOPLE.dilnoza} time="09:11" mine>
                Могу предложить вам нашу карту Humo — она бесплатная и подходит для всех основных операций.
              </DialogueMsg>
              <DialogueMsg idx={1} hovered={hoveredMsg} setHovered={setHoveredMsg} person={PEOPLE.client} time="09:12" showAnalysis>
                Ну тогда ладно, понятно...
              </DialogueMsg>
              <DialogueMsg idx={2} hovered={hoveredMsg} setHovered={setHoveredMsg} person={PEOPLE.dilnoza} time="09:13" mine>
                Хорошо, как будете готовы — обращайтесь.
              </DialogueMsg>
              <DialogueMsg idx={3} hovered={hoveredMsg} setHovered={setHoveredMsg} person={PEOPLE.client} time="09:13">
                Хорошо, спасибо.
              </DialogueMsg>
              <div className="convo-end"><span className="convo-end-dot"/>&nbsp;Разговор завершён</div>
            </div>
            <div className="player">
              <button className="player-btn" onClick={() => setPlaying((p) => !p)}>
                {playing ? <Icon.Pause /> : <Icon.Play />}
              </button>
              <div className="player-track" onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                setProgress(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)))
              }}>
                <div className="player-fill" style={{ width: (progress * 100) + '%' }}>
                  <span className="player-thumb"/>
                </div>
                {markers.map((mk, i) => (
                  <button
                    key={i}
                    className={`player-marker ${mk.sev}${activeMoment === i ? ' active' : ''}`}
                    style={{ left: mk.pos * 100 + '%' }}
                    onClick={(e) => { e.stopPropagation(); setProgress(mk.pos); setActiveMoment(i) }}
                    title={mk.label}
                  >
                    <span className="player-marker-bubble">{mk.label}</span>
                  </button>
                ))}
              </div>
              <div className="player-time">{fmt(progress * 84)} <span>/ 01:24</span></div>
              <button className="speed" onClick={() => {
                const speeds = [1, 1.25, 1.5, 2, 0.75]
                setSpeed((s) => speeds[(speeds.indexOf(s) + 1) % speeds.length])
              }}>{speed}x <Icon.ChevronDown /></button>
            </div>
          </section>

          <section className="alt-section fade-up" style={{ animationDelay: '0.15s' }}>
            <header className="alt-head">
              <div>
                <div className="alt-eyebrow">Как мог бы развиваться диалог</div>
                <h3 className="alt-title">Сравните два сценария</h3>
              </div>
              <Segmented
                value={showAlt ? 'alt' : 'real'}
                onChange={(v) => setShowAlt(v === 'alt')}
                options={[
                  { value: 'real', label: 'Как было', icon: <Icon.X /> },
                  { value: 'alt', label: 'Как могло', icon: <Icon.Sparkle /> },
                ]}
              />
            </header>
            <div className="alt-card-row">
              <div className={`alt-card${!showAlt ? ' fade-in-active' : ''}`}>
                {!showAlt ? (
                  <>
                    <div className="alt-card-head bad"><span className="alt-pill bad">Реальный сценарий</span><span className="alt-result">−47% к сделке</span></div>
                    <div className="alt-bubble bad">«Хорошо, как будете готовы — обращайтесь.»</div>
                    <div className="alt-explain">Согласились с отказом без попытки понять причину. Клиент ушёл, не получив ценности.</div>
                  </>
                ) : (
                  <>
                    <div className="alt-card-head good"><span className="alt-pill good">Альтернативный сценарий</span><span className="alt-result">+34% к сделке</span></div>
                    <div className="alt-bubble good">«Понимаю. Подскажите, а для каких операций вы чаще всего используете свою карту? Возможно, наша поможет вам сэкономить.»</div>
                    <div className="alt-explain">Открытый вопрос про текущую ситуацию клиента. По данным команды это поднимает конверсию на треть.</div>
                  </>
                )}
                <div className="alt-techniques">
                  <span className="alt-tech-eyebrow">Используется техника</span>
                  <div className="alt-tech-chips">
                    {(showAlt ? ['Открытый вопрос', 'Потребность', 'Ценность'] : ['Прощальная фраза', 'Согласие с отказом']).map((t) => (
                      <span key={t} className={`chip ${showAlt ? 'chip-good' : 'chip-bad'}`}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="info-row fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="info-card">
              <div className="info-icon"><Icon.Lightbulb /></div>
              <div><div className="info-title">Что произошло</div><div className="info-body">{m.whatHappened}</div></div>
            </div>
            <div className="info-card">
              <div className="info-icon" style={{ color: '#10B981', background: 'var(--success-soft)' }}><Icon.Target /></div>
              <div><div className="info-title" style={{ color: 'var(--success-strong)' }}>Что нужно было сделать</div><div className="info-body">{m.whatToDo}</div></div>
            </div>
          </section>

          <section className="lesson-list fade-up" style={{ animationDelay: '0.25s' }}>
            <LessonItem title="Почему это стоило сделки" kicker="Анализ потерянной возможности" defaultOpen icon={<Icon.Flag />}>
              <p>В этой точке у клиента ещё был интерес. Но фраза «Ну тогда ладно» — это не отказ, а <b>сигнал, что он не понял, зачем ему это</b>.</p>
              <ul>
                <li>Вы потеряли возможность задать уточняющий вопрос.</li>
                <li>Закрыли разговор согласием — клиент не получил причины вернуться.</li>
                <li>По нашей статистике из 100 таких диалогов 73 заканчиваются продажей, если задать ещё <b>один</b> вопрос.</li>
              </ul>
            </LessonItem>
            <LessonItem title="Как делают лучшие продавцы" kicker="3 техники из практики команды" icon={<Icon.Trophy />}>
              <p>Топ-3 сотрудника отделения чаще всего используют:</p>
              <ul>
                <li><b>SPIN-вопросы</b> — «Подскажите, как вы сейчас расплачиваетесь за коммунальные?»</li>
                <li><b>Метод противопоставления</b> — «У нас есть клиенты с таким же сценарием, и они говорят...»</li>
                <li><b>Закрытие через выбор</b> — «Удобнее оформить сегодня или в следующий визит?»</li>
              </ul>
            </LessonItem>
            <LessonItem title="Мировая практика" kicker="Подход SPIN и его применение в банках" icon={<Icon.Globe />}>
              <p>Метод SPIN — стандарт корпоративных продаж. В банковских розничных продажах сокращённая версия из 2 вопросов даёт +28% конверсии (исследование Райффайзенбанка, 2024).</p>
            </LessonItem>
          </section>
        </main>

        {aiPanelOpen && (
          <aside className="s1-aside fade-in">
            <header className="aside-head">
              <div className="aside-title">
                <span className="ai-bubble"><Icon.Brain style={{ color: '#4F46E5' }}/></span>
                <span>AI-тренер</span>
                <span className="badge badge-indigo">Момент {activeMoment + 1}</span>
              </div>
              <button className="iconbtn" onClick={() => setAiPanelOpen(false)}><Icon.X /></button>
            </header>
            <div className="aside-body">
              <p className="aside-intro">Задавайте вопросы по этому моменту.<br/>Я помогу понять ошибку и подскажу, как было бы лучше.</p>
              <div className="aichat">
                {chatHistory.map((msg, i) =>
                  msg.role === 'user' ? (
                    <div key={i} className="ai-msg-user">
                      <div className="ai-bubble-user">{msg.text}</div>
                      <div className="ai-msg-meta">{msg.time} <Icon.DoubleCheck style={{ color: '#4F46E5' }} /></div>
                    </div>
                  ) : msg.kind === 'thinking' ? (
                    <div key={i} className="ai-msg-ai">
                      <div className="thinking"><span/><span/><span/></div>
                    </div>
                  ) : (
                    <div key={i} className="ai-msg-ai">
                      <p>Такое бывает. Важно не убеждать любой ценой, а понять причину и показать ценность именно для него.</p>
                      <p className="strong">Вот что можно было сказать:</p>
                      <blockquote className="ai-quote">
                        <Icon.Quote style={{ color: '#94A3B8', flexShrink: 0, marginTop: 3 }} />
                        <span>Понимаю, у вас уже есть карта. Подскажите, пожалуйста, а для каких операций вы её чаще всего используете? Возможно, наша карта поможет вам сэкономить время или комиссию.</span>
                      </blockquote>
                      <p>Вы переходите от продукта к потребности.</p>
                      <div className="reactions">
                        <button className={`react${reaction === 'up' ? ' on up' : ''}`} onClick={() => setReaction('up')}><Icon.ThumbsUp /></button>
                        <button className={`react${reaction === 'down' ? ' on down' : ''}`} onClick={() => setReaction('down')}><Icon.ThumbsDown /></button>
                      </div>
                    </div>
                  )
                )}
              </div>
              <div className="popular">
                <div className="popular-label">Популярные вопросы</div>
                <div className="popular-chips">
                  {popularQuestions.map((q) => (
                    <button key={q} className="chip" onClick={() => sendQuestion(q)}>{q}</button>
                  ))}
                </div>
              </div>
            </div>
            <footer className="aside-foot">
              <div className="input-wrap">
                <input value={qInput} onChange={(e) => setQInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendQuestion(qInput)} placeholder="Задайте вопрос..."/>
                <button className="send" onClick={() => sendQuestion(qInput)}><Icon.Send /></button>
              </div>
            </footer>
          </aside>
        )}
      </div>

      {!aiPanelOpen && (
        <button className="ai-reopen" onClick={() => setAiPanelOpen(true)}>
          <Icon.Brain style={{ color: '#fff', width: 20, height: 20 }} />
          <span>AI-тренер</span>
        </button>
      )}

      <div className="actions">
        <button className="btn btn-ghost" onClick={() => activeMoment > 0 && setActiveMoment((i) => i - 1)} disabled={activeMoment === 0}>
          <Icon.ArrowLeft /> Предыдущий
        </button>
        <button className="btn btn-secondary" onClick={() => router.push(`/${locale}/employee/practice`)}>
          <Icon.Brain style={{ color: '#4F46E5' }} /> Потренироваться с AI-клиентом
        </button>
        <button className="btn btn-primary" onClick={goNext}>
          {isLast ? 'Перейти к практике' : 'Понял, следующий момент'} <Icon.ArrowRight />
        </button>
      </div>
    </div>
  )
}
