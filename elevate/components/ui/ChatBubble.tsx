interface ChatBubbleProps {
  role: 'user' | 'ai'
  content: string
}

export default function ChatBubble({ role, content }: ChatBubbleProps) {
  const isUser = role === 'user'
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-xs px-3 py-2 text-sm leading-relaxed ${
          isUser
            ? 'bg-indigo-600 text-white'
            : 'bg-white border border-slate-200 text-slate-800'
        }`}
        style={{
          borderRadius: isUser ? '12px 12px 4px 12px' : '12px 12px 12px 4px',
        }}
      >
        {content}
      </div>
    </div>
  )
}
