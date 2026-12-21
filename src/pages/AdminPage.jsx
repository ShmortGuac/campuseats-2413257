import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToVendorsByApproval, approveVendor } from '../services/vendors.js'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function AdminPage() {
  const { data: pending, loading, error } = useSubscription(subscribeToVendorsByApproval, false, [])
  const [message, setMessage] = useState('')

  async function handleApprove(vendor) {
    try {
      await approveVendor(vendor)
      setMessage(`${vendor.name} approved.`)
    } catch (err) {
      setMessage(`Could not approve: ${err.message}`)
    }
  }

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  return (
    <section>
      <h2 className="section-title">Shop applications</h2>
      {message && <p role="status">{message}</p>}
      {pending.length === 0 && <p className="muted">No applications waiting.</p>}
      <ul className="order-list">
        {pending.map((v) => (
          <li key={v.id} className="card row">
            <p className="cart-name">{v.name} · {v.location} · {v.openHours}</p>
            <button className="btn btn-small" onClick={() => handleApprove(v)}>Approve</button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default AdminPage
