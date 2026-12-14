
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, LogIn } from 'lucide-react';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const students = JSON.parse(
      localStorage.getItem('edubridge_students') || '[]'
    );

    const student = students.find(
      (item) =>
        item.email.toLowerCase() === email.toLowerCase() &&
        item.password === password
    );

    if (!student) {
      alert('Invalid email or password.');
      return;
    }

    localStorage.setItem('edubridge_current_user', JSON.stringify(student));

    alert('Login successful! Welcome to EduBridge.');
    navigate('/student/dashboard');
  };

  return (
    <div className="register-page">
      <div className="register-container login-container">

        <div className="register-heading">
          <GraduationCap size={45} />
          <h1>Welcome Back!</h1>
          <p>Login to continue your learning journey.</p>
        </div>

        <form onSubmit={handleSubmit} className="register-form">

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="register-submit">
            <LogIn size={19} />
            Login
          </button>

          <p className="register-login">
            Don't have an account? <Link to="/register">Register here</Link>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Login;
