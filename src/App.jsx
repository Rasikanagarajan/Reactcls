import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Simpleform from './student data/studentform'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Simpleform/>
    </>
  )
}

export default App
