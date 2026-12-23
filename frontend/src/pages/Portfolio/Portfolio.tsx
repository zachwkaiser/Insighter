import { Segment } from "../../components/Segment.tsx"
import { useChoice } from "../../lib/choice.ts"
import { portfolioEmpty, RISK_PROFILES } from "../../lib/screen.ts"

export function Portfolio() {
  const risk = useChoice("Moderate")

  return (
    <section className="page">
      <header className="page-head">
        <p className="kicker">Your portfolio</p>
        <h1>—</h1>
        <p className="muted">No holdings yet.</p>
        <p className="kicker aside">Risk profile</p>
        <Segment label="Risk profile" options={RISK_PROFILES} pressed={risk.pressed} onSelect={risk.select} />
      </header>
      <p className="empty">{portfolioEmpty(risk.value)}</p>
    </section>
  )
}
