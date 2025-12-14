
import { useState } from 'react'
import './App.css'

function App() {
  const [count,setCount]=useState(0);
  const incrementCount=()=>{
    // setCount(count+1);
    setCount(prevCount=> prevCount+1)
  }
  const decrementCount=()=>{
    // setCount(count-1);
    setCount(prevCount=> prevCount-1)
  }
  return (
    <>
      <button onClick={incrementCount }>
        increase
      </button>
       <span>{count}</span>
       <button onClick={decrementCount }>
         decrement
       </button>
    </>
  )
}

export default App
