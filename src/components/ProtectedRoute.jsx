
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children, role }) {
  const currentUser = JSON.parse(
    localStorage.getItem('edubridge_current_user') || 'null'
  );

  if (!currentUser) {
    if (role === 'admin') return <Navigate to="/admin/login" replace />;
    if (role === 'teacher') return <Navigate to="/teacher/login" replace />;
    return <Navigate to="/login" replace />;
  }

  if (currentUser.role !== role) {
    if (currentUser.role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }

    if (currentUser.role === 'teacher') {
      return <Navigate to="/teacher/dashboard" replace />;
    }

    if (currentUser.role === 'student') {
      return <Navigate to="/student/dashboard" replace />;
    }

    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
