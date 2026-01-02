import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import BookService from './pages/BookingService'
import Bookings from './pages/Bookings'
import './App.css'

function App() {
  return (
    <>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/book">Book Service</Link>
        <Link to="/bookings">Bookings</Link>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<BookService />} />
          <Route path="/bookings" element={<Bookings />} />
        </Routes>
      </div>
    </>
  )
}

export default App
