import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { presentQuote, stockPath, type Quote } from "./quotes.ts"
import { useQuotes } from "./quotes-context.tsx"

export function matchQuotes(quotes: Quote[], query: string) {
  const text = query.trim().toLowerCase()
  const matches = text
    ? quotes.filter(quote => quote.symbol.toLowerCase().startsWith(text) || quote.name.toLowerCase().includes(text))
    : quotes
  return matches.slice(0, 7).map(presentQuote)
}

export function useSearch() {
  const { quotes } = useQuotes()
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const results = useMemo(() => matchQuotes(quotes, query), [quotes, query])

  function openStock(symbol: string) {
    setQuery("")
    setOpen(false)
    navigate(stockPath(symbol))
  }

  return {
    query,
    open,
    results,
    onQuery: (event: { target: { value: string } }) => setQuery(event.target.value),
    show: () => setOpen(true),
    hide: () => setOpen(false),
    onKeyDown: (event: { key: string }) => {
      if (event.key === "Enter" && results[0]) openStock(results[0].symbol)
    },
    pick: (event: { preventDefault(): void }, symbol: string) => {
      event.preventDefault()
      openStock(symbol)
    },
  }
}
