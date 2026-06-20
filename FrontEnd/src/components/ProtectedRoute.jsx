import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRoute() {
  const isAuthenticated = sessionStorage.getItem('isAdminAuthenticated') === 'true';

  // If validated, reveal the dashboard panel. If a stranger, redirect them to login instantly.
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}