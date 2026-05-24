"use client"

import { useEffect, useState, useRef } from "react"
import { useRouter, useParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { motion, AnimatePresence } from "framer-motion"
import { Plus_Jakarta_Sans } from "next/font/google"
import { mockEmployee, mockMistakes } from "@/lib/mock-data"

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "cyrillic-ext"],
  weight: ["500", "800"],
  display: "swap",
})

const sleep = (ms: number) => new Promise<void>((res) => setTimeout(res, ms))

const CHAR_MS = 45
const HOLD_MS = 2500
const FADE_MS = 400

export default function WelcomePage() {
  const router = useRouter()
  const params = useParams()
  const locale = params.locale as string
  const t = useTranslations("welcome")

  const [activePhrase, setActivePhrase] = useState<1 | 2 | 3 | null>(null)
  const [typed, setTyped] = useState(0)
  const [showButton, setShowButton] = useState(false)
  const [ready, setReady] = useState(false)
  const reducedMotion = useRef(false)

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const today = new Date().toISOString().split("T")[0]
    if (localStorage.getItem(`welcome_shown_${today}`)) {
      router.push(`/${locale}/employee/review`)
      return
    }
    setReady(true)

    const firstName = mockEmployee.name.split(" ")[0]
    const phrases = [
      t("greeting", { name: firstName }),
      t("subtitle", { count: mockMistakes.length }),
      t("cta"),
    ] as const

    if (reducedMotion.current) {
      setActivePhrase(3)
      setTyped(phrases[2].length)
      setShowButton(true)
      return
    }

    let mounted = true

    const run = async () => {
      // Phrase 1
      setActivePhrase(1)
      setTyped(0)
      for (let i = 1; i <= phrases[0].length; i++) {
        if (!mounted) return
        setTyped(i)
        await sleep(CHAR_MS)
      }
      await sleep(HOLD_MS)
      if (!mounted) return
      setActivePhrase(null)
      await sleep(FADE_MS)

      // Phrase 2
      if (!mounted) return
      setActivePhrase(2)
      setTyped(0)
      for (let i = 1; i <= phrases[1].length; i++) {
        if (!mounted) return
        setTyped(i)
        await sleep(CHAR_MS)
      }
      await sleep(HOLD_MS)
      if (!mounted) return
      setActivePhrase(null)
      await sleep(FADE_MS)

      // Phrase 3 — stays on screen
      if (!mounted) return
      setActivePhrase(3)
      setTyped(0)
      for (let i = 1; i <= phrases[2].length; i++) {
        if (!mounted) return
        setTyped(i)
        await sleep(CHAR_MS)
      }
      await sleep(800)
      if (!mounted) return
      setShowButton(true)
    }

    run()
    return () => {
      mounted = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleClick = () => {
    const today = new Date().toISOString().split("T")[0]
    localStorage.setItem(`welcome_shown_${today}`, "true")
    router.push(`/${locale}/employee/review`)
  }

  if (!ready) return null

  const firstName = mockEmployee.name.split(" ")[0]
  const phrases = [
    t("greeting", { name: firstName }),
    t("subtitle", { count: mockMistakes.length }),
    t("cta"),
  ] as const

  const textClass =
    "text-6xl md:text-8xl font-extrabold text-slate-900 text-center tracking-tight max-w-4xl px-6 leading-none"

  return (
    <div
      className={`min-h-screen w-full bg-[#FAFAFA] flex items-center justify-center ${jakarta.className}`}
    >
      <AnimatePresence mode="wait">
        {activePhrase === 1 && (
          <motion.p
            key="p1"
            className={textClass}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: FADE_MS / 1000 }}
          >
            {phrases[0].slice(0, typed)}
          </motion.p>
        )}

        {activePhrase === 2 && (
          <motion.p
            key="p2"
            className={textClass}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: FADE_MS / 1000 }}
          >
            {phrases[1].slice(0, typed)}
          </motion.p>
        )}

        {activePhrase === 3 && (
          <motion.div
            key="p3"
            className="flex flex-col items-center gap-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: FADE_MS / 1000 }}
          >
            <p className={textClass}>{phrases[2].slice(0, typed)}</p>

            <AnimatePresence>
              {showButton && (
                <motion.button
                  key="cta"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  onClick={handleClick}
                  className="px-10 py-4 text-lg font-medium text-white bg-[#4F46E5] hover:bg-[#4338CA] active:scale-[0.98] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
                  style={{ borderRadius: "12px" }}
                >
                  {t("button")}
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
