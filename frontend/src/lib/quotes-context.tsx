import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { fetchQuotes, type Quote } from "./quotes.ts"

type QuotesState = {
  quotes: Quote[]
  loading: boolean
  error: string
}

const QuotesContext = createContext<QuotesState>({ quotes: [], loading: true, error: "" })

export function QuotesProvider({ children }: { children: ReactNode }) {
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchQuotes()
      .then(setQuotes)
      .catch(() => setError("Could not load stocks."))
      .finally(() => setLoading(false))
  }, [])

  return <QuotesContext.Provider value={{ quotes, loading, error }}>{children}</QuotesContext.Provider>
}

export function useQuotes() {
  return useContext(QuotesContext)
}
