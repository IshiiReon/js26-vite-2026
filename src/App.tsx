import { useState } from "react"
import "./App.css"

function sample() {
  const message = "Hello"
  console.log(message)
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>JS26 Vite</h1>
      <button onClick={() => setCount(count + 1)}>Count up</button>
      <p>Count: {count}</p>
      <h2>React楽しいな</h2>
    </>
  )
}

export default App
