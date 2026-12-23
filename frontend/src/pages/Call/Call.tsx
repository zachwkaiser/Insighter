import { Link } from "react-router-dom"
import { useQuotePage } from "../../lib/page.ts"

export function Call() {
  const page = useQuotePage()

  return (
    <section className="page">
      <Link className="back" to="/dashboard">‹ Today's calls</Link>
      <header className="page-head">
        <p className="symbol">{page.label} <span className="muted">{page.name}</span></p>
        {page.price && <p className="price-lg">{page.price}</p>}
      </header>
      <p className="empty">No call yet for {page.label}.</p>
    </section>
  )
}
