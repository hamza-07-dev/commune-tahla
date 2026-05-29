import { Navigate, useLocation } from 'react-router-dom';
import { useAuth }               from '../context/AuthContext';

/*
|--------------------------------------------------------------------------
| ProtectedRoute
|--------------------------------------------------------------------------
| Props:
|   adminOnly  (bool)  — if true, also requires role === 'admin'
|   redirectTo (str)   — override where to redirect on failure
|
| Examples:
|   <ProtectedRoute><MyRequests /></ProtectedRoute>
|   <ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>
*/

export default function ProtectedRoute({
  children,
  adminOnly   = false,
  redirectTo  = '/login',
}) {
  const { isAuthenticated, user } = useAuth();
  const location                  = useLocation();

  /* Not logged in at all */
  if (!isAuthenticated) {
    return (
      <Navigate
        to={redirectTo}
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  /* Logged in but insufficient role */
  if (adminOnly && user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
}