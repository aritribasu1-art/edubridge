
import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { GraduationCap, LogOut, LayoutDashboard } from 'lucide-react';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const updateUser = () => {
      const user = JSON.parse(
        localStorage.getItem('edubridge_current_user') || 'null'
      );
      setCurrentUser(user);
    };

    updateUser();
    window.addEventListener('storage', updateUser);

    return () => window.removeEventListener('storage', updateUser);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('edubridge_current_user');
    setCurrentUser(null);
    alert('Logged out successfully!');
    navigate('/');
  };

  const dashboardLinks = {
    student: '/student/dashboard',
    teacher: '/teacher/dashboard',
    admin: '/admin/dashboard',
  };

  const dashboardPath = currentUser
    ? dashboardLinks[currentUser.role]
    : null;

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <GraduationCap size={30} />
        <span>EduBridge</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/internships">Internships</Link>
        <Link to="/about">About Us</Link>
      </div>

      <div className="nav-actions">
        {currentUser && dashboardPath ? (
          <>
            <Link to={dashboardPath} className="login-btn">
              <LayoutDashboard size={17} />
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="register-btn"
              type="button"
            >
              <LogOut size={17} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-btn">
              Login
            </Link>
            <Link to="/register" className="register-btn">
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
