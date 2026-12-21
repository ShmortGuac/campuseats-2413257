import { useCallback, useMemo } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])

  const addToCart = useCallback(
    (item) => {
      setCart((prev) => {
        const existing = prev.find((line) => line.item.id === item.id)
        if (existing) {
          return prev.map((line) => (line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line))
        }
        return [...prev, { item, qty: 1, note: '' }]
      })
    },
    [setCart],
  )

  const changeQty = useCallback(
    (itemId, amount) => {
      setCart((prev) =>
        prev
          .map((line) => (line.item.id === itemId ? { ...line, qty: line.qty + amount } : line))
          .filter((line) => line.qty > 0),
      )
    },
    [setCart],
  )

  const changeNote = useCallback(
    (itemId, note) => {
      setCart((prev) => prev.map((line) => (line.item.id === itemId ? { ...line, note } : line)))
    },
    [setCart],
  )

  const removeFromCart = useCallback(
    (itemId) => {
      setCart((prev) => prev.filter((line) => line.item.id !== itemId))
    },
    [setCart],
  )

  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0)
    const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
    return { cart, count, total, addToCart, changeQty, changeNote, removeFromCart, clearCart }
  }, [cart, addToCart, changeQty, changeNote, removeFromCart, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
