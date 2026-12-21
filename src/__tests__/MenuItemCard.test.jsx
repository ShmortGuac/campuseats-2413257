import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MenuItemCard from '../components/MenuItemCard.jsx'

const item = {
  id: '2413257-m1',
  name: 'John Lasagna',
  description: 'Baked layers of pasta, beef sauce and cheese',
  price: 12,
  category: 'Pasta',
  available: true,
}

describe('MenuItemCard', () => {
  it('shows the name and the price with two decimals', () => {
    render(<MenuItemCard item={item} onAdd={() => {}} />)
    expect(screen.getByText('John Lasagna')).toBeInTheDocument()
    expect(screen.getByText('RM 12.00')).toBeInTheDocument()
  })

  it('calls onAdd with the item when Add to cart is clicked', async () => {
    const onAdd = vi.fn()
    render(<MenuItemCard item={item} onAdd={onAdd} />)
    await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }))
    expect(onAdd).toHaveBeenCalledWith(item)
  })

  it('disables the button when the item is sold out', () => {
    render(<MenuItemCard item={{ ...item, available: false }} onAdd={() => {}} />)
    expect(screen.getByRole('button', { name: 'Sold out' })).toBeDisabled()
  })
})
