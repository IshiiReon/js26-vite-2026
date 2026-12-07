import { useState } from "react"
import "./App.css"
import { SampleButton } from "./components/SampleButton"

function sample() {
  const message = "Hello"
  console.log(message)
}

function App() {
  const [count, setCount] = useState(0)

  // JSX: js のコードの中にHTMLみたいなのを書ける
  return (
    <>
      <h1>JS26 Vite</h1>
      <button onClick={() => setCount(count + 1)}>Count up</button>
      <p>Count: {count}</p>
<<<<<<< HEAD
      <h2>React楽しいな</h2>
=======
      <h2 className={count > 10 ? "red" : ""}>React 楽しいな</h2>
      <SampleButton text="サンプルボタン" />
>>>>>>> 5990b7954c0d26ad7a5e0fa15ab3cc90cc5056c9
    </>
  )
}

export default App
