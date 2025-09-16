import { useState } from 'react'
import Home from './Page/Home'
import Books from './Components/Collections/Books'
import {Routes, Route} from 'react-router-dom'
import Checkout from './Components/Cart/Checkout'
import Footer from './Components/Footer/Footer'
import Navbar from './Components/Navbar/Navbar'
import Products from '../src/Components/Shop/Products'

function App() {

  return (
    <>
    <Navbar/>
  <Routes>
    <Route path='/' element={<Home/>} />
    <Route path='/collections/books' element={<Books/>} />
    <Route path='/checkout' element={<Checkout/>} />
    <Route path="/products" element={<Products />} />
  </Routes>
    <Footer/>
    </>
  )
}

export default App
