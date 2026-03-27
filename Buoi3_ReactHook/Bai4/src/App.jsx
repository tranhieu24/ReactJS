import React, { useState, useCallback } from "react"

const TodoItem = React.memo(({ todo, onDelete }) => {
  console.log("render item", todo.id)

  return (
    <div>
      {todo.text}
      <button onClick={() => onDelete(todo.id)}>x</button>
    </div>
  )
})

export default function TodoApp() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState("")

  const addTodo = () => {
    if (!text.trim()) return
    setTodos(prev => [...prev, { id: Date.now(), text }])
    setText("")
  }

  const handleDelete = useCallback((id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }, [])

  return (
    <div>
      <input 
        value={text} 
        onChange={e => setText(e.target.value)} 
      />
      <button onClick={addTodo}>Add</button>

      {todos.map(t => (
        <TodoItem key={t.id} todo={t} onDelete={handleDelete} />
      ))}
    </div>
  )
}