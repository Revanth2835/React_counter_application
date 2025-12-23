import './index.css'

import {useState} from 'react'
const Counter = () => {
  const [count, setCount] = useState(0)

  const onIncrement = () => {
    setCount(prevCount => prevCount + 1)
  }
  const onDecrement = () => {
    setCount(prevCount => prevCount - 1)
  }

  return (
    <div className="container">
      <h1 className="heading">Counter Application</h1>
      <p className="count">{count}</p>
      <div>
        <button onClick={onIncrement} type="button" className="button">
          Increase
        </button>
        <button onClick={onDecrement} type="button" className="button">
          {' '}
          Decrease
        </button>
      </div>
    </div>
  )
}
export default Counter
