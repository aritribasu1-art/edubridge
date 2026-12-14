
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, LogIn } from 'lucide-react';

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Demo admin credentials
    const adminEmail = 'admin@edubridge.com';
    const adminPassword = 'Admin@123';

    if (
      email.trim().toLowerCase() === adminEmail &&
      password === adminPassword
    ) {
      localStorage.setItem(
        'edubridge_current_user',
        JSON.stringify({
          name: 'Admin',
          email: adminEmail,
          role: 'admin',
        })
      );

      alert('Admin login successful!');
      navigate('/admin/dashboard');
    } else {
      alert('Invalid admin email or password.');
    }
  };

  return (
    <div className="register-page">
      <div className="register-container login-container">
        <div className="register-heading">
          <ShieldCheck size={45} />
          <h1>Admin Login</h1>
          <p>Sign in to manage EduBridge.</p>
        </div>

        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter admin email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              required
            />
          </div>

          <button type="submit" className="register-submit">
            <LogIn size={19} />
            Login as Admin
          </button>

          <p className="register-login">
            Back to <Link to="/">Home</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
