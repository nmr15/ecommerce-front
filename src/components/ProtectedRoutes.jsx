import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ProtectedRoutes = ({ allowedRoles }) => 
{
  const { user, loading } = useAuth();

  if(loading) return <div>Loading security checks...</div>

  // If not logged in, redirect to login page
  if(!user)
  {
    return <Navigate to="/login" replace />;
  }

  // Logged in with incorrect role, redirect to home
  if(!allowedRoles.includes(user.role))
  {
    return <Navigate to="/" replace />;
  }

  // If authorized, render the nested components
  return <Outlet />
}

export default ProtectedRoutes
