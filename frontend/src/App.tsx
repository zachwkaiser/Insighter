import { Route, Routes } from "react-router-dom"
import { Shell } from "./components/Shell.tsx"
import { Call } from "./pages/Call/Call.tsx"
import { Login } from "./pages/Login/Login.tsx"
import { Markets } from "./pages/Markets/Markets.tsx"
import { Portfolio } from "./pages/Portfolio/Portfolio.tsx"
import { SignUp } from "./pages/Signup/SignUp.tsx"
import { Stock } from "./pages/Stock/Stock.tsx"
import { Today } from "./pages/Today/Today.tsx"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/dashboard" element={<Shell />}>
        <Route index element={<Today />} />
        <Route path="markets" element={<Markets />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="stock/:symbol" element={<Stock />} />
        <Route path="call/:symbol" element={<Call />} />
      </Route>
    </Routes>
  )
}

export default App
