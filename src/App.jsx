import React from 'react'
import { Route, Routes } from 'react-router-dom'
import ProductPage from './Components/ProductPage'
import Cart from './Components/Cart'
import Chekout from './Components/Chekout'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<ProductPage />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Chekout />} />
    </Routes>
  )
}

export default App