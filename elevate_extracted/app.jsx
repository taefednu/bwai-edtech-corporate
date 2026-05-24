/* global React, ReactDOM, BrandMark, Icon, Screen1Review, Screen2Practice, Screen3Summary, Screen4Dashboard, ToastHost,
   useTweaks, TweaksPanel, TweakSection, TweakSlider, TweakToggle, TweakRadio, TweakColor */
const { useState: useStateApp, useEffect: useEffectApp } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#4F46E5",
  "density": "regular",
  "dark": false,
  "radius": 20,
  "showFlowTabs": true
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [screen, setScreen] = useStateApp('review');
  const [dashTab, setDashTab] = useStateApp('Команда');

  // Apply tweaks to root
  useEffectApp(() => {
    const r = document.documentElement;
    r.style.setProperty('--accent', t.accent);
    r.style.setProperty('--accent-hover', t.accent);
    r.style.setProperty('--r-card', t.radius + 'px');
    r.dataset.theme = t.dark ? 'dark' : 'light';
    r.dataset.density = t.density;
  }, [t.accent, t.dark, t.radius, t.density]);

  return (
    <div className="app">
      <header className="topbar">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <BrandMark />
          {screen !== 'dashboard' && (
            <div className="topbar-meta">
              <div className="t1">Разбор вчерашнего дня</div>
              <div className="t2">27 мая, вторник</div>
            </div>
          )}
        </div>

        {screen !== 'dashboard' ? (
          <div className="steps">
            {[
              { n: 1, label: 'Разбор' },
              { n: 2, label: 'Практика' },
              { n: 3, label: 'Результаты' },
            ].map((s, i, arr) => {
              const cur = screen === 'review' ? 1 : screen === 'practice' ? 2 : 3;
              const state = s.n === cur ? 'active' : s.n < cur ? 'done' : '';
              return (
                <React.Fragment key={s.n}>
                  <div className="step-block">
                    <span className={"step-dot " + state}>{s.n < cur ? <Icon.Check /> : s.n}</span>
                    <span className={"step-text " + (s.n === cur ? 'on' : s.n < cur ? 'done' : '')}>{s.label}</span>
                  </div>
                  {i < arr.length - 1 && <span className={"step-line " + (s.n < cur ? 'done' : '')}></span>}
                </React.Fragment>
              );
            })}
          </div>
        ) : (
          <nav className="topbar-nav">
            {['Сегодня', 'Команда', 'Аналитика', 'Библиотека'].map(label => (
              <button
                key={label}
                className={"nav-item " + (dashTab === label ? 'active' : '')}
                onClick={() => {
                  setDashTab(label);
                  if (label !== 'Команда') window.toast('Раздел «' + label + '» — в разработке', 'info');
                }}
              >{label}</button>
            ))}
          </nav>
        )}

        <div className="topbar-right">
          {screen !== 'dashboard' ? (
            <button className="btn btn-secondary" onClick={() => window.toast('Сессия будет завершена после разбора', 'info')}>
              <Icon.LogOut /> Выйти после занятия
            </button>
          ) : (
            <div className="topbar-meta-right">
              <button className="iconbtn-big" onClick={() => window.toast('3 новых уведомления · 2 сотрудника ждут обратной связи', 'info')} title="Уведомления"><Icon.Bell /></button>
              <div className="me" onClick={() => window.toast('Профиль руководителя', 'info')} style={{ cursor: 'pointer' }}>
                <div className="me-text">
                  <div className="me-name">Тимур Камилов</div>
                  <div className="me-role">Руководитель</div>
                </div>
                <span className="me-avatar">ТК</span>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Flow tabs - hideable via Tweaks */}
      {t.showFlowTabs && (
        <div className="flow-tabs">
          <span className="flow-tabs-label">Прототип</span>
          {[
            { id: 'review', label: '1. Разбор' },
            { id: 'practice', label: '2. Практика' },
            { id: 'summary', label: '3. Результаты' },
            { id: 'dashboard', label: 'Руководителю' },
          ].map(tab => (
            <button key={tab.id}
              className={"flow-tab " + (screen === tab.id ? 'on' : '')}
              onClick={() => setScreen(tab.id)}>
              {tab.label}
            </button>
          ))}
        </div>
      )}

      <div className="screen-host" key={screen}>
        {screen === 'review' && <Screen1Review onPractice={() => setScreen('practice')} onNext={() => setScreen('summary')} />}
        {screen === 'practice' && <Screen2Practice onBack={() => setScreen('review')} onComplete={() => setScreen('summary')} />}
        {screen === 'summary' && <Screen3Summary onFinish={() => setScreen('dashboard')} />}
        {screen === 'dashboard' && <Screen4Dashboard />}
      </div>

      <ToastHost />

      <TweaksPanel>
        <TweakSection label="Внешний вид" />
        <TweakColor label="Акцент" value={t.accent}
          options={['#4F46E5', '#0EA5E9', '#0F766E', '#9333EA', '#DC2626']}
          onChange={(v) => setTweak('accent', v)} />
        <TweakToggle label="Тёмная тема" value={t.dark}
          onChange={(v) => setTweak('dark', v)} />
        <TweakRadio label="Плотность" value={t.density}
          options={['compact', 'regular']}
          onChange={(v) => setTweak('density', v)} />
        <TweakSlider label="Скругление" value={t.radius} min={8} max={28} step={2} unit="px"
          onChange={(v) => setTweak('radius', v)} />
        <TweakSection label="Прототип" />
        <TweakToggle label="Показать вкладки навигации" value={t.showFlowTabs}
          onChange={(v) => setTweak('showFlowTabs', v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
