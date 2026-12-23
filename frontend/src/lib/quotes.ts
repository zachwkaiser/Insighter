export type Quote = {
  symbol: string
  name: string
  price: number
}

const STOCKS_URL = "http://localhost:8000/stocks"

export async function fetchQuotes(): Promise<Quote[]> {
  const response = await fetch(STOCKS_URL)
  if (!response.ok) throw new Error("Could not load stocks.")
  return response.json()
}

export function formatPrice(price: number) {
  return price.toLocaleString("en-US", { style: "currency", currency: "USD" })
}

export function findQuote(quotes: Quote[], symbol: string) {
  return quotes.find(quote => quote.symbol === symbol.toUpperCase())
}

export function presentQuote(quote: Quote) {
  return { symbol: quote.symbol, name: quote.name, price: formatPrice(quote.price) }
}

export function stockPath(symbol: string) {
  return `/dashboard/stock/${symbol}`
}
