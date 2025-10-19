import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './inicio/Header'
import './App.css'
import Headere from './inicio/Header'
import Hero from './inicio/Hero'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Headere/>
      <Hero/>
    </>
  )
}

export default App
