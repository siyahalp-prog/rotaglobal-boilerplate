import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Redirects to /login if not authenticated.
 * Optionally restricts to specific roles.
 *
 * Usage:
 *   <ProtectedRoute>            → any logged-in user
 *   <ProtectedRoute role="admin"> → admin only
 */
export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();

  if (loading) return <div style={{ padding: 32 }}>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/dashboard" replace />;

  return children;
}
