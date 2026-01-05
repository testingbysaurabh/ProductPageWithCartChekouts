import React, { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([])

  const setCartFromProduct = (product) => {
    setCartItems([
      {
        id: product.id ?? 1,
        name: product.name,
        size: product.size,
        variant: product.variant,
        price: product.price,
        quantity: product.quantity ?? 1,
      },
    ])
  }

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  const getTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }

  const getShippingCost = () => {
    const total = getTotal()
    return total >= 500 ? 0 : 150
  }

  const getFinalTotal = () => {
    return getTotal() + getShippingCost()
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartFromProduct,
        updateQuantity,
        getTotal,
        getShippingCost,
        getFinalTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

