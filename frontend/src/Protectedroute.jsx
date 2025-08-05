// components/ProtectedRoute.jsx
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ children, role }) => {
  const { isLogin, user } = useSelector((state) => state.auth)

  if (!isLogin) return <Navigate to="/auth" replace />

  if (role && user?.role !== role) return <Navigate to="/" replace />

  return children
}

export default ProtectedRoute
