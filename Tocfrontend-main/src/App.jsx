import { useState } from 'react'
import React from 'react'
import './App.css'
import Home from './pages/Home'
import Header from './components/Header'
import HeroBanner from './components/HeroBanner'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Header />
     <HeroBanner />
     <Home />
    </>
  )
}

export default App
