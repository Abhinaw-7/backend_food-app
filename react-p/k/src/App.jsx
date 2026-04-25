import { useState } from 'react'
import './App.css'
import Todo from './Todo'



function App(props) {
  const [count, setCount] = useState(0) 

  return (
    <>
     <Todo/>
    </>
  )
}

export default App