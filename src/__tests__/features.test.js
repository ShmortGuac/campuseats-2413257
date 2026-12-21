import { describe, it, expect } from 'vitest'
import { cleanNote, orderItemsFromLines, MAX_NOTE_LENGTH } from '../features.js'

const item = { id: '2413257-m2', name: 'John Burger', price: 10 }

describe('order notes', () => {
  it('saves a normal note with its cart line, trimmed', () => {
    const lines = [{ item, qty: 2, note: '  no onions  ' }]
    expect(orderItemsFromLines(lines)).toEqual([
      { itemId: '2413257-m2', name: 'John Burger', price: 10, qty: 2, note: 'no onions' },
    ])
  })

  it('turns a note of only spaces into an empty note', () => {
    expect(cleanNote('    ')).toBe('')
  })

  it('treats a missing note as empty', () => {
    expect(orderItemsFromLines([{ item, qty: 1 }])[0].note).toBe('')
  })

  it('cuts a long note to the maximum length', () => {
    const long = 'a'.repeat(MAX_NOTE_LENGTH + 50)
    expect(cleanNote(long)).toHaveLength(MAX_NOTE_LENGTH)
  })
})
