import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { presentQuote, stockPath, type Quote } from "./quotes.ts"
import { useQuotes } from "./quotes-context.tsx"
import { quoteStatus } from "./screen.ts"

export const INDEX_SYMBOLS = ["SPY", "DIA", "QQQ"]

function byField(key: "symbol" | "price", direction: number) {
  return (a: Quote, b: Quote) => {
    if (a[key] === b[key]) return 0
    return (a[key] > b[key] ? 1 : -1) * direction
  }
}

export function useMarkets() {
  const { quotes, loading, error } = useQuotes()
  const navigate = useNavigate()
  const [shown, setShown] = useState<string[]>([...INDEX_SYMBOLS])
  const [editing, setEditing] = useState(false)
  const [view, setView] = useState("Cards")
  const [watch, setWatch] = useState<string[] | null>(null)
  const [adding, setAdding] = useState(false)
  const [sort, setSort] = useState<"symbol" | "price">("symbol")
  const [direction, setDirection] = useState(1)

  const stocks = quotes.filter(quote => !INDEX_SYMBOLS.includes(quote.symbol))
  const watching = watch ?? stocks.map(quote => quote.symbol)
  const rows = watching
    .flatMap(symbol => {
      const quote = stocks.find(item => item.symbol === symbol)
      return quote ? [quote] : []
    })
    .sort(byField(sort, direction))
    .map(presentQuote)

  function toggleIndex(symbol: string) {
    setShown(current => {
      const next = current.includes(symbol) ? current.filter(item => item !== symbol) : [...current, symbol]
      return next.length ? next : current
    })
  }

  function sortBy(key: "symbol" | "price") {
    setDirection(current => sort === key ? -current : 1)
    setSort(key)
  }

  function add(symbol: string) {
    setWatch([...watching, symbol])
    setAdding(false)
  }

  function remove(event: { stopPropagation(): void }, symbol: string) {
    event.stopPropagation()
    setWatch(watching.filter(item => item !== symbol))
  }

  function open(symbol: string) {
    navigate(stockPath(symbol))
  }

  return {
    indexes: INDEX_SYMBOLS
      .filter(symbol => shown.includes(symbol))
      .flatMap(symbol => {
        const quote = quotes.find(item => item.symbol === symbol)
        return quote ? [presentQuote(quote)] : []
      }),
    rows,
    toAdd: stocks.filter(quote => !watching.includes(quote.symbol)).map(presentQuote),
    editing,
    toggleEditing: () => setEditing(open => !open),
    view,
    setView,
    viewOn: (name: string) => name === view,
    adding,
    toggleAdding: () => setAdding(open => !open),
    indexOn: (symbol: string) => shown.includes(symbol),
    toggleIndex,
    sortBy,
    add,
    remove,
    open,
    onOpenKey: (event: { key: string }, symbol: string) => {
      if (event.key === "Enter") open(symbol)
    },
    status: quoteStatus(loading, error),
  }
}
