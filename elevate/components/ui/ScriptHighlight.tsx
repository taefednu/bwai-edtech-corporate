interface ScriptHighlightProps {
  text: string
  highlight?: string
}

export default function ScriptHighlight({ text, highlight }: ScriptHighlightProps) {
  if (!highlight) {
    return (
      <p className="text-sm font-mono text-slate-700 leading-relaxed bg-slate-50 px-4 py-3 rounded-xl">
        {text}
      </p>
    )
  }

  const idx = text.indexOf(highlight)
  if (idx === -1) {
    return (
      <p className="text-sm font-mono text-slate-700 leading-relaxed bg-slate-50 px-4 py-3 rounded-xl">
        {text}
      </p>
    )
  }

  const before = text.slice(0, idx)
  const after = text.slice(idx + highlight.length)

  return (
    <p className="text-sm font-mono text-slate-700 leading-relaxed bg-slate-50 px-4 py-3 rounded-xl">
      {before}
      <mark className="bg-red-100 text-red-700 px-0.5 rounded not-italic">{highlight}</mark>
      {after}
    </p>
  )
}
