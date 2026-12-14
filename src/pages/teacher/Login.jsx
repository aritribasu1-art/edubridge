
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, LogIn } from 'lucide-react';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const teachers = JSON.parse(
      localStorage.getItem('edubridge_teachers') || '[]'
    );

    console.log('Saved teacher accounts:', teachers);

    const enteredEmail = email.trim().toLowerCase();

    const teacher = teachers.find(
      (item) =>
        String(item.email || '').trim().toLowerCase() === enteredEmail
    );

    if (!teacher) {
      alert('This email is not registered as a teacher. Please check your email.');
      return;
    }

    if (String(teacher.password || '') !== password) {
      alert('Email found, but the password does not match.');
      return;
    }

    if (teacher.status !== 'Approved') {
      alert('Your teacher account is awaiting admin approval.');
      return;
    }

    localStorage.setItem('edubridge_current_user', JSON.stringify(teacher));

    alert('Teacher login successful!');
    navigate('/teacher/dashboard');
  };

  return (
    <div className="register-page">
      <div className="register-container login-container">
        <div className="register-heading">
          <GraduationCap size={45} />
          <h1>Teacher Login</h1>
          <p>Welcome back! Continue inspiring students.</p>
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
            Login as Teacher
          </button>

          <p className="register-login">
            New teacher? <Link to="/teacher/register">Register here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
