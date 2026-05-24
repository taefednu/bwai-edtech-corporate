# ELEVATE — Technical Specification v1.0

## Контекст

MVP за 24 часа. Хакатон. Цель — рабочее демо которое показывает одну цепочку:
**Загрузка записи → Анализ ошибок → Урок → Практика с AI → Саммари**

Плюс дашборд руководителя.

Всё остальное — после хакатона.

---

## Стек

```
Frontend:   Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion
Backend:    Next.js 14 API Routes, TypeScript
Database:   Supabase (auth + db + storage)
AI:         Anthropic API — claude-sonnet-4-20250514
Speech:     Whisper API (openai) — транскрипция аудио
Deploy:     Vercel
i18n:       next-intl (ru + uz)
```

---

## Структура проекта

```
elevate/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx
│   │   ├── page.tsx                          # redirect → /employee или /manager
│   │   ├── employee/
│   │   │   ├── welcome/page.tsx              # Экран 1 — Приветствие
│   │   │   ├── review/page.tsx               # Экран 2 — Разбор ошибок
│   │   │   ├── practice/page.tsx             # Экран 3 — Практика с AI
│   │   │   ├── summary/page.tsx              # Экран 4 — Саммари
│   │   │   ├── history/page.tsx              # Экран 5 — История
│   │   │   └── dashboard/page.tsx            # Экран 6 — Личный дашборд
│   │   └── manager/
│   │       ├── dashboard/page.tsx            # Дашборд команды
│   │       └── employee/[id]/page.tsx        # Профиль сотрудника
│   └── api/
│       ├── analyze-recording/route.ts        # Whisper + Anthropic анализ
│       ├── generate-lesson/route.ts          # Генерация урока по ошибкам
│       ├── practice-chat/route.ts            # AI симулятор клиента
│       ├── generate-summary/route.ts         # Генерация саммари
│       └── upload-recording/route.ts         # Загрузка аудио в Supabase
├── components/
│   ├── ui/
│   │   ├── Card.tsx
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Avatar.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── ChatBubble.tsx
│   │   ├── ScriptHighlight.tsx
│   │   └── SignalDot.tsx
│   └── features/
│       ├── WelcomeScreen.tsx
│       ├── MistakeCard.tsx
│       ├── PracticeChat.tsx
│       ├── SummaryCard.tsx
│       ├── TeamDashboard.tsx
│       └── EmployeeProfile.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   └── server.ts
│   ├── anthropic.ts
│   ├── whisper.ts
│   └── mock-data.ts                          # Mock данные для демо
├── messages/
│   ├── ru.json
│   └── uz.json
├── types/
│   └── index.ts
└── middleware.ts                              # next-intl locale routing
```

---

## База данных — Supabase схема

### Таблица: users
```sql
create table users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text not null,
  role text not null check (role in ('employee', 'manager')),
  language text not null default 'ru' check (language in ('ru', 'uz')),
  streak integer default 0,
  manager_id uuid references users(id),
  created_at timestamptz default now()
);
```

### Таблица: recordings
```sql
create table recordings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) not null,
  transcript text,
  audio_url text,
  duration_seconds integer,
  created_at timestamptz default now()
);
```

### Таблица: mistakes
```sql
create table mistakes (
  id uuid primary key default gen_random_uuid(),
  recording_id uuid references recordings(id),
  user_id uuid references users(id) not null,
  type text not null,
  description text not null,
  moment_timestamp integer,
  script_fragment text,
  severity text check (severity in ('low', 'medium', 'high')),
  created_at timestamptz default now()
);
```

### Таблица: lessons
```sql
create table lessons (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) not null,
  mistake_id uuid references mistakes(id),
  world_best_practice text not null,
  bank_top_practice text not null,
  personal_note text not null,
  created_at timestamptz default now()
);
```

### Таблица: sessions
```sql
create table sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) not null,
  lesson_id uuid references lessons(id),
  skill_scores jsonb,
  summary text,
  daily_tip text,
  completed_at timestamptz,
  created_at timestamptz default now()
);
```

### Таблица: practice_messages
```sql
create table practice_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references sessions(id) not null,
  role text not null check (role in ('ai_client', 'employee')),
  content text not null,
  created_at timestamptz default now()
);
```

