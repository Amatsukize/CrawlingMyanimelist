import React from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import AnimeDetail from './pages/AnimeDetail'
import SearchResults from './pages/SearchResults'
import Header from './components/Header'
import HeroBanner from './components/HeroBanner'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={
          <>
            <HeroBanner />
            <Home />
          </>
        } />
        <Route path="/anime/:id" element={<AnimeDetail />} />
        <Route path="/search/:keyword" element={<SearchResults />} />
      </Routes>
    </>
  )
}

export default App
