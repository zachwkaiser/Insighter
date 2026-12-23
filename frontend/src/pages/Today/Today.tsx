import { Segment } from "../../components/Segment.tsx"
import { useChoice } from "../../lib/choice.ts"
import { useQuotes } from "../../lib/quotes-context.tsx"
import { CALL_FILTERS, callEmpty, indexFooter } from "../../lib/screen.ts"

export function Today() {
  const { quotes } = useQuotes()
  const filter = useChoice("All")

  return (
    <section className="page narrow">
      <header className="page-head">
        <p className="kicker">Today</p>
        <h1>No calls yet.</h1>
        <Segment label="Call filter" options={CALL_FILTERS} pressed={filter.pressed} onSelect={filter.select} />
      </header>
      <p className="empty">{callEmpty(filter.value)}</p>
      <footer className="page-foot kicker">{indexFooter(quotes)}</footer>
    </section>
  )
}
