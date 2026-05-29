import { Navigate } from 'react-router-dom';
import { useAuth }  from '../context/AuthContext';

/*
|--------------------------------------------------------------------------
| GuestRoute
|--------------------------------------------------------------------------
| Redirects authenticated users away from guest-only pages (login/register).
*/
export default function GuestRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/" replace /> : children;
}