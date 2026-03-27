import { useState, useMemo } from "react"

const products = Array.from({ length: 2000 }, (_, i) => ({
  id: i,
  name: "Product " + i,
  price: Math.floor(Math.random() * 1000)
}))

export default function ProductFilter() {
  const [keyword, setKeyword] = useState("")
  const [min, setMin] = useState(0)
  const [max, setMax] = useState(1000)

  console.time("filter")

  const filtered = useMemo(() => {
    return products.filter(p =>
      p.name.toLowerCase().includes(keyword.toLowerCase()) &&
      p.price >= min &&
      p.price <= max
    )
  }, [keyword, min, max])

  console.timeEnd("filter")

  const total = useMemo(() => {
    return filtered.reduce((sum, p) => sum + p.price, 0)
  }, [filtered])

  return (
    <div>
      <input placeholder="Search" onChange={e => setKeyword(e.target.value)} />
      <input type="number" onChange={e => setMin(+e.target.value)} />
      <input type="number" onChange={e => setMax(+e.target.value)} />

      <h3>Total: {total}</h3>

      {filtered.slice(0, 10).map(p => (
        <div key={p.id}>{p.name} - {p.price}</div>
      ))}
    </div>
  )
}