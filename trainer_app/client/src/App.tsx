import { useState } from 'react'

import './App.css'
import ListTrainer from './pages'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
        <button
          className="btn btn-success"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      <ListTrainer/>
    </>
  )
}

export default App

//vmfgx seems to be running on unsupported hypervisior