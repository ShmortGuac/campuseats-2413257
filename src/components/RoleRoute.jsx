import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { Loading } from './Status.jsx'

function RoleRoute({ roles }) {
  const { user, role, loading } = useAuth()
  const location = useLocation()

  if (loading) return <Loading />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (!roles.includes(role)) {
    return (
      <div className="card">
        <p>This page is for {roles.join(' or ')} accounts.</p>
      </div>
    )
  }
  return <Outlet />
}

export default RoleRoute
