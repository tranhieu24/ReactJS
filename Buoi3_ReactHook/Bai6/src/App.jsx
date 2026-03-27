import { useReducer, useEffect } from "react"

const initialState = {
  status: "idle",
  data: [],
  error: null
}

function reducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, status: "loading" }
    case "FETCH_SUCCESS":
      return { status: "success", data: action.payload, error: null }
    case "FETCH_ERROR":
      return { status: "error", data: [], error: action.error }
    default:
      return state
  }
}

export default function Users() {
  const [state, dispatch] = useReducer(reducer, initialState)

  const fetchUsers = () => {
    dispatch({ type: "FETCH_START" })

    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => dispatch({ type: "FETCH_SUCCESS", payload: data }))
      .catch(() => dispatch({ type: "FETCH_ERROR", error: "Error" }))
  }

  useEffect(fetchUsers, [])

  if (state.status === "loading") return <p>Loading...</p>
  if (state.status === "error") return <button onClick={fetchUsers}>Retry</button>

  return state.data.map(u => <div key={u.id}>{u.name}</div>)
}