---

## API Routes — контракты

### POST /api/upload-recording
```typescript
// Request
FormData: { audio: File, userId: string }

// Response
{
  recordingId: string,
  audioUrl: string
}

// Errors
400 — no audio file
500 — upload failed
```

### POST /api/analyze-recording
```typescript
// Request
{ recordingId: string, userId: string }

// Steps
1. Fetch audio from Supabase storage
2. Send to Whisper API → get transcript
3. Save transcript to recordings table
4. Send transcript to Anthropic with system prompt
5. Parse exactly 3 mistakes from response
6. Save mistakes to mistakes table

// Response
{
  mistakes: [
    {
      id: string,
      type: string,           // 'objection_handling' | 'closing' | 'rapport' | 'product_knowledge'
      description: string,    // что пошло не так
      scriptFragment: string, // кусок скрипта где ошибка
      momentTimestamp: number // секунда в записи
    }
  ]
}

// Errors
404 — recording not found
502 — Whisper or Anthropic failed
500 — parse failed
```

### POST /api/generate-lesson
```typescript
// Request
{ mistakeId: string, userId: string, language: 'ru' | 'uz' }

// Steps
1. Fetch mistake from mistakes table
2. Send to Anthropic with 3-layer prompt (world + bank + personal)
3. Save lesson to lessons table

// Response
{
  lessonId: string,
  worldBestPractice: string,
  bankTopPractice: string,
  personalNote: string
}

// Errors
404 — mistake not found
502 — Anthropic failed
```

### POST /api/practice-chat
```typescript
// Request
{
  sessionId: string,
  message: string,
  mistakeContext: string,
  language: 'ru' | 'uz',
  history: { role: 'ai_client' | 'employee', content: string }[]
}

// Steps
1. Build conversation history
2. Send to Anthropic — AI plays difficult client
3. Save both messages to practice_messages table
4. Return AI response

// Response
{
  response: string,
  isResolved: boolean   // AI решил что сотрудник справился
}

// Errors
404 — session not found
502 — Anthropic failed
```

### POST /api/generate-summary
```typescript
// Request
{ sessionId: string, userId: string, language: 'ru' | 'uz' }

// Steps
1. Fetch all practice_messages for session
2. Send to Anthropic for analysis
3. Update session with scores and summary

// Response
{
  skillScores: {
    objectionHandling: number,  // 0-100
    rapport: number,
    closing: number
  },
  summary: string,
  dailyTip: string,
  improvement: string   // что улучшилось vs вчера
}

// Errors
404 — session not found
502 — Anthropic failed
```

---

## Anthropic промпты

### Анализ записи (analyze-recording)
```
System: Ты аналитик качества продаж в банке. Анализируй только паттерны речи сотрудника, игнорируй персональные данные клиента. Отвечай строго в JSON.

User: Вот транскрипт разговора сотрудника с клиентом:
[TRANSCRIPT]

Найди ровно 3 ошибки сотрудника которые стоили продажи. Верни JSON:
{
  "mistakes": [
    {
      "type": "objection_handling|closing|rapport|product_knowledge",
      "description": "что именно пошло не так (1-2 предложения)",
      "scriptFragment": "точная цитата из транскрипта где ошибка",
      "momentTimestamp": секунда_в_записи
    }
  ]
}
```

### Генерация урока (generate-lesson)
```
System: Ты тренер по продажам в банке. Создаёшь персональный микро-урок. Отвечай строго в JSON. Язык: [LANGUAGE].

User: Сотрудник допустил ошибку:
Тип: [MISTAKE_TYPE]
Описание: [MISTAKE_DESCRIPTION]
Скрипт: [SCRIPT_FRAGMENT]

Создай урок из трёх слоёв. Верни JSON:
{
  "worldBestPractice": "техника из мировой практики продаж которая решает эту проблему (3-4 предложения)",
  "bankTopPractice": "как это делают лучшие продавцы банка (конкретный пример диалога)",
  "personalNote": "персональный совет именно для этой ошибки этого сотрудника (1-2 предложения)"
}
```

