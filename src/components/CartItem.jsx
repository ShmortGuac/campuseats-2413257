import { Link } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { MAX_NOTE_LENGTH } from '../features.js'

function CartItem({ line }) {
  const { changeQty, changeNote, removeFromCart } = useCart()
  const { user } = useAuth()
  const { item, qty, note } = line

  return (
    <li className="cart-line">
      <div>
        <p className="cart-name">{item.name}</p>
        <p className="muted">RM {item.price.toFixed(2)} each</p>
      </div>
      <div className="qty">
        <button type="button" onClick={() => changeQty(item.id, -1)}>−</button>
        <span>{qty}</span>
        <button type="button" onClick={() => changeQty(item.id, 1)}>+</button>
      </div>
      <p className="line-total">RM {(item.price * qty).toFixed(2)}</p>
      <button type="button" className="link danger" onClick={() => removeFromCart(item.id)}>Remove</button>
      {user ? (
        <textarea
          className="cart-note"
          aria-label={`Note for ${item.name}`}
          placeholder="Note (e.g. no onions, extra spicy)"
          value={note ?? ''}
          maxLength={MAX_NOTE_LENGTH}
          onChange={(e) => changeNote(item.id, e.target.value)}
        />
      ) : (
        <p className="cart-note muted">
          <Link to="/login">Log in to add notes</Link>
        </p>
      )}
    </li>
  )
}

export default CartItem
