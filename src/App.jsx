import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './inicio/Header'
import './App.css'
import Headere from './inicio/Header'
import Hero from './inicio/Hero'
import Proteccion from './inicio/Servicio'
import Cardtestimonio from './inicio/Testimonio'
import Footer from './inicio/Footer'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <Proteccion/>
        <Cardtestimonio/>
      </main>
      <Footer/>
    </>
  )
}

export default App
