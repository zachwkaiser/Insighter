import { Link } from "react-router-dom"
import { Segment } from "../../components/Segment.tsx"
import { useQuotePage } from "../../lib/page.ts"
import { RANGES, STATS } from "../../lib/screen.ts"

export function Stock() {
  const page = useQuotePage()

  return (
    <section className="page stock">
      <Link className="back" to="/dashboard/markets">‹ Back</Link>
      {page.status && <p className="empty">{page.status}</p>}
      {page.price && (
        <>
          <header className="page-head">
            <p className="symbol">{page.label} <span className="muted">{page.name}</span></p>
            <p className="price-lg">{page.price}</p>
          </header>
          <article className="card chart">
            <header className="split">
              <span className="muted">No price history yet · {page.range.value}</span>
              <Segment label="Range" className="ranges" options={RANGES} pressed={page.range.pressed} onSelect={page.range.select} />
            </header>
            <p className="chart-blank" />
          </article>
          <article className="card">
            {STATS.map(label => (
              <p key={label} className="stat"><span>{label}</span><span>—</span></p>
            ))}
          </article>
          <article className="take">
            <p className="take-label">✦ insighter's take</p>
            <p>No call yet for {page.label}.</p>
          </article>
          <article>
            <p className="muted">Latest news</p>
            <p className="empty">No articles yet.</p>
          </article>
        </>
      )}
    </section>
  )
}
