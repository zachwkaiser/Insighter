import { findQuote, formatPrice, type Quote } from "./quotes.ts"

export const CALL_FILTERS = ["All", "Buy", "Hold", "Avoid"]
export const RISK_PROFILES = ["Conservative", "Moderate", "Aggressive"]
export const RANGES = ["1D", "1W", "1M", "6M", "1Y"]
export const STATS = ["Market cap", "P/E ratio", "52-week range", "Dividend yield", "Next earnings", "Avg. volume", "Day change"]
export const WATCH_VIEWS = ["Cards", "List"]
export const NAV = [
  { to: "/dashboard", label: "Today", end: true },
  { to: "/dashboard/markets", label: "Markets", end: false },
  { to: "/dashboard/portfolio", label: "Portfolio", end: false },
]

const FOOTER = [
  ["SPY", "S&P 500"],
  ["DIA", "Dow"],
  ["QQQ", "Nasdaq"],
] as const

export function callEmpty(filter: string) {
  if (filter === "All") return "Calls will show up here once analysis is ready."
  return `No ${filter} calls yet.`
}

export function portfolioEmpty(risk: string) {
  return `Holdings, allocation, and suggestions will show up here once a portfolio is connected. The ${risk.toLowerCase()} profile is selected.`
}

export function indexFooter(quotes: Quote[]) {
  return FOOTER.map(([symbol, label]) => {
    const quote = findQuote(quotes, symbol)
    const price = quote ? formatPrice(quote.price) : "—"
    return `${label} ${price}`
  }).join(" · ")
}

export function quoteStatus(loading: boolean, error: string, missing = "") {
  if (error) return error
  if (loading) return "Loading stocks..."
  return missing
}

export function askCopy(pathname: string) {
  const symbol = pathname.match(/\/(?:stock|call)\/([^/]+)/)?.[1]
  if (symbol) return { context: symbol, placeholder: `Ask about ${symbol}…` }
  if (pathname.endsWith("/portfolio")) return { context: "your portfolio", placeholder: "Ask about your portfolio…" }
  if (pathname.endsWith("/markets")) return { context: "the market", placeholder: "Ask about the market…" }
  return { context: "today's calls", placeholder: "Ask insighter…" }
}
