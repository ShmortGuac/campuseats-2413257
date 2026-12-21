export const MAX_NOTE_LENGTH = 200

export function cleanNote(note) {
  return (note ?? '').trim().slice(0, MAX_NOTE_LENGTH)
}

export function orderItemsFromLines(lines) {
  return lines.map(({ item, qty, note }) => ({
    itemId: item.id,
    name: item.name,
    price: item.price,
    qty,
    note: cleanNote(note),
  }))
}
