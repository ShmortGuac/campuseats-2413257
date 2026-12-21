import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToMenu, addMenuItem, setItemAvailable, deleteMenuItem } from '../services/vendors.js'

const EMPTY = { name: '', description: '', price: '', category: '', photoUrl: '' }
const FIELDS = ['name', 'description', 'price', 'category', 'photoUrl']

function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(subscribeToMenu, vendorId, [])
  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  async function run(action) {
    setError('')
    try {
      await action()
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleAdd(event) {
    event.preventDefault()
    const price = Number(values.price)
    if (!values.name.trim() || !(price > 0)) {
      setError('Name and a price above 0 are required.')
      return
    }
    await run(async () => {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        description: values.description.trim(),
        category: values.category.trim(),
        price,
      })
      setValues(EMPTY)
    })
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line">
            <p className="cart-name">{item.name} · RM {Number(item.price).toFixed(2)}</p>
            <label>
              <input
                type="checkbox"
                checked={item.available}
                onChange={(e) => run(() => setItemAvailable(vendorId, item.id, e.target.checked))}
              />{' '}
              Available
            </label>
            <button type="button" className="link danger" onClick={() => run(() => deleteMenuItem(vendorId, item.id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        {FIELDS.map((f) => (
          <input
            key={f}
            name={f}
            aria-label={f}
            placeholder={f === 'photoUrl' ? 'Photo link (optional)' : f}
            type={f === 'price' ? 'number' : 'text'}
            value={values[f]}
            onChange={handleChange}
          />
        ))}
        {error && <p className="field-error" role="alert">{error}</p>}
        <button type="submit" className="btn">Add item</button>
      </form>
    </div>
  )
}

export default MenuManager