### AI симулятор клиента (practice-chat)
```
System: Ты играешь роль сложного клиента банка. Воспроизводи именно ту ситуацию где сотрудник провалился. Возражай, давай, сомневайся. Не облегчай задачу. Если сотрудник ответил правильно — признай это и завершай разговор с isResolved: true. Язык: [LANGUAGE]. Отвечай строго в JSON.

Контекст ошибки: [MISTAKE_CONTEXT]

История разговора: [HISTORY]

Верни JSON:
{
  "response": "реплика клиента",
  "isResolved": false
}
```

### Генерация саммари (generate-summary)
```
System: Ты коуч по продажам. Оцениваешь практику сотрудника. Будь поддерживающим — показывай рост, не провал. Язык: [LANGUAGE]. Отвечай строго в JSON.

User: Вот разговор сотрудника с AI-клиентом:
[PRACTICE_MESSAGES]

Верни JSON:
{
  "skillScores": {
    "objectionHandling": 0-100,
    "rapport": 0-100,
    "closing": 0-100
  },
  "summary": "краткий разбор практики (2-3 предложения)",
  "dailyTip": "один конкретный совет на сегодняшний рабочий день",
  "improvement": "что улучшилось по сравнению с вчера (позитивно)"
}
```

---

## Mock данные для демо

```typescript
// lib/mock-data.ts

export const mockEmployee = {
  id: 'mock-employee-1',
  name: 'Дилноза Юсупова',
  role: 'employee',
  language: 'ru',
  streak: 7
}

export const mockManager = {
  id: 'mock-manager-1',
  name: 'Бахтиёр Каримов',
  role: 'manager',
  language: 'ru'
}

export const mockMistakes = [
  {
    id: 'mistake-1',
    type: 'objection_handling',
    description: 'Клиент сказал "у меня уже есть карта Humo" — ты не предложила альтернативу и не объяснила преимущества нашей карты',
    scriptFragment: 'Клиент: У меня уже есть карта Humo. Сотрудник: Ну тогда ладно, понятно...',
    severity: 'high'
  },
  {
    id: 'mistake-2',
    type: 'closing',
    description: 'Клиент был готов к покупке, но ты не закрыла сделку — не предложила оформить прямо сейчас',
    scriptFragment: 'Клиент: Звучит интересно, надо подумать. Сотрудник: Конечно, думайте...',
    severity: 'high'
  },
  {
    id: 'mistake-3',
    type: 'rapport',
    description: 'В начале разговора не выявила потребность клиента — сразу начала предлагать продукт',
    scriptFragment: 'Сотрудник: Добрый день! Хотите оформить кредитную карту?',
    severity: 'medium'
  }
]

export const mockTeam = [
  { id: '1', name: 'Дилноза Юсупова', signal: 'growing', progress: 78 },
  { id: '2', name: 'Санжар Рахимов', signal: 'stagnating', progress: 45 },
  { id: '3', name: 'Малика Исмоилова', signal: 'growing', progress: 92 },
  { id: '4', name: 'Отабек Мирзаев', signal: 'needs_attention', progress: 31 },
  { id: '5', name: 'Зарина Хасанова', signal: 'growing', progress: 65 }
]
```

---

## i18n — структура переводов

### messages/ru.json
```json
{
  "welcome": {
    "greeting": "Ассалому алайкум, {name}.",
    "subtitle": "Вчера было {count} момента которые стоили вам сделки.",
    "cta": "Разберём?",
    "button": "Начать разбор"
  },
  "review": {
    "title": "Разбор ошибок",
    "mistake": "Ошибка",
    "what_went_wrong": "Что пошло не так",
    "how_tops_do_it": "Как делают топ-сотрудники",
    "world_practice": "Мировая практика",
    "start_practice": "Перейти к практике",
    "ask_ai": "Спросить AI"
  },
  "practice": {
    "title": "Практика",
    "subtitle": "AI воспроизводит ситуацию где вы потеряли клиента",
    "placeholder": "Ваш ответ...",
    "send": "Отправить",
    "resolved": "Отлично! Вы справились с ситуацией"
  },
  "summary": {
    "title": "Результаты",
    "skills": {
      "objectionHandling": "Работа с возражениями",
      "rapport": "Установление контакта",
      "closing": "Закрытие сделки"
    },
    "improvement": "Что улучшилось",
    "daily_tip": "Совет на сегодня",
    "done": "Готово к работе"
  },
  "manager": {
    "dashboard": "Команда",
    "signals": {
      "growing": "Растёт",
      "stagnating": "Стагнирует",
      "needs_attention": "Нужен разговор"
    }
  },
  "nav": {
    "review": "Разбор",
    "practice": "Практика",
    "history": "История",
    "dashboard": "Дашборд",
    "settings": "Настройки"
  }
}
```

