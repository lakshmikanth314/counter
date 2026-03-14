import React, { useState } from 'react'

export default function UseStateExample() {
  const [count, setCount] = useState(0)

  return (
    <div className="use-state-example">
      <h2>useState demo</h2>
      <p>The current count is <strong>{count}</strong>.</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}
