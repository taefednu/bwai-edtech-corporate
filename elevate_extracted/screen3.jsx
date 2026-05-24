/* global React, Icon, Avatar, PEOPLE */
const { useState: useState3, useEffect: useEffect3 } = React;

function Screen3Summary({ onFinish }) {
  const [animate, setAnimate] = useState3(false);
  useEffect3(() => {
    const t = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(t);
  }, []);

  const skills = [
    { label: 'Работа с возражениями', value: 78, delta: '+12', from: 66, hue: 'indigo' },
    { label: 'Установление контакта', value: 65, delta: '+3', from: 62, hue: 'amber' },
    { label: 'Закрытие сделки', value: 81, delta: '+8', from: 73, hue: 'green' },
  ];

  // 4-week trend data per skill
  const weekly = [
    { label: 'Возражения', current: [66, 70, 72, 78], avg: [58, 60, 61, 62] },
    { label: 'Контакт', current: [62, 63, 64, 65], avg: [64, 64, 65, 65] },
    { label: 'Закрытие', current: [73, 75, 78, 81], avg: [62, 63, 63, 64] },
  ];

  return (
    <div className="s3-wrap">
      <div className="s3-inner">

        <div className="s3-hero fade-up">
          <div className="s3-medal">
            <svg viewBox="0 0 56 56" width="56" height="56" fill="none">
              <circle cx="28" cy="28" r="28" fill="url(#mg)"/>
              <path d="M19 24l6 6 12-12" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="mg" x1="0" y1="0" x2="56" y2="56">
                  <stop stopColor="#10B981"/>
                  <stop offset="1" stopColor="#059669"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h1 className="s3-title">Отличная работа, Дилноза</h1>
          <p className="s3-sub">Вы прошли разбор 3 моментов и закрыли 2 возражения за 12 минут.</p>
          <div className="s3-meta">
            <span><Icon.Calendar style={{ color: 'var(--text-3)' }} /> 27 мая, вторник</span>
            <span className="dot-sep">•</span>
            <span><Icon.Clock style={{ color: 'var(--text-3)' }} /> 12 минут</span>
            <span className="dot-sep">•</span>
            <span><Icon.Sparkle style={{ color: 'var(--warning)' }} /> 2 из 3 на «отлично»</span>
          </div>
        </div>

        <div className="s3-rings fade-up stagger" style={{ animationDelay: '0.15s' }}>
          {skills.map((s, i) => (
            <RingCard key={s.label} {...s} animate={animate} delay={i * 150} />
          ))}
        </div>

        {/* 4-week trend chart */}
        <div className="s3-trend fade-up" style={{ animationDelay: '0.25s' }}>
          <header className="s3-trend-head">
            <div>
              <div className="s3-trend-eyebrow">Динамика 4 недели</div>
              <h3 className="s3-trend-title">Где вы сейчас и куда движетесь</h3>
            </div>
            <div className="s3-trend-legend">
              <span><span className="legdot indigo"></span> Ваш результат</span>
              <span><span className="legdot gray"></span> Среднее по команде</span>
            </div>
          </header>
          <WeeklyChart data={weekly}/>
        </div>

        {/* Next action card */}
        <div className="s3-next fade-up" style={{ animationDelay: '0.35s' }}>
          <div className="s3-next-eyebrow">
            <Icon.Flag style={{ color: 'var(--accent)' }}/>
            Эта неделя · ваш план
          </div>
          <h3 className="s3-next-title">3 тренировки по работе с возражениями</h3>
          <p className="s3-next-sub">Цель: довести навык до <b>85%</b> и закрепить технику открытого вопроса в реальных диалогах.</p>
          <div className="s3-next-steps">
            <div className="s3-next-step done"><Icon.Check style={{ color: 'var(--success)' }}/> Сегодня · разбор закрыт</div>
            <div className="s3-next-step on"><span className="s3-step-bullet"/>Среда · симуляция «Карта Humo»</div>
            <div className="s3-next-step"><span className="s3-step-bullet ghost"/>Пятница · симуляция «Кредит»</div>
            <div className="s3-next-step"><span className="s3-step-bullet ghost"/>Пятница · отчёт + следующие шаги</div>
          </div>
          <div className="s3-next-foot">
            <span className="s3-next-meta"><Icon.Clock style={{ color: 'var(--text-3)' }}/> ≈ 10 минут в день</span>
            <button className="btn btn-secondary btn-sm" onClick={() => window.toast('План добавлен в календарь', 'success')}>
              <Icon.Calendar /> Добавить в календарь
            </button>
          </div>
        </div>

        <div className="s3-improve fade-up" style={{ animationDelay: '0.4s' }}>
          <div className="s3-improve-head">
            <div className="s3-improve-icon"><Icon.TrendUp /></div>
            <div>
              <div className="s3-improve-label">Что улучшилось сегодня</div>
              <div className="s3-improve-title">Возражения по продуктам — впервые свыше 75%</div>
            </div>
            <div className="s3-improve-pct">+12%</div>
          </div>
          <div className="hairline" style={{ margin: '14px 0' }}></div>
          <ul className="s3-improve-list">
            <li><Icon.Check style={{ color: 'var(--success)' }} /> Стали задавать открытые вопросы вместо защитных ответов</li>
            <li><Icon.Check style={{ color: 'var(--success)' }} /> Перешли от продукта к потребности в 2 диалогах из 3</li>
            <li><Icon.Check style={{ color: 'var(--success)' }} /> На тренировке закрыли возражение «у меня уже есть карта»</li>
          </ul>
        </div>

        <div className="s3-team fade-up" style={{ animationDelay: '0.45s' }}>
          <header className="s3-team-head">
            <div>
              <div className="s3-trend-eyebrow">Команда отделения №14</div>
              <h3 className="s3-trend-title">Где вы относительно среднего</h3>
            </div>
          </header>
          <div className="s3-team-bar">
            <div className="s3-team-track">
              <div className="s3-team-band" style={{ left: '32%', width: '38%' }}>
                <span className="s3-team-band-label">Команда</span>
              </div>
              <div className="s3-team-marker me" style={{ left: '74%' }}>
                <span className="s3-team-marker-bubble">Вы · 74</span>
              </div>
              <div className="s3-team-marker top" style={{ left: '88%' }}>
                <span className="s3-team-marker-bubble">Топ</span>
              </div>
            </div>
            <div className="s3-team-scale">
              <span>0</span>
              <span>25</span>
              <span>50</span>
              <span>75</span>
              <span>100</span>
            </div>
          </div>
          <p className="s3-team-note">Вы выше среднего по отделению и в 5 пунктах от топ-3 команды. Ещё 2 недели такого темпа — и попадёте в тройку.</p>
        </div>

        <div className="s3-foot fade-up" style={{ animationDelay: '0.55s' }}>
          <div className="s3-foot-stat">
            <div className="s3-foot-stat-l">Серия</div>
            <div className="s3-foot-stat-v">7 <span>дней подряд</span></div>
          </div>
          <div className="s3-foot-stat">
            <div className="s3-foot-stat-l">Закрытых возражений</div>
            <div className="s3-foot-stat-v">23 <span>в этом месяце</span></div>
          </div>
          <div className="s3-foot-stat">
            <div className="s3-foot-stat-l">Место в команде</div>
            <div className="s3-foot-stat-v">3 <span>из 12</span></div>
          </div>
        </div>

        <button className="btn btn-primary s3-cta fade-up" style={{ animationDelay: '0.7s' }} onClick={onFinish}>
          Перейти к работе <Icon.ArrowRight />
        </button>

        <button className="s3-ghost" onClick={() => window.toast('Полный отчёт за день — в разработке', 'info')}>Посмотреть полный отчёт</button>
      </div>
    </div>
  );
}

