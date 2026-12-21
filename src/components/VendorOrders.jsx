import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToVendorOrders, updateOrderStatus, STATUSES } from '../services/orders.js'

function VendorOrders({ ownerUid }) {
  const { data: orders, error } = useSubscription(subscribeToVendorOrders, ownerUid, [])
  const [actionError, setActionError] = useState('')
  const active = orders.filter((o) => o.status !== 'Collected')

  async function handleNext(order, next) {
    setActionError('')
    try {
      await updateOrderStatus(order.id, next)
    } catch (err) {
      setActionError(`Could not update the order: ${err.message}`)
    }
  }

  return (
    <div className="card">
      <h3>Incoming orders ({active.length})</h3>
      {error && <p className="field-error" role="alert">{error}</p>}
      {actionError && <p className="field-error" role="alert">{actionError}</p>}
      {active.length === 0 && <p className="muted">No orders right now.</p>}
      <ul className="cart-list">
        {active.map((order) => {
          const next = STATUSES[STATUSES.indexOf(order.status) + 1]
          return (
            <li key={order.id} className="cart-line">
              <div>
                <p className="cart-name">{order.studentName} · Mahallah {order.mahallah} · {order.pickupTime}</p>
                <ul>
                  {order.items.map((line) => (
                    <li key={line.itemId}>
                      {line.qty} × {line.name}
                      {line.note && <p className="order-note">Note: {line.note}</p>}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="tag">{order.status}</p>
              {next && (
                <button className="btn btn-small" onClick={() => handleNext(order, next)}>
                  Mark {next}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default VendorOrders
