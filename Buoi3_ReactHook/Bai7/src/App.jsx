import { createContext, useContext, useState, useEffect } from "react"

const ThemeContext = createContext()

export default function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  )

  useEffect(() => {
    localStorage.setItem("theme", theme)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Layout />
    </ThemeContext.Provider>
  )
}

function Layout() {
  return <Card />
}

function Card() {
  const { theme } = useContext(ThemeContext)

  return (
    <div style={{
      height: "100vh",
      background: theme === "dark" ? "#333" : "#fff",
      color: theme === "dark" ? "#fff" : "#000"
    }}>
      <Button />
    </div>
  )
}

function Button() {
  const { setTheme } = useContext(ThemeContext)

  return (
    <button onClick={() =>
      setTheme(prev => prev === "light" ? "dark" : "light")
    }>
      Toggle Theme
    </button>
  )
}