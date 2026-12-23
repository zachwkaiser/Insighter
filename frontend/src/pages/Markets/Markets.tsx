import { Segment } from "../../components/Segment.tsx"
import { INDEX_SYMBOLS, useMarkets } from "../../lib/markets.ts"
import { WATCH_VIEWS } from "../../lib/screen.ts"

export function Markets() {
  const markets = useMarkets()

  return (
    <section className="page">
      <header className="page-head">
        <p className="kicker">Markets</p>
        <h1>Markets</h1>
        <button className="ghost" aria-expanded={markets.editing} onClick={markets.toggleEditing}>
          {markets.editing ? "Done" : "Customize"}
        </button>
      </header>
      {markets.editing && (
        <aside className="card panel">
          <p className="muted">Choose which indexes show at the top.</p>
          <Segment label="Indexes" options={INDEX_SYMBOLS} pressed={markets.indexOn} onSelect={markets.toggleIndex} />
        </aside>
      )}
      {markets.status && <p className="empty">{markets.status}</p>}
      <ul className="index-grid">
        {markets.indexes.map(quote => (
          <li key={quote.symbol} className="card index-card">
            <p className="muted">{quote.name}</p>
            <p className="price-lg">{quote.price}</p>
          </li>
        ))}
      </ul>
      <header className="section-head">
        <p><strong>Watchlist</strong> <span className="muted">{markets.rows.length} stocks</span></p>
        <Segment label="Watchlist view" options={WATCH_VIEWS} pressed={markets.viewOn} onSelect={markets.setView} />
        <button className="solid" aria-expanded={markets.adding} onClick={markets.toggleAdding}>+ Add stock</button>
        {markets.adding && (
          <menu className="menu">
            {markets.toAdd.length === 0 && <p className="muted">Every tracked stock is already on your watchlist.</p>}
            {markets.toAdd.map(quote => (
              <button key={quote.symbol} className="hit hover-soft" onClick={() => markets.add(quote.symbol)}>
                <span>{quote.symbol}</span>
                <span>{quote.name}</span>
                <span>+</span>
              </button>
            ))}
          </menu>
        )}
      </header>
      {markets.rows.length === 0 && <p className="card empty">Your watchlist is empty. Use “+ Add stock” to track something.</p>}
      {markets.view === "Cards" && (
        <ul className="card-grid">
          {markets.rows.map(quote => (
            <li
              key={quote.symbol}
              className="card watch-card hover-lift"
              role="link"
              tabIndex={0}
              onClick={() => markets.open(quote.symbol)}
              onKeyDown={event => markets.onOpenKey(event, quote.symbol)}
            >
              <span className="ticker">{quote.symbol}</span>
              <button className="icon-button hover-icon" aria-label={`Remove ${quote.symbol}`} onClick={event => markets.remove(event, quote.symbol)}>×</button>
              <p className="muted">{quote.name}</p>
              <p className="price-lg">{quote.price}</p>
            </li>
          ))}
        </ul>
      )}
      {markets.view === "List" && markets.rows.length > 0 && (
        <table className="card quotes">
          <thead>
            <tr>
              <th><button type="button" onClick={() => markets.sortBy("symbol")}>Ticker</button></th>
              <th>Name</th>
              <th className="right"><button type="button" onClick={() => markets.sortBy("price")}>Price</button></th>
            </tr>
          </thead>
          <tbody>
            {markets.rows.map(quote => (
              <tr key={quote.symbol} className="hover-row" onClick={() => markets.open(quote.symbol)}>
                <td className="ticker">{quote.symbol}</td>
                <td>{quote.name}</td>
                <td className="right">{quote.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
