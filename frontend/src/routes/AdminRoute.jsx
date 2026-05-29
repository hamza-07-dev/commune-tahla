import ProtectedRoute from './ProtectedRoute';

/*
|--------------------------------------------------------------------------
| AdminRoute — thin wrapper for readability
|--------------------------------------------------------------------------
| Usage:
|   <AdminRoute><ManageUsers /></AdminRoute>
*/
export default function AdminRoute({ children }) {
  return <ProtectedRoute adminOnly>{children}</ProtectedRoute>;
}