function RingCard({ label, value, delta, from, hue, animate, delay }) {
  const colors = {
    indigo: ['#4F46E5','#EEF0FE'],
    amber: ['#F59E0B','#FFFBEB'],
    green: ['#10B981','#ECFDF5'],
  }[hue];
  const r = 44;
  const c = 2 * Math.PI * r;
  const off = c - (animate ? value : 0) / 100 * c;
  return (
    <div className="ring-card" style={{ transitionDelay: delay + 'ms' }}>
      <div className="ring-wrap">
        <svg viewBox="0 0 110 110" width="110" height="110">
          <circle cx="55" cy="55" r={r} fill="none" stroke={colors[1]} strokeWidth="9"/>
          <circle cx="55" cy="55" r={r} fill="none"
            stroke={colors[0]} strokeWidth="9" strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={off}
            transform="rotate(-90 55 55)"
            style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)', transitionDelay: delay + 'ms' }}
          />
        </svg>
        <div className="ring-value">
          <div className="ring-num">{value}<span>%</span></div>
          <div className="ring-delta" style={{ color: colors[0] }}>↑ {delta}</div>
        </div>
      </div>
      <div className="ring-label">{label}</div>
      <div className="ring-from">было {from}%</div>
    </div>
  );
}

function WeeklyChart({ data }) {
  const w = 660, h = 220;
  const pad = { l: 38, r: 16, t: 20, b: 36 };
  const iw = w - pad.l - pad.r;
  const ih = h - pad.t - pad.b;
  const all = data.flatMap(d => [...d.current, ...d.avg]);
  const max = Math.max(...all) + 10;
  const min = Math.max(0, Math.min(...all) - 10);
  const x = (i, total) => pad.l + (i / (total - 1)) * iw;
  const y = (v) => pad.t + ih - ((v - min) / (max - min)) * ih;

  const skill = data[0]; // primary skill shown

  const userPath = skill.current.map((v, i) => `${i === 0 ? 'M' : 'L'} ${x(i, skill.current.length)} ${y(v)}`).join(' ');
  const teamPath = skill.avg.map((v, i) => `${i === 0 ? 'M' : 'L'} ${x(i, skill.avg.length)} ${y(v)}`).join(' ');
  const area = userPath + ` L ${x(skill.current.length-1, skill.current.length)} ${pad.t + ih} L ${x(0, skill.current.length)} ${pad.t + ih} Z`;

  const weekLabels = ['4 недели назад', '3 недели', '2 недели', 'Эта неделя'];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="weekly-chart" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="ucg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4F46E5" stopOpacity="0.25"/>
          <stop offset="1" stopColor="#4F46E5" stopOpacity="0"/>
        </linearGradient>
      </defs>

      {[0, 25, 50, 75, 100].map(v => v >= min && v <= max && (
        <g key={v}>
          <line x1={pad.l} x2={w - pad.r} y1={y(v)} y2={y(v)} stroke="var(--border-2)" strokeDasharray={v === 0 || v === 100 ? '' : '2 4'}/>
          <text x={pad.l - 8} y={y(v) + 4} fontSize="11" fill="var(--text-3)" textAnchor="end">{v}</text>
        </g>
      ))}

      {weekLabels.map((lbl, i) => (
        <text key={i} x={x(i, skill.current.length)} y={h - 12} fontSize="11" fill="var(--text-3)" textAnchor="middle">{lbl}</text>
      ))}

      <path d={teamPath} fill="none" stroke="var(--text-3)" strokeWidth="1.5" strokeDasharray="4 4"/>
      <path d={area} fill="url(#ucg)"/>
      <path d={userPath} fill="none" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>

      {skill.current.map((v, i) => (
        <g key={i}>
          <circle cx={x(i, skill.current.length)} cy={y(v)} r={i === skill.current.length - 1 ? 6 : 4} fill="#fff" stroke="#4F46E5" strokeWidth="2.5"/>
          {i === skill.current.length - 1 && (
            <g transform={`translate(${x(i, skill.current.length)} ${y(v) - 12})`}>
              <rect x="-22" y="-22" width="44" height="20" rx="6" fill="#4F46E5"/>
              <text x="0" y="-8" fontSize="11" fontWeight="700" fill="#fff" textAnchor="middle">{v}</text>
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}

window.Screen3Summary = Screen3Summary;