### messages/uz.json
```json
{
  "welcome": {
    "greeting": "Assalomu alaykum, {name}.",
    "subtitle": "Kecha {count} ta xato yuz berdi.",
    "cta": "Ko'rib chiqamizmi?",
    "button": "Tahlilni boshlash"
  },
  "review": {
    "title": "Xatolarni tahlil qilish",
    "mistake": "Xato",
    "what_went_wrong": "Nima noto'g'ri bo'ldi",
    "how_tops_do_it": "Top xodimlar qanday qiladi",
    "world_practice": "Jahon amaliyoti",
    "start_practice": "Mashqga o'tish",
    "ask_ai": "AI dan so'rash"
  },
  "practice": {
    "title": "Mashq",
    "subtitle": "AI mijoz rad etgan vaziyatni takrorlaydi",
    "placeholder": "Javobingiz...",
    "send": "Yuborish",
    "resolved": "Ajoyib! Siz vaziyatni hal qildingiz"
  },
  "summary": {
    "title": "Natijalar",
    "skills": {
      "objectionHandling": "E'tirozlar bilan ishlash",
      "rapport": "Aloqa o'rnatish",
      "closing": "Bitimni yopish"
    },
    "improvement": "Nima yaxshilandi",
    "daily_tip": "Bugungi maslahat",
    "done": "Ishga tayyor"
  },
  "manager": {
    "dashboard": "Jamoa",
    "signals": {
      "growing": "O'smoqda",
      "stagnating": "Stagnatsiya",
      "needs_attention": "Suhbat kerak"
    }
  },
  "nav": {
    "review": "Tahlil",
    "practice": "Mashq",
    "history": "Tarix",
    "dashboard": "Boshqaruv paneli",
    "settings": "Sozlamalar"
  }
}
```

---

## Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Anthropic
ANTHROPIC_API_KEY=

# OpenAI (Whisper)
OPENAI_API_KEY=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Demo Flow — что показываем жюри

```
1. Открываем /employee/welcome
   → Приветствие "Ассалому алайкум, Дилноза"
   → Кнопка "Начать разбор"

2. /employee/review
   → Три карточки с ошибками (mock данные)
   → Раскрываем первую: скрипт с подсветкой + урок из 3 слоёв
   → Сайдбар чат с AI для вопросов

3. /employee/practice
   → Аватар AI-клиента
   → Чат: клиент возражает "У меня уже есть карта Humo"
   → Сотрудник отвечает
   → AI реагирует как живой клиент
   → 3-4 реплики → "Вы справились"

4. /employee/summary
   → Три навыка с оценками
   → "Работа с возражениями выросла на 12%"
   → Один совет на день

5. /manager/dashboard
   → 5 карточек команды
   → Сигналы: зелёный / жёлтый / красный
   → Клик на Санжара → профиль с графиком
```

---

## Правила для агентов

**Фронтенд агент:**
- Всегда использует компоненты из /components/ui/
- Все строки через next-intl, никакого хардкода текста
- Mock данные из /lib/mock-data.ts — не создаёт свои
- Framer Motion на каждом экране — минимум entrance animation
- Tailwind только с дизайн-системой — никаких произвольных цветов

**Бэкенд агент:**
- Каждый API route — отдельный файл
- Всегда обрабатывает все error states из контракта
- Anthropic промпты берёт из этого документа — не изобретает свои
- Никогда не хранит персональные данные клиента банка
- Всегда возвращает строгий JSON без markdown обёртки

**Оба агента:**
- Читают этот документ и product doc перед каждой задачей
- Один промпт = одна задача
- Если задача требует изменения контракта — сначала обсуждают с командой
