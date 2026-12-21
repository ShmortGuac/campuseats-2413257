import { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import { applyAsVendor, subscribeToMyVendor } from '../services/vendors.js'
import { Loading } from '../components/Status.jsx'

function BecomeVendorPage() {
  const { user } = useAuth()
  const { data: myVendor, loading } = useSubscription(subscribeToMyVendor, user?.uid)
  const [values, setValues] = useState({ name: '', location: '', openHours: '' })
  const [error, setError] = useState('')

  if (loading) return <Loading />

  if (myVendor) {
    return myVendor.approved ? (
      <div className="card">
        <p>Approved. Go to your <Link to="/dashboard">dashboard</Link>.</p>
      </div>
    ) : (
      <div className="card">
        <p className="muted">Your application for {myVendor.name} is waiting for an admin.</p>
      </div>
    )
  }

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (Object.values(values).some((v) => v.trim() === '')) {
      setError('Fill in all three fields.')
      return
    }
    setError('')
    try {
      await applyAsVendor(user, {
        name: values.name.trim(),
        location: values.location.trim(),
        openHours: values.openHours.trim(),
      })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Open a shop on CampusEats</h2>
      <label htmlFor="name">Shop name</label>
      <input id="name" name="name" value={values.name} onChange={handleChange} />
      <label htmlFor="location">Location</label>
      <input id="location" name="location" value={values.location} onChange={handleChange} />
      <label htmlFor="openHours">Opening hours</label>
      <input id="openHours" name="openHours" value={values.openHours} onChange={handleChange} />
      {error && <p className="field-error" role="alert">{error}</p>}
      <button type="submit" className="btn">Apply</button>
    </form>
  )
}

export default BecomeVendorPage
