import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { askCopy } from "./screen.ts"

type Message = { id: number; from: "user" | "insighter"; text: string }

const NO_ANALYSIS = "No analysis is available yet."

export function useAsk() {
  const { pathname } = useLocation()
  const [text, setText] = useState("")
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const copy = askCopy(pathname)

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  function send() {
    const question = text.trim()
    if (!question) return
    setText("")
    setOpen(true)
    setMessages(current => [
      ...current,
      { id: current.length, from: "user", text: question },
      { id: current.length + 1, from: "insighter", text: NO_ANALYSIS },
    ])
  }

  return {
    ...copy,
    text,
    open,
    hidden,
    messages,
    hasMessages: messages.length > 0,
    onText: (event: { target: { value: string } }) => setText(event.target.value),
    submit: (event: { preventDefault(): void }) => {
      event.preventDefault()
      send()
    },
    minimize: () => setOpen(false),
    maximize: () => setOpen(true),
    hideBar: () => setHidden(true),
    showBar: () => setHidden(false),
  }
}
