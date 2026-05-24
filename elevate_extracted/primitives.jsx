/* global React */
// Shared primitives: icons, avatars, helpers

const Icon = {
  ArrowUpRight: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M5 11L11 5M11 5H6.5M11 5V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ArrowRight: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ArrowLeft: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M13 8H3M3 8L7 4M3 8L7 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  X: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  Heart: (p) => (
    <svg viewBox="0 0 14 14" fill="none" width="14" height="14" {...p}>
      <path d="M7 12.25S1.75 9.1 1.75 5.4A2.9 2.9 0 0 1 4.65 2.5c1.13 0 1.96.66 2.35 1.4.4-.74 1.22-1.4 2.35-1.4a2.9 2.9 0 0 1 2.9 2.9c0 3.7-5.25 6.85-5.25 6.85Z" fill="currentColor"/>
    </svg>
  ),
  Brain: (p) => (
    <svg viewBox="0 0 18 18" fill="none" width="18" height="18" {...p}>
      <path d="M6.5 3.5c-1.4 0-2.5 1-2.5 2.3 0 .4.1.7.2 1-.7.4-1.2 1.1-1.2 2 0 .7.3 1.3.8 1.7-.2.3-.3.7-.3 1.1 0 1.2 1 2.2 2.3 2.2.6 0 1.1-.2 1.5-.5.4.5 1.1.8 1.7.8V3a2 2 0 0 0-2.5.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M11.5 3.5c1.4 0 2.5 1 2.5 2.3 0 .4-.1.7-.2 1 .7.4 1.2 1.1 1.2 2 0 .7-.3 1.3-.8 1.7.2.3.3.7.3 1.1 0 1.2-1 2.2-2.3 2.2-.6 0-1.1-.2-1.5-.5-.4.5-1.1.8-1.7.8V3a2 2 0 0 1 2.5.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
  Lightbulb: (p) => (
    <svg viewBox="0 0 18 18" fill="none" width="18" height="18" {...p}>
      <path d="M9 2.5a4.5 4.5 0 0 0-3 7.85V12a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1.65A4.5 4.5 0 0 0 9 2.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M7.5 15h3M8 13v1.5h2V13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Play: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M5 3.5v9a.5.5 0 0 0 .77.42l7-4.5a.5.5 0 0 0 0-.84l-7-4.5A.5.5 0 0 0 5 3.5Z" fill="currentColor"/>
    </svg>
  ),
  Pause: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <rect x="4" y="3" width="3" height="10" rx="1" fill="currentColor"/>
      <rect x="9" y="3" width="3" height="10" rx="1" fill="currentColor"/>
    </svg>
  ),
  Send: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M14 2 7 9M14 2 9.5 14l-2.5-5L2 6.5 14 2Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ThumbsUp: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M6 14V7l3-4.5c.6 0 1.2.3 1.5.9.2.5.2 1.1 0 1.6L9.7 6.5h3.2c.8 0 1.4.8 1.2 1.6l-1 4.6c-.1.7-.7 1.3-1.4 1.3H6Zm0 0H3.5A.5.5 0 0 1 3 13.5V7.5a.5.5 0 0 1 .5-.5H6" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  ),
  ThumbsDown: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M10 2v7l-3 4.5c-.6 0-1.2-.3-1.5-.9-.2-.5-.2-1.1 0-1.6L6.3 9.5H3.1c-.8 0-1.4-.8-1.2-1.6l1-4.6C3 2.6 3.6 2 4.3 2H10Zm0 0h2.5a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-.5.5H10" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  ),
  AlertCircle: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <circle cx="8" cy="8" r="6" fill="currentColor"/>
      <path d="M8 5v3.5M8 11h.01" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  Clock: (p) => (
    <svg viewBox="0 0 18 18" fill="none" width="18" height="18" {...p}>
      <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M9 5.5V9l2.5 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  ChevronDown: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ChevronUp: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M4 10l4-4 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ChevronRight: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  LogOut: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M10 3.5V3a1 1 0 0 0-1-1H3.5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1H9a1 1 0 0 0 1-1v-.5M7 8h7m0 0-2.5-2.5M14 8l-2.5 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Sparkle: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M8 2v3M8 11v3M2 8h3M11 8h3M4 4l2 2M10 10l2 2M12 4l-2 2M6 10l-2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  Trophy: (p) => (
    <svg viewBox="0 0 18 18" fill="none" width="18" height="18" {...p}>
      <path d="M5 3h8v3a4 4 0 0 1-8 0V3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M5 4H3v1a2 2 0 0 0 2 2M13 4h2v1a2 2 0 0 1-2 2M9 10v3M6 15h6M7 13h4v2H7v-2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
  Target: (p) => (
    <svg viewBox="0 0 18 18" fill="none" width="18" height="18" {...p}>
      <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx="9" cy="9" r="3.5" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx="9" cy="9" r="1" fill="currentColor"/>
    </svg>
  ),
  TrendUp: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M2 12 6.5 7.5 9 10l5-5M14 5h-3M14 5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Search: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="m13.5 13.5-3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Filter: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M2.5 3.5h11l-4 5v4l-3 1.5v-5.5l-4-5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
  Check: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="m3 8 3.5 3.5L13 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  DoubleCheck: (p) => (
    <svg viewBox="0 0 18 14" fill="none" width="18" height="14" {...p}>
      <path d="m1 7 4 4 7-9M8 11l1 1 7-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Calendar: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <rect x="2" y="3.5" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M2 6.5h12M5 2v3M11 2v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  Bell: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M8 2v1M3.5 13.5h9M5 13a4 4 0 0 1-1-2.5V8a4 4 0 1 1 8 0v2.5A4 4 0 0 1 11 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  Settings: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M8 1.5v1.8M8 12.7v1.8M14.5 8h-1.8M3.3 8H1.5M12.6 3.4l-1.3 1.3M4.7 11.3l-1.3 1.3M12.6 12.6l-1.3-1.3M4.7 4.7 3.4 3.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  Mic: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <rect x="6" y="2" width="4" height="8" rx="2" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M3.5 8a4.5 4.5 0 0 0 9 0M8 12.5V14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  Flag: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M3 14V2.5l5 1.5 5-1.5V9l-5 1.5L3 9" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
  Book: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M2.5 3v9.5c1.5-1 4-1 5.5 0 1.5-1 4-1 5.5 0V3c-1.5-1-4-1-5.5 0-1.5-1-4-1-5.5 0ZM8 3v10" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
  Globe: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  ),
  Quote: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M5 4c-1.5.7-2.5 2-2.5 4 0 1.4 1 2.5 2.2 2.5S7 9.6 7 8.4 6 6 4.7 6c-.3 0-.6 0-.7.2M12 4c-1.5.7-2.5 2-2.5 4 0 1.4 1 2.5 2.2 2.5S14 9.6 14 8.4 13 6 11.7 6c-.3 0-.6 0-.7.2" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  ),
  Sort: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M3 5h10M5 8h6M7 11h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  Grid: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="9" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  ),
  List: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M5 4h9M5 8h9M5 12h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      <circle cx="2.5" cy="4" r="1" fill="currentColor"/>
      <circle cx="2.5" cy="8" r="1" fill="currentColor"/>
      <circle cx="2.5" cy="12" r="1" fill="currentColor"/>
    </svg>
  ),
  Heatmap: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <rect x="2" y="2" width="3.5" height="3.5" rx="0.5" fill="currentColor" opacity="0.3"/>
      <rect x="6.25" y="2" width="3.5" height="3.5" rx="0.5" fill="currentColor" opacity="0.6"/>
      <rect x="10.5" y="2" width="3.5" height="3.5" rx="0.5" fill="currentColor" opacity="0.9"/>
      <rect x="2" y="6.25" width="3.5" height="3.5" rx="0.5" fill="currentColor" opacity="0.6"/>
      <rect x="6.25" y="6.25" width="3.5" height="3.5" rx="0.5" fill="currentColor" opacity="0.9"/>
      <rect x="10.5" y="6.25" width="3.5" height="3.5" rx="0.5" fill="currentColor" opacity="0.4"/>
      <rect x="2" y="10.5" width="3.5" height="3.5" rx="0.5" fill="currentColor" opacity="0.9"/>
      <rect x="6.25" y="10.5" width="3.5" height="3.5" rx="0.5" fill="currentColor" opacity="0.3"/>
      <rect x="10.5" y="10.5" width="3.5" height="3.5" rx="0.5" fill="currentColor" opacity="0.6"/>
    </svg>
  ),
  Users: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M1.5 13.5c0-2 2-3.5 4.5-3.5s4.5 1.5 4.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M11 6.5a2 2 0 1 0 0-4M14.5 13.5c0-1.6-1.4-3-3-3.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  Spark: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M1.5 11 5 7.5 7.5 9 11 4.5 14.5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Plus: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  Minus: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  Refresh: (p) => (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" {...p}>
      <path d="M13.5 8a5.5 5.5 0 0 1-9.7 3.5M2.5 8a5.5 5.5 0 0 1 9.7-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M11.5 2.5v3h-3M4.5 13.5v-3h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

// Programmatic stylized avatar — letter monogram with subtle gradient ring
function Avatar({ name, hue = 220, size = 40, ring = false }) {
  const initials = name.split(' ').map(s => s[0]).slice(0,2).join('').toUpperCase();
  const bg = `oklch(0.72 0.09 ${hue})`;
  const bg2 = `oklch(0.62 0.13 ${hue})`;
  return (
    <div className="avatar" style={{
      width: size, height: size,
      background: `linear-gradient(135deg, ${bg}, ${bg2})`,
      fontSize: size * 0.36,
      boxShadow: ring ? `0 0 0 3px #fff, 0 0 0 4px ${bg2}` : 'none',
    }}>
      {initials}
    </div>
  );
}

// People used across the prototype
const PEOPLE = {
  dilnoza: { name: 'Дилноза Юсупова', short: 'Дилноза', role: 'Старший консультант', hue: 18 },
  client:  { name: 'Клиент', short: 'Клиент', hue: 215 },
  aigul:   { name: 'Айгуль Каримова', short: 'Айгуль', role: 'Консультант', hue: 340 },
  rustam:  { name: 'Рустам Алиев', short: 'Рустам', role: 'Старший консультант', hue: 175 },
  malika:  { name: 'Малика Сафарова', short: 'Малика', role: 'Консультант', hue: 285 },
  bekzod:  { name: 'Бекзод Назаров', short: 'Бекзод', role: 'Консультант', hue: 130 },
  sevara:  { name: 'Севара Ходжаева', short: 'Севара', role: 'Старший консультант', hue: 50 },
  jasur:   { name: 'Жасур Турсунов', short: 'Жасур', role: 'Стажёр', hue: 240 },
};

// Brand mark
function BrandMark() {
  return (
    <div className="brand">
      <div className="brand-mark">
        <svg viewBox="0 0 16 16" width="18" height="18" fill="none">
          <path d="M3.5 11.5 8 5l4.5 6.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div className="brand-name">Elevate</div>
    </div>
  );
}

Object.assign(window, { Icon, Avatar, PEOPLE, BrandMark });

// ============== SHARED UI COMPONENTS ==============

function KPI({ label, value, suffix, trend, sub, spark, icon, color = 'accent' }) {
  return (
    <div className="kpi">
      <div className="kpi-label">
        {icon && <span className={"kpi-icon " + color}>{icon}</span>}
        {label}
      </div>
      <div className="kpi-value">
        {value}{suffix && <small>{suffix}</small>}
        {trend != null && (
          <span className={"trend " + (typeof trend === 'string' ? (trend.startsWith('+') ? 'up' : trend.startsWith('−') || trend.startsWith('-') ? 'down' : 'flat') : trend > 0 ? 'up' : trend < 0 ? 'down' : 'flat')}>
            {typeof trend === 'string' ? trend : (trend > 0 ? '+' : '') + trend + '%'}
          </span>
        )}
      </div>
      {sub && <div className="kpi-sub">{sub}</div>}
      {spark && (
        <svg className="kpi-mini-spark" viewBox="0 0 100 40" preserveAspectRatio="none">
          <polyline
            points={spark.map((v, i) => `${(i / (spark.length - 1)) * 100},${40 - (v / Math.max(...spark)) * 36}`).join(' ')}
            fill="none"
            stroke={`var(--${color === 'accent' ? 'accent' : color})`}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}

function EmptyState({ icon, title, sub, action }) {
  return (
    <div className="empty">
      <div className="empty-icon">{icon || <Icon.Search />}</div>
      <div className="empty-title">{title}</div>
      <div className="empty-sub">{sub}</div>
      {action && <div style={{ marginTop: 16 }}>{action}</div>}
    </div>
  );
}

function Segmented({ value, onChange, options }) {
  return (
    <div className="segmented">
      {options.map(opt => (
        <button
          key={opt.value}
          className={value === opt.value ? 'on' : ''}
          onClick={() => onChange(opt.value)}
        >
          {opt.icon}
          {opt.label}
        </button>
      ))}
    </div>
  );
}

// Smooth animated sparkline used in employee cards
function Sparkline({ data, color, height = 40, fill = true, animate = true }) {
  const w = 320, h = height;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const norm = (v) => h - 4 - ((v - min) / (max - min || 1)) * (h - 12);
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${norm(v)}`).join(' ');
  const fillPoints = `${points} ${w},${h} 0,${h}`;
  const id = 'sparkfill-' + color.replace(/[^a-z0-9]/gi, '');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="spark" preserveAspectRatio="none" style={{ width: '100%', height, display: 'block' }}>
      {fill && (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.22"/>
            <stop offset="1" stopColor={color} stopOpacity="0"/>
          </linearGradient>
        </defs>
      )}
      {fill && <polygon points={fillPoints} fill={`url(#${id})`}/>}
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      {animate && (
        <circle r="3" fill="#fff" stroke={color} strokeWidth="2">
          <animateMotion dur="3s" repeatCount="indefinite" path={`M${points.split(' ').join(' L')}`}/>
        </circle>
      )}
    </svg>
  );
}

// Mood meter — gradient bar 0..1 with marker
function MoodMeter({ value, label = 'Настроение клиента' }) {
  // value 0 = негатив, 0.5 = нейтрально, 1 = позитив
  const pct = Math.max(0, Math.min(1, value)) * 100;
  const mood = value < 0.35 ? { t: 'Раздражён', c: 'var(--error)' }
    : value < 0.55 ? { t: 'Сомневается', c: 'var(--warning)' }
    : value < 0.78 ? { t: 'Заинтересован', c: 'var(--accent)' }
    : { t: 'Готов', c: 'var(--success)' };
  return (
    <div className="mood">
      <div className="mood-head">
        <span className="mood-label">{label}</span>
        <span className="mood-current" style={{ color: mood.c }}>{mood.t}</span>
      </div>
      <div className="mood-bar">
        <div className="mood-grad"/>
        <div className="mood-marker" style={{ left: pct + '%' }}>
          <span className="mood-dot" style={{ background: mood.c, boxShadow: `0 0 0 4px ${mood.c}26` }}/>
        </div>
      </div>
      <div className="mood-scale">
        <span>−</span><span>0</span><span>+</span>
      </div>
    </div>
  );
}

// Score chip for per-message analysis
function ScoreChip({ kind, text }) {
  const cfg = {
    good: { c: 'var(--success-strong)', bg: 'var(--success-soft)', i: <Icon.Plus /> },
    bad: { c: 'var(--error)', bg: 'var(--error-soft)', i: <Icon.Minus /> },
    neutral: { c: 'var(--text-2)', bg: 'var(--surface-2)', i: <Icon.Sparkle /> },
  }[kind] || {};
  return (
    <span className="score-chip" style={{ background: cfg.bg, color: cfg.c }}>
      {cfg.i} {text}
    </span>
  );
}

// Toast host with API (already added earlier)
(function setupToasts() {
  if (window.toast) return;
  let listeners = [];
  window.toast = (msg, kind = 'info') => {
    listeners.forEach(fn => fn({ msg, kind, id: Math.random().toString(36).slice(2) }));
  };
  window.onToast = (fn) => {
    listeners.push(fn);
    return () => { listeners = listeners.filter(x => x !== fn); };
  };
})();

function ToastHost() {
  const [items, setItems] = React.useState([]);
  React.useEffect(() => {
    return window.onToast(t => {
      setItems(prev => [...prev, t]);
      setTimeout(() => setItems(prev => prev.filter(x => x.id !== t.id)), 3200);
    });
  }, []);
  return (
    <div className="toast-host">
      {items.map(t => (
        <div key={t.id} className={"toast toast-" + t.kind}>
          {t.kind === 'success' && <Icon.Check />}
          {t.kind === 'info' && <Icon.Sparkle />}
          {t.kind === 'warn' && <Icon.AlertCircle />}
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { KPI, EmptyState, Segmented, Sparkline, MoodMeter, ScoreChip, ToastHost });
