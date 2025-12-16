import { useRef, useState } from 'react'
import './App.css'

function App() {
  const inputRef = useRef<HTMLInputElement | null>(null) // holds the DOM node
  const nameRef = useRef('') // holds the latest name value without re-renders
  const [displayName, setDisplayName] = useState('') // only used to show text

  const handleChange = () => {
    nameRef.current = inputRef.current?.value ?? ''
  }

  const showName = () => {
    setDisplayName(nameRef.current)
  }

  const focusInput = () => {
    inputRef.current?.focus()
  }

  return (
    <>
      <label>Name: </label>
      <input
        ref={inputRef}
        type="text"
        placeholder="Enter your name"
        onChange={handleChange}
      />
      <button onClick={showName}>Show name</button>
      <button onClick={focusInput}>Focus input</button>
      <div>My name is {displayName}</div>
    </>
  )
}

export default App
