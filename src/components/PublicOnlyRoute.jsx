import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function PublicOnlyRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <p className="page-message">Đang tải...</p>;
  }

  return isAuthenticated ? <Navigate to="/topics" replace /> : <Outlet />;
}
