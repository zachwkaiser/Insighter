import { NavLink, Outlet } from "react-router-dom"
import { QuotesProvider } from "../lib/quotes-context.tsx"
import { NAV } from "../lib/screen.ts"
import { Ask } from "./Ask.tsx"
import { Search } from "./Search.tsx"

export function Shell() {
  return (
    <QuotesProvider>
      <header className="topbar">
        <NavLink to="/dashboard" end className="brand">
          <span className="brand-mark" />
          insighter
        </NavLink>
        <Search />
        <nav className="main-nav" aria-label="Main">
          {NAV.map(link => (
            <NavLink key={link.to} to={link.to} end={link.end}>{link.label}</NavLink>
          ))}
        </nav>
      </header>
      <Outlet />
      <Ask />
    </QuotesProvider>
  )
}
