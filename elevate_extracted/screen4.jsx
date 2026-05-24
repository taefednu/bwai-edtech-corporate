/* global React, Icon, Avatar, PEOPLE, KPI, EmptyState, Segmented, Sparkline */
const { useState: useState4, useMemo, useEffect: useEffect4 } = React;

function Screen4Dashboard() {
  const [selected, setSelected] = useState4(null);
  const [filter, setFilter] = useState4('all');
  const [search, setSearch] = useState4('');
  const [view, setView] = useState4('grid'); // grid | list | heatmap
  const [sortBy, setSortBy] = useState4('signal'); // signal | progress-desc | progress-asc | delta-desc | name
  const [branch, setBranch] = useState4('all');
  const [selectedIds, setSelectedIds] = useState4(new Set());

  const team = [
    { id: 'dilnoza', signal: 'green', progress: 78, delta: 12, weak: 'Закрытие сделки', sessions: 7, mistakes: 3, lessons: 4, role: 'Старший консультант', branch: '14', lastActive: 'сейчас' },
    { id: 'aigul', signal: 'yellow', progress: 52, delta: 1, weak: 'Возражения по цене', sessions: 4, mistakes: 9, lessons: 2, role: 'Консультант', branch: '21', lastActive: '2 ч' },
    { id: 'rustam', signal: 'green', progress: 84, delta: 6, weak: 'Кросс-продажи', sessions: 6, mistakes: 2, lessons: 5, role: 'Старший консультант', branch: '07', lastActive: '1 ч' },
    { id: 'malika', signal: 'red', progress: 38, delta: -8, weak: 'Установление контакта', sessions: 1, mistakes: 14, lessons: 0, role: 'Консультант', branch: '14', lastActive: '4 дня' },
    { id: 'bekzod', signal: 'green', progress: 71, delta: 4, weak: 'Возражения по продуктам', sessions: 5, mistakes: 5, lessons: 3, role: 'Консультант', branch: '21', lastActive: '30 мин' },
    { id: 'sevara', signal: 'yellow', progress: 58, delta: 0, weak: 'Закрытие сделки', sessions: 3, mistakes: 7, lessons: 1, role: 'Старший консультант', branch: '07', lastActive: 'сегодня' },
    { id: 'jasur', signal: 'yellow', progress: 44, delta: 3, weak: 'Возражения по продуктам', sessions: 2, mistakes: 11, lessons: 1, role: 'Стажёр', branch: '14', lastActive: '1 день' },
  ];

  const branches = ['14', '21', '07'];

  const filtered = useMemo(() => {
    let arr = team;
    if (branch !== 'all') arr = arr.filter(t => t.branch === branch);
    if (filter !== 'all') arr = arr.filter(t => t.signal === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      arr = arr.filter(t => PEOPLE[t.id].name.toLowerCase().includes(q) || t.weak.toLowerCase().includes(q));
    }
    const sortFns = {
      'signal': (a, b) => { const ord = { red: 0, yellow: 1, green: 2 }; return ord[a.signal] - ord[b.signal]; },
      'progress-desc': (a, b) => b.progress - a.progress,
      'progress-asc': (a, b) => a.progress - b.progress,
      'delta-desc': (a, b) => b.delta - a.delta,
      'delta-asc': (a, b) => a.delta - b.delta,
      'name': (a, b) => PEOPLE[a.id].name.localeCompare(PEOPLE[b.id].name),
    };
    return [...arr].sort(sortFns[sortBy] || sortFns.signal);
  }, [team, branch, filter, search, sortBy]);

  const totals = {
    growing: team.filter(t => t.signal === 'green').length,
    stagnant: team.filter(t => t.signal === 'yellow').length,
    needsTalk: team.filter(t => t.signal === 'red').length,
  };

  const avgProgress = Math.round(team.reduce((s, t) => s + t.progress, 0) / team.length);
  const avgDelta = (team.reduce((s, t) => s + t.delta, 0) / team.length).toFixed(1);

  const toggleSelect = (id, e) => {
    e?.stopPropagation();
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const clearSelection = () => setSelectedIds(new Set());

  return (
    <div className="s4-wrap">
      <div className="s4-inner">
        <header className="s4-head">
          <div className="s4-head-left">
            <h1 className="s4-title">Команда</h1>
            <div className="s4-head-meta">
              <span><Icon.Calendar style={{ color: 'var(--text-3)' }} /> Неделя 22 — 27 мая, 2026</span>
              <span className="dot-sep">•</span>
              <span>{team.length} сотрудников</span>
              <span className="dot-sep">•</span>
              <span>Отделения 07, 14, 21</span>
            </div>
          </div>
          <div className="s4-head-right">
            <div className="search">
              <Icon.Search style={{ color: 'var(--text-3)' }}/>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Поиск по имени или навыку..."
              />
              {search && (
                <button className="search-clear" onClick={() => setSearch('')} aria-label="Очистить">
                  <Icon.X />
                </button>
              )}
            </div>
            <button className="btn btn-secondary" onClick={() => window.toast('Экспорт CSV запущен', 'success')}>
              <Icon.ArrowUpRight /> Экспорт
            </button>
            <button className="btn btn-primary" onClick={() => window.toast('Разбор назначен всей команде на завтра 09:00', 'success')}>
              <Icon.Sparkle /> Назначить разбор
            </button>
          </div>
        </header>

        {/* KPI strip */}
        <div className="s4-kpis">
          <KPI
            label="Средний скилл команды"
            value={avgProgress}
            suffix="%"
            trend={'+4%'}
            sub="за последнюю неделю"
            spark={[55, 56, 58, 57, 59, 60, 61]}
            icon={<Icon.TrendUp />}
            color="accent"
          />
          <KPI
            label="Активность"
            value={28}
            suffix="/ 35"
            trend={`+${28 - 23}`}
            sub="тренировок в неделю"
            spark={[18, 22, 19, 24, 26, 25, 28]}
            icon={<Icon.Sparkle />}
            color="success"
          />
          <KPI
            label="Риск-зона"
            value={totals.needsTalk}
            trend={'+1'}
            sub="нужен разговор"
            spark={[0, 1, 1, 0, 1, 1, 1]}
            icon={<Icon.AlertCircle />}
            color="error"
          />
          <KPI
            label="Закрытых возражений"
            value={142}
            trend={'+18%'}
            sub="за месяц"
            spark={[20, 22, 25, 28, 30, 32, 34]}
            icon={<Icon.Target />}
            color="warning"
          />
        </div>

        {/* Filter bar */}
        <div className="s4-filterbar">
          <div className="s4-signals">
            <button className={"sigtab " + (filter === 'all' ? 'on' : '')} onClick={() => setFilter('all')}>
              <span className="sigtab-num">{team.length}</span>
              <span className="sigtab-l">Все</span>
            </button>
            <button className={"sigtab green " + (filter === 'green' ? 'on' : '')} onClick={() => setFilter('green')}>
              <span className="sigdot green"></span>
              <span className="sigtab-num">{totals.growing}</span>
              <span className="sigtab-l">Растут</span>
            </button>
            <button className={"sigtab yellow " + (filter === 'yellow' ? 'on' : '')} onClick={() => setFilter('yellow')}>
              <span className="sigdot yellow"></span>
              <span className="sigtab-num">{totals.stagnant}</span>
              <span className="sigtab-l">Стагнируют</span>
            </button>
            <button className={"sigtab red " + (filter === 'red' ? 'on' : '')} onClick={() => setFilter('red')}>
              <span className="sigdot red"></span>
              <span className="sigtab-num">{totals.needsTalk}</span>
              <span className="sigtab-l">Нужен разговор</span>
            </button>
          </div>

          <div className="s4-filter-right">
            <div className="branch-select">
              <span className="branch-label">Отделение</span>
              <Segmented
                value={branch}
                onChange={setBranch}
                options={[
                  { value: 'all', label: 'Все' },
                  ...branches.map(b => ({ value: b, label: '№' + b })),
                ]}
              />
            </div>

            <div className="sort-select">
              <Icon.Sort style={{ color: 'var(--text-3)' }}/>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="signal">По сигналу</option>
                <option value="progress-desc">Прогресс: ↓ выше</option>
                <option value="progress-asc">Прогресс: ↑ ниже</option>
                <option value="delta-desc">Динамика: ↓ рост</option>
                <option value="delta-asc">Динамика: ↑ падение</option>
                <option value="name">По имени</option>
              </select>
            </div>

            <Segmented
              value={view}
              onChange={setView}
              options={[
                { value: 'grid', label: '', icon: <Icon.Grid /> },
                { value: 'list', label: '', icon: <Icon.List /> },
                { value: 'heatmap', label: '', icon: <Icon.Heatmap /> },
              ]}
            />
          </div>
        </div>

        {/* Bulk action bar (appears when items selected) */}
        {selectedIds.size > 0 && (
          <div className="bulk-bar fade-up">
            <div className="bulk-bar-text">
              <Icon.Check style={{ color: 'var(--accent)' }}/>
              <b>Выбрано: {selectedIds.size}</b>
              <span>· можно назначить разбор всем сразу</span>
            </div>
            <div className="bulk-bar-actions">
              <button className="btn btn-secondary btn-sm" onClick={clearSelection}>Отменить выбор</button>
              <button className="btn btn-primary btn-sm" onClick={() => {
                window.toast(`Разбор назначен ${selectedIds.size} сотрудникам`, 'success');
                clearSelection();
              }}>
                <Icon.Sparkle /> Назначить разбор
              </button>
            </div>
          </div>
        )}

        {/* Content per view */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={<Icon.Search />}
            title="Никого не нашли"
            sub="Попробуйте изменить запрос или сбросьте фильтр по отделению или сигналу."
            action={<button className="btn btn-secondary btn-sm" onClick={() => { setSearch(''); setFilter('all'); setBranch('all'); }}><Icon.Refresh /> Сбросить фильтры</button>}
          />
        ) : view === 'grid' ? (
          <div className="s4-grid">
            {filtered.map(t => (
              <EmployeeCard key={t.id} t={t} onClick={() => setSelected(t)} active={selected?.id === t.id} selected={selectedIds.has(t.id)} onToggle={(e) => toggleSelect(t.id, e)}/>
            ))}
          </div>
        ) : view === 'list' ? (
          <EmployeeTable rows={filtered} onSelect={setSelected} selected={selected} selectedIds={selectedIds} onToggle={toggleSelect}/>
        ) : (
          <SkillHeatmap rows={filtered} onSelect={setSelected}/>
        )}

        <div className="s4-foot">
          <button className="btn btn-secondary btn-sm" onClick={() => window.toast('Архив команды: 24 бывших сотрудника', 'info')}>Показать архив команды</button>
          <span className="s4-foot-meta">Обновлено 2 минуты назад · <button className="link-btn" onClick={() => window.toast('Данные обновлены', 'success')}>обновить</button></span>
        </div>
      </div>

      {selected && <DetailPanel data={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function EmployeeCard({ t, onClick, active, selected, onToggle }) {
  const p = PEOPLE[t.id];
  const sigText = { green: 'Растёт', yellow: 'Стагнирует', red: 'Нужен разговор' }[t.signal];
  const sigColor = { green: 'var(--success)', yellow: 'var(--warning)', red: 'var(--error)' }[t.signal];
  const delta = t.delta;
  const deltaStr = delta > 0 ? `+${delta}` : delta < 0 ? `−${Math.abs(delta)}` : '0';

  return (
    <div className={"emp-card " + (active ? 'active' : '') + (selected ? ' selected' : '')} onClick={onClick} tabIndex={0}>
      <header className="emp-head">
        <button className={"emp-check " + (selected ? 'on' : '')} onClick={onToggle} title="Выбрать для массового действия">
          {selected ? <Icon.Check /> : <span/>}
        </button>
        <Avatar name={p.name} hue={p.hue} size={42} />
        <div className="emp-head-text">
          <div className="emp-name">{p.short}</div>
          <div className="emp-role">{t.role} · Отделение №{t.branch}</div>
        </div>
        <span className={"sigdot lg " + t.signal} title={sigText}></span>
      </header>

      <div className="emp-progress">
        <div className="emp-progress-head">
          <span>Прогресс</span>
          <span className="emp-progress-val">{t.progress}%
            <span className={"trend " + (delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat')}>{deltaStr}{delta !== 0 ? '%' : ''}</span>
          </span>
        </div>
        <div className="emp-progress-bar">
          <div className={"emp-progress-fill " + t.signal} style={{ width: t.progress + '%' }}></div>
        </div>
      </div>

      <Sparkline data={generateSpark(t.id, t.signal)} color={sigColor}/>

      <div className="emp-foot">
        <div className="emp-weak">
          <div className="emp-weak-l">Слабое место</div>
          <div className="emp-weak-v">{t.weak}</div>
        </div>
        <div className="emp-sigtext" style={{ color: sigColor }}>{sigText}</div>
      </div>

      <div className="emp-mini-stats">
        <div><b>{t.sessions}</b> <span>тренировок</span></div>
        <div className="sep"></div>
        <div><b>{t.mistakes}</b> <span>ошибок</span></div>
        <div className="sep"></div>
        <div><b>{t.lessons}</b> <span>уроков</span></div>
      </div>
    </div>
  );
}

function EmployeeTable({ rows, onSelect, selected, selectedIds, onToggle }) {
  return (
    <div className="emp-table-wrap">
      <table className="emp-table">
        <thead>
          <tr>
            <th style={{ width: 40 }}></th>
            <th>Сотрудник</th>
            <th>Сигнал</th>
            <th>Прогресс</th>
            <th>Динамика</th>
            <th>Слабое место</th>
            <th>Тренировок</th>
            <th>Активность</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map(t => {
            const p = PEOPLE[t.id];
            const sigText = { green: 'Растёт', yellow: 'Стагнирует', red: 'Нужен разговор' }[t.signal];
            return (
              <tr key={t.id} className={selected?.id === t.id ? 'on' : ''} onClick={() => onSelect(t)}>
                <td>
                  <button className={"emp-check " + (selectedIds.has(t.id) ? 'on' : '')} onClick={(e) => onToggle(t.id, e)}>
                    {selectedIds.has(t.id) ? <Icon.Check /> : <span/>}
                  </button>
                </td>
                <td>
                  <div className="emp-table-name">
                    <Avatar name={p.name} hue={p.hue} size={32}/>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14.5 }}>{p.short}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{t.role} · №{t.branch}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={"sigchip " + t.signal}>
                    <span className={"sigdot " + t.signal}></span>
                    {sigText}
                  </span>
                </td>
                <td>
                  <div className="emp-table-prog">
                    <div className="emp-table-prog-bar">
                      <div className={"emp-table-prog-fill " + t.signal} style={{ width: t.progress + '%' }}/>
                    </div>
                    <span>{t.progress}%</span>
                  </div>
                </td>
                <td>
                  <span className={"trend " + (t.delta > 0 ? 'up' : t.delta < 0 ? 'down' : 'flat')}>
                    {t.delta > 0 ? '+' : t.delta < 0 ? '−' : ''}{Math.abs(t.delta)}%
                  </span>
                </td>
                <td style={{ fontSize: 14, color: 'var(--text-2)' }}>{t.weak}</td>
                <td style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>{t.sessions}</td>
                <td style={{ color: 'var(--text-3)', fontSize: 13 }}>{t.lastActive}</td>
                <td><Icon.ChevronRight style={{ color: 'var(--text-3)' }}/></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function SkillHeatmap({ rows, onSelect }) {
  const skills = ['Контакт', 'Возражения', 'Кросс-продажи', 'Закрытие', 'Эмпатия'];

  const cellValue = (row, sIdx) => {
    // pseudo deterministic based on id + skill
    let s = 0;
    for (const c of row.id) s += c.charCodeAt(0);
    return Math.max(15, Math.min(95, Math.round(((s * (sIdx + 3)) % 80) + 20 + (row.progress - 50) * 0.5)));
  };

  return (
    <div className="heatmap">
      <div className="heatmap-head">
        <div></div>
        {skills.map(s => <div key={s} className="heatmap-skill">{s}</div>)}
      </div>
      {rows.map(t => {
        const p = PEOPLE[t.id];
        return (
          <div key={t.id} className="heatmap-row" onClick={() => onSelect(t)}>
            <div className="heatmap-name">
              <Avatar name={p.name} hue={p.hue} size={26}/>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13.5 }}>{p.short}</div>
                <div style={{ fontSize: 11, color: 'var(--text-3)' }}>№{t.branch}</div>
              </div>
            </div>
            {skills.map((s, i) => {
              const v = cellValue(t, i);
              const tone = v >= 70 ? 'good' : v >= 50 ? 'mid' : 'bad';
              // Higher opacity for stronger signal regardless of tone
              const op = tone === 'good'
                ? Math.min(1, 0.55 + (v - 70) / 60)
                : tone === 'bad'
                ? Math.min(1, 0.5 + (50 - v) / 80)
                : 0.55;
              return (
                <div key={i} className={"heatmap-cell " + tone} style={{ '--op': op }} title={`${s}: ${v}%`}>
                  {v}
                </div>
              );
            })}
          </div>
        );
      })}
      <div className="heatmap-legend">
        <span>Уровень владения навыком</span>
        <div className="heatmap-legend-grad">
          <span>0</span>
          <span style={{ background: 'var(--error)' }}></span>
          <span style={{ background: 'var(--warning)' }}></span>
          <span style={{ background: 'var(--success)' }}></span>
          <span>100</span>
        </div>
      </div>
    </div>
  );
}

function generateSpark(seed, signal) {
  let s = 0; for (const c of seed) s += c.charCodeAt(0);
  const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const trend = signal === 'green' ? 1.2 : signal === 'red' ? -1 : 0.1;
  const data = [];
  let base = 50;
  for (let i = 0; i < 14; i++) {
    base += trend + (rand() - 0.5) * 12;
    data.push(Math.max(10, Math.min(95, base)));
  }
  return data;
}

function DetailPanel({ data, onClose }) {
  const p = PEOPLE[data.id];
  const sigText = { green: 'Растёт', yellow: 'Стагнирует', red: 'Нужен разговор' }[data.signal];
  const chartData = generateSpark(data.id, data.signal);

  const weakSkills = [
    { label: 'Закрытие сделки', val: 42, delta: '+3' },
    { label: 'Возражения по цене', val: 51, delta: '+8' },
    { label: 'Установление контакта', val: 58, delta: '+1' },
  ];

  const lessons = [
    { date: '27 мая', title: 'Возражение по карте Humo', score: 78 },
    { date: '26 мая', title: 'Пропущенный сигнал интереса', score: 62 },
    { date: '24 мая', title: 'Слабое закрытие диалога', score: 55 },
    { date: '23 мая', title: 'Кросс-продажа кредитной карты', score: 81 },
    { date: '22 мая', title: 'Открытие диалога после паузы', score: 49 },
  ];

  // Esc closes
  useEffect4(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <>
      <div className="dp-scrim fade-in" onClick={onClose}></div>
      <aside className="dp">
        <header className="dp-head">
          <div className="dp-head-l">
            <Avatar name={p.name} hue={p.hue} size={48} />
            <div>
              <div className="dp-name">{p.name}</div>
              <div className="dp-role">{data.role} · Отделение №{data.branch}</div>
            </div>
          </div>
          <button className="iconbtn" onClick={onClose} title="Закрыть (Esc)"><Icon.X /></button>
        </header>

        <div className="dp-body">
          <div className={"dp-signal " + data.signal}>
            <span className={"sigdot " + data.signal}></span>
            <div>
              <div className="dp-signal-t">{sigText}</div>
              <div className="dp-signal-s">
                {data.signal === 'green' && 'Стабильный рост 3 недели подряд. Можно дать более сложные кейсы.'}
                {data.signal === 'yellow' && 'Прогресс замедлился. Рекомендуем обсудить блокеры лично.'}
                {data.signal === 'red' && 'Просадка по ключевым навыкам. Нужен личный разговор в ближайшее время.'}
              </div>
            </div>
          </div>

          <section className="dp-chart-card">
            <div className="dp-chart-head">
              <div>
                <div className="s2-ctx-label">Прогресс за 2 недели</div>
                <div className="dp-chart-val">{data.progress}%
                  <span className={"trend " + (data.delta > 0 ? 'up' : data.delta < 0 ? 'down' : 'flat')}>
                    {data.delta > 0 ? '+' : data.delta < 0 ? '−' : ''}{Math.abs(data.delta)}%
                  </span>
                </div>
              </div>
              <div className="dp-chart-legend">
                <span><span className="legdot indigo"></span> Скилл</span>
                <span><span className="legdot gray"></span> Среднее по команде</span>
              </div>
            </div>
            <Chart2Week data={chartData} signal={data.signal}/>
          </section>

          <section>
            <div className="s2-ctx-label">Топ-3 слабых навыка</div>
            <div className="dp-skills">
              {weakSkills.map((s, i) => (
                <div key={s.label} className="dp-skill">
                  <div className="dp-skill-l">
                    <span className="dp-skill-rank">{i+1}</span>
                    <span>{s.label}</span>
                  </div>
                  <div className="dp-skill-r">
                    <div className="dp-skill-bar">
                      <div className="dp-skill-fill" style={{ width: s.val + '%' }}></div>
                    </div>
                    <div className="dp-skill-v">{s.val}% <span className="trend up" style={{ marginLeft: 4 }}>{s.delta}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="dp-section-head">
              <div className="s2-ctx-label">Последние разборы</div>
              <button className="dp-link" onClick={() => window.toast('История разборов сотрудника', 'info')}>Все разборы <Icon.ChevronRight /></button>
            </div>
            <div className="dp-lessons">
              {lessons.map((l, i) => (
                <div key={i} className="dp-lesson">
                  <div className="dp-lesson-date">{l.date}</div>
                  <div className="dp-lesson-title">{l.title}</div>
                  <div className={"dp-lesson-score " + (l.score >= 70 ? 'good' : l.score >= 50 ? 'mid' : 'bad')}>
                    {l.score}%
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <footer className="dp-foot">
          <button className="btn btn-outline" onClick={() => window.toast('Профиль сотрудника', 'info')}>Открыть профиль</button>
          <button className="btn btn-primary" onClick={() => { window.toast('Разговор с ' + PEOPLE[data.id].short + ' назначен', 'success'); onClose(); }}>
            Назначить разговор <Icon.ArrowRight />
          </button>
        </footer>
      </aside>
    </>
  );
}

function Chart2Week({ data, signal }) {
  const w = 540, h = 160;
  const pad = { l: 32, r: 12, t: 14, b: 24 };
  const iw = w - pad.l - pad.r;
  const ih = h - pad.t - pad.b;
  const max = 100, min = 0;
  const x = (i) => pad.l + (i / (data.length - 1)) * iw;
  const y = (v) => pad.t + ih - ((v - min) / (max - min)) * ih;
  const teamAvg = data.map((v, i) => Math.max(20, Math.min(80, 55 + Math.sin(i * 0.6) * 6)));

  const userPath = data.map((v, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(v)}`).join(' ');
  const teamPath = teamAvg.map((v, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(v)}`).join(' ');
  const areaPath = userPath + ` L ${x(data.length-1)} ${pad.t + ih} L ${x(0)} ${pad.t + ih} Z`;

  const color = { green: 'var(--success)', yellow: 'var(--warning)', red: 'var(--error)' }[signal];
  const colorRaw = { green: '#10B981', yellow: '#F59E0B', red: '#EF4444' }[signal];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="chart" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`cg-${signal}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={colorRaw} stopOpacity="0.2"/>
          <stop offset="1" stopColor={colorRaw} stopOpacity="0"/>
        </linearGradient>
      </defs>
      {[0, 25, 50, 75, 100].map(v => (
        <g key={v}>
          <line x1={pad.l} x2={w - pad.r} y1={y(v)} y2={y(v)} stroke="var(--border-2)" strokeDasharray={v===0||v===100?'':'2 4'}/>
          <text x={pad.l - 8} y={y(v) + 3} fontSize="10" fill="var(--text-3)" textAnchor="end">{v}</text>
        </g>
      ))}
      <path d={teamPath} fill="none" stroke="var(--text-3)" strokeWidth="1.5" strokeDasharray="3 3"/>
      <path d={areaPath} fill={`url(#cg-${signal})`}/>
      <path d={userPath} fill="none" stroke={colorRaw} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      {data.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r={i === data.length - 1 ? 4 : 2.5} fill="#fff" stroke={colorRaw} strokeWidth="2"/>
      ))}
    </svg>
  );
}

window.Screen4Dashboard = Screen4Dashboard;
