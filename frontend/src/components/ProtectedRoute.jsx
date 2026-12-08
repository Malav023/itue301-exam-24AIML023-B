import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HOME = { agent: '/agent', customer: '/my-parcels' };

export default function ProtectedRoute({ role, children }) {
  const { token, role: userRole } = useAuth();
  if (!token) return <Navigate to="/" replace />;
  if (role && userRole !== role) return <Navigate to={HOME[userRole] || '/'} replace />;
  return children;
}
