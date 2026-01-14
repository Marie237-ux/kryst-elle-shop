'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { CartItem, Product } from '@/lib/supabase'

interface CartContextType {
  cartItems: CartItem[]
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  getCartTotal: () => number
  getCartCount: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  useEffect(() => {
    loadCartFromStorage()
  }, [])

  const loadCartFromStorage = () => {
    try {
      const savedCart = localStorage.getItem('kryst-elle-cart')
      if (savedCart) {
        setCartItems(JSON.parse(savedCart))
      }
    } catch (error) {
      console.error('Error loading cart:', error)
    }
  }

  const saveCartToStorage = (items: CartItem[]) => {
    try {
      localStorage.setItem('kryst-elle-cart', JSON.stringify(items))
    } catch (error) {
      console.error('Error saving cart:', error)
    }
  }

  const addToCart = (product: Product, quantity: number = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id)
      
      if (existingItem) {
        const updatedItems = prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
        saveCartToStorage(updatedItems)
        return updatedItems
      } else {
        const newItems = [...prevItems, { ...product, quantity }]
        saveCartToStorage(newItems)
        return newItems
      }
    })
  }

  const removeFromCart = (id: string) => {
    const updatedItems = cartItems.filter(item => item.id !== id)
    setCartItems(updatedItems)
    saveCartToStorage(updatedItems)
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return
    
    const updatedItems = cartItems.map(item =>
      item.id === id ? { ...item, quantity } : item
    )
    setCartItems(updatedItems)
    saveCartToStorage(updatedItems)
  }

  const clearCart = () => {
    setCartItems([])
    saveCartToStorage([])
  }

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0)
  }

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartCount
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
