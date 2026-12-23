import { useParams } from "react-router-dom"
import { useChoice } from "./choice.ts"
import { findQuote, formatPrice } from "./quotes.ts"
import { useQuotes } from "./quotes-context.tsx"
import { quoteStatus } from "./screen.ts"

export function useQuotePage() {
  const { symbol = "" } = useParams()
  const { quotes, loading, error } = useQuotes()
  const range = useChoice("1Y")
  const quote = findQuote(quotes, symbol)
  const label = quote?.symbol ?? symbol.toUpperCase()
  const missing = !loading && !error && !quote ? `No stored quote for ${label}.` : ""

  return {
    label,
    name: quote?.name ?? "",
    price: quote ? formatPrice(quote.price) : "",
    range,
    status: quoteStatus(loading, error, missing),
  }
}
