import React from 'react'
import Navbar from './components/Navbar'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/home/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Pages from './pages/Pages';
import Contact from './pages/Contact/Contact';
import Book from './pages/Book_Table/Book';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/menu" element={<Menu/>} />
          <Route path="/pages" element={<Pages/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/book" element={<Book/>} />
        </Routes>
       
      </Router>


    </>
  )
}

export default App