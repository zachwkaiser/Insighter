import { useSearch } from "../lib/search.ts"

export function Search() {
  const search = useSearch()

  return (
    <search className="search">
      <label className="search-field">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.5 10.5 13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          value={search.query}
          placeholder="Search any stock"
          onChange={search.onQuery}
          onFocus={search.show}
          onBlur={search.hide}
          onKeyDown={search.onKeyDown}
        />
      </label>
      {search.open && (
        <menu className="menu">
          {search.results.length === 0 && <p className="muted">No matches</p>}
          {search.results.map(quote => (
            <button key={quote.symbol} className="hit hover-soft" onMouseDown={event => search.pick(event, quote.symbol)}>
              <span>{quote.symbol}</span>
              <span>{quote.name}</span>
              <span>{quote.price}</span>
            </button>
          ))}
        </menu>
      )}
    </search>
  )
}
