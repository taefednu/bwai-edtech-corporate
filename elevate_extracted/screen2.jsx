/* global React, Icon, Avatar, PEOPLE, MoodMeter, ScoreChip */
const { useState: useState2, useRef: useRef2, useEffect: useEffect2 } = React;

function Screen2Practice({ onBack, onComplete }) {
  const [phase, setPhase] = useState2('chatting'); // chatting | resolved
  const [attempt, setAttempt] = useState2(2);
  const [input, setInput] = useState2('');
  const [recording, setRecording] = useState2(false);
  const [mood, setMood] = useState2(0.25); // 0..1
  const [score, setScore] = useState2(48); // running score
  const [chips, setChips] = useState2([]); // last technique tags
  const [msgs, setMsgs] = useState2([
    { who: 'client', text: 'Здравствуйте. Мне ничего не нужно, у меня уже есть Visa от другого банка.', t: '14:02' },
    { who: 'me', text: 'Добрый день! Расскажу про нашу карту Humo — она бесплатная.', t: '14:02', analysis: { score: -8, chips: [{ kind: 'bad', text: 'Продукт раньше потребности' }] } },
    { who: 'client', text: 'Спасибо, я в курсе. У меня всё устраивает.', t: '14:03' },
  ]);
  const endRef = useRef2(null);

  useEffect2(() => {
    endRef.current?.parentElement?.scrollTo({ top: 99999, behavior: 'smooth' });
  }, [msgs.length]);

  const clientReplies = [
    'Хм... я раньше об этом не думал. А что именно с комиссией?',
    'Интересно. А что если я попробую — есть какие-то скрытые платежи?',
    'Хорошо, можете рассказать подробнее. Я слушаю.',
  ];

  const analyzeInput = (text) => {
    const t = text.toLowerCase();
    const chips = [];
    let delta = 0;
    if (/\?/.test(text)) { chips.push({ kind: 'good', text: 'Открытый вопрос' }); delta += 12; }
    if (/подскажи|расскаж|для каких|чем пользу|какие операци/i.test(text)) { chips.push({ kind: 'good', text: 'Выявление потребности' }); delta += 10; }
    if (/поним|понятно|слыш|конечно/i.test(text)) { chips.push({ kind: 'good', text: 'Эмпатия' }); delta += 6; }
    if (/у нас|наш банк|наша карта|предлагаю|оформ/i.test(text) && !/\?/.test(text)) { chips.push({ kind: 'bad', text: 'Продукт раньше потребности' }); delta -= 8; }
    if (/бесплатно|выгодно|лучше/i.test(text) && !/\?/.test(text)) { chips.push({ kind: 'bad', text: 'Давление' }); delta -= 6; }
    if (chips.length === 0) chips.push({ kind: 'neutral', text: 'Нейтрально' });
    return { chips, score: delta };
  };

  const send = () => {
    if (!input.trim()) return;
    const analysis = analyzeInput(input);
    const myMsg = { who: 'me', text: input.trim(), t: now(), analysis };
    setMsgs(m => [...m, myMsg]);
    setInput('');

    // update running score and mood
    setScore(s => Math.max(0, Math.min(100, s + analysis.score)));
    setMood(mm => Math.max(0.05, Math.min(0.98, mm + analysis.score / 80)));
    setChips(analysis.chips);

    setTimeout(() => {
      setMsgs(m => [...m, { who: 'client', typing: true }]);
    }, 400);

    setTimeout(() => {
      const isGood = analysis.score > 0;
      setMsgs(m => {
        const out = m.filter(x => !x.typing);
        if (isGood) {
          return [...out, { who: 'client', text: clientReplies[Math.floor(Math.random()*clientReplies.length)], t: now() }];
        }
        return [...out, { who: 'client', text: 'У меня всё устраивает, спасибо.', t: now() }];
      });
      if (analysis.score > 10 && /\?/.test(input)) {
        setTimeout(() => setPhase('resolved'), 800);
      }
    }, 1800);
  };

  const hint = 'Попробуйте технику открытого вопроса — узнайте, чем клиент пользуется сейчас, а потом покажите ценность под его сценарий.';

  return (
    <div className="s2-wrap">
      <div className="s2-grid">
        <main className="s2-chat">
          <header className="s2-chathead">
            <div className="s2-clientavatar">
              <Avatar name="Клиент" hue={215} size={44} />
              <span className="status-pip"></span>
            </div>
            <div className="s2-chathead-text">
              <div className="s2-clientname">Алишер Норматов <span className="badge badge-yellow">Возражает</span></div>
              <div className="s2-clientmeta">AI-симуляция • 36 лет • уже клиент другого банка</div>
            </div>
            <div className="s2-chathead-actions">
              <button className={"iconbtn " + (recording ? 'on' : '')} onClick={() => {
                setRecording(r => !r);
                window.toast(recording ? 'Голосовой ввод выключен' : 'Говорите — я слушаю', 'info');
              }} title="Голосовой ввод"><Icon.Mic /></button>
              <button className="iconbtn" onClick={() => window.toast('Настройки симуляции', 'info')} title="Настройки"><Icon.Settings /></button>
            </div>
          </header>

          {/* Mood meter bar */}
          <div className="s2-mood-bar">
            <MoodMeter value={mood} />
          </div>

          <div className="s2-thread" ref={endRef}>
            <div className="s2-sysmsg">
              <div className="s2-sysmsg-line"></div>
              <span>Симуляция началась • 14:02</span>
              <div className="s2-sysmsg-line"></div>
            </div>

            {msgs.map((mm, i) => mm.typing ? (
              <div key={i} className="s2-row left">
                <Avatar name="Клиент" hue={215} size={32} />
                <div className="s2-bubble client">
                  <div className="thinking"><span></span><span></span><span></span></div>
                </div>
              </div>
            ) : (
              <React.Fragment key={i}>
                <div className={"s2-row " + (mm.who === 'me' ? 'right' : 'left')}>
                  {mm.who !== 'me' && <Avatar name="Клиент" hue={215} size={32} />}
                  <div className="s2-bubble-wrap">
                    <div className={"s2-bubble " + (mm.who === 'me' ? 'me' : 'client')}>{mm.text}</div>
                    <div className="s2-bubble-meta">{mm.t}{mm.who==='me' && <Icon.DoubleCheck style={{ color: 'var(--text-3)' }}/>}</div>
                  </div>
                  {mm.who === 'me' && <Avatar name={PEOPLE.dilnoza.name} hue={PEOPLE.dilnoza.hue} size={32} />}
                </div>
                {mm.analysis && (
                  <div className="s2-analysis-row fade-up">
                    <span className="s2-analysis-rail"></span>
                    <div className="s2-analysis-chips">
                      {mm.analysis.chips.map((c, j) => <ScoreChip key={j} kind={c.kind} text={c.text} />)}
                      <span className={"s2-analysis-score " + (mm.analysis.score > 0 ? 'up' : mm.analysis.score < 0 ? 'down' : 'flat')}>
                        {mm.analysis.score > 0 ? '+' : ''}{mm.analysis.score} баллов
                      </span>
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}

            {phase === 'resolved' && (
              <div className="s2-resolved fade-up">
                <div className="s2-resolved-icon"><Icon.Check /></div>
                <div className="s2-resolved-text">
                  <div className="s2-resolved-title">Возражение снято · {score} из 100</div>
                  <div className="s2-resolved-sub">Вы перевели клиента из позиции «нет» в активный диалог. Хороший открытый вопрос.</div>
                </div>
                <button className="btn btn-primary" onClick={onComplete}>
                  Завершить попытку <Icon.ArrowRight />
                </button>
              </div>
            )}
          </div>

          <footer className="s2-composer">
            <div className="s2-composer-wrap">
              <button className={"iconbtn " + (recording ? 'on' : '')} onClick={() => {
                setRecording(r => !r);
                window.toast(recording ? 'Голосовой ввод выключен' : 'Говорите — я слушаю', 'info');
              }} title="Голосовой ввод"><Icon.Mic /></button>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
                placeholder="Напишите ответ клиенту..."
              />
              <button className="composer-send" onClick={send}><Icon.Send /></button>
            </div>
            <div className="s2-composer-hint">Enter — отправить · попробуйте задать открытый вопрос</div>
          </footer>
        </main>

        <aside className="s2-context">
          {/* Client profile card */}
          <div className="s2-client-card">
            <div className="s2-client-head">
              <Avatar name="Алишер Норматов" hue={215} size={52} />
              <div>
                <div className="s2-client-name">Алишер Норматов</div>
                <div className="s2-client-role">36 лет · IT-специалист</div>
              </div>
            </div>
            <dl className="s2-client-facts">
              <div><dt>Сейчас пользуется</dt><dd>Visa Classic, другой банк</dd></div>
              <div><dt>Доход</dt><dd>средний +</dd></div>
              <div><dt>Что важно</dt><dd>скорость, цифровой сервис</dd></div>
              <div><dt>Что раздражает</dt><dd>комиссии, очереди</dd></div>
            </dl>
          </div>

          <div className="s2-score-card">
            <div className="s2-score-row">
              <div>
                <div className="s2-ctx-label">Текущий счёт</div>
                <div className="s2-score-val">{score}<span> из 100</span></div>
              </div>
              <div className="s2-score-ring">
                <ScoreRing value={score}/>
              </div>
            </div>
            {chips.length > 0 && (
              <div className="s2-last-chips">
                <span className="s2-ctx-label" style={{ marginBottom: 6 }}>Последний ход</span>
                <div className="s2-last-chips-row">
                  {chips.map((c, i) => <ScoreChip key={i} kind={c.kind} text={c.text}/>)}
                </div>
              </div>
            )}
          </div>

          <div className="s2-hintcard">
            <div className="s2-hint-head">
              <span className="s2-hint-icon"><Icon.Lightbulb /></span>
              <span>Подсказка от тренера</span>
            </div>
            <div className="s2-hint-body">{hint}</div>
            <div className="s2-hint-foot">
              <span className="s2-keyword">Открытый вопрос</span>
              <span className="s2-keyword">Потребность</span>
              <span className="s2-keyword">Ценность</span>
            </div>
          </div>

          <div className="s2-progress">
            <div className="s2-prog-head">
              <span>Попытка {attempt} из 3</span>
              <span className="s2-prog-time"><Icon.Clock style={{ color: 'var(--text-3)' }} /> 02:18</span>
            </div>
            <div className="s2-prog-dots">
              {[1,2,3].map(i => (
                <span key={i} className={"s2-prog-dot " + (i < attempt ? 'done' : i === attempt ? 'active' : '')}/>
              ))}
            </div>
            <div className="s2-prog-list">
              <div className="s2-prog-item done">
                <Icon.Check style={{ color: 'var(--success)' }} />
                <div>
                  <div className="s2-prog-item-t">Попытка 1 · 32 балла</div>
                  <div className="s2-prog-item-s">Закрыл слишком рано — клиент ушёл</div>
                </div>
              </div>
              <div className="s2-prog-item active">
                <span className="s2-prog-item-dot"></span>
                <div>
                  <div className="s2-prog-item-t">Попытка 2 · {score} баллов</div>
                  <div className="s2-prog-item-s">Сейчас</div>
                </div>
              </div>
              <div className="s2-prog-item">
                <span className="s2-prog-item-dot ghost"></span>
                <div>
                  <div className="s2-prog-item-t" style={{ color: 'var(--text-3)' }}>Попытка 3</div>
                </div>
              </div>
            </div>
          </div>

          <div className="s2-cheats">
            <div className="s2-ctx-label">Если застрял</div>
            <button className="s2-cheatbtn" onClick={() => {
              setInput('Понимаю. Подскажите, а для каких операций вы чаще всего используете свою карту?');
              window.toast('Пример подставлен в поле ввода', 'info');
            }}>
              <span>Показать пример ответа</span>
              <Icon.ChevronRight />
            </button>
            <button className="s2-cheatbtn" onClick={() => {
              setInput('Подскажите, ');
              window.toast('Начните с «Подскажите...» — это открытый вопрос', 'info');
            }}>
              <span>Подсказать первое слово</span>
              <Icon.ChevronRight />
            </button>
          </div>
        </aside>
      </div>

      <div className="actions">
        <button className="btn btn-ghost" onClick={onBack}>
          <Icon.ArrowLeft /> Вернуться к разбору
        </button>
        <div></div>
        <button className="btn btn-secondary" onClick={onComplete}>
          Закончить тренировку <Icon.ArrowRight />
        </button>
      </div>
    </div>
  );
}

function ScoreRing({ value }) {
  const r = 22;
  const c = 2 * Math.PI * r;
  const off = c - (value / 100) * c;
  const color = value >= 70 ? 'var(--success)' : value >= 40 ? 'var(--warning)' : 'var(--error)';
  return (
    <svg viewBox="0 0 56 56" width="56" height="56">
      <circle cx="28" cy="28" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="5"/>
      <circle cx="28" cy="28" r={r} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={off}
        transform="rotate(-90 28 28)"
        style={{ transition: 'stroke-dashoffset 0.6s var(--ease), stroke 0.3s var(--ease)' }}
      />
    </svg>
  );
}

function now() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
}

window.Screen2Practice = Screen2Practice;
