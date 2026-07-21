import { useState } from "react"

export default function ClientComponent() {
  const [num, setNum] = useState(0)

  return (
    <div>
      <p>{num}</p>
      <button className="button">+</button>
      <button className="button">-</button>
    </div>
  )
}