"use client"

import "@21st-sdk/react/styles.css"
import { AgentChat, createAgentChat } from "@21st-sdk/nextjs"
import { useChat } from "@ai-sdk/react"
import { useTranslations } from "next-intl"
import theme from "@/app/theme.json"

const chat = createAgentChat({
  agent: "my-agent",
  tokenUrl: "/api/an-token",
})

export default function PracticePage() {
  const t = useTranslations("practice")
  const { messages, sendMessage, status, stop, error } = useChat({ chat })

  return (
    <div className="flex flex-col h-screen bg-white">
      <div className="px-6 py-4 border-b border-slate-200 bg-white flex-shrink-0">
        <h1 className="text-xl font-semibold text-slate-900">{t("title")}</h1>
        <p className="text-slate-500 text-sm mt-0.5">{t("subtitle")}</p>
      </div>

      <div className="flex-1 min-h-0">
        <AgentChat
          messages={messages}
          onSend={(msg) => sendMessage({ text: msg.content })}
          status={status}
          onStop={stop}
          error={error ?? undefined}
          theme={theme}
        />
      </div>
    </div>
  )
}
