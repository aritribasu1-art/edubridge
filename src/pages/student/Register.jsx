
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, UserPlus } from 'lucide-react';

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    state: '',
    city: '',
    pinCode: '',
    educationLevel: '',
    stream: '',
    classSemester: '',
    subjects: [],
    learningMode: 'Online'
  });

  const subjectOptions = [
    'Physics', 'Chemistry', 'Mathematics', 'Biology',
    'Accountancy', 'Business Studies', 'Economics',
    'English', 'History', 'Political Science',
    'Computer Science', 'Programming', 'Statistics'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubjectChange = (subject) => {
    setFormData((previous) => ({
      ...previous,
      subjects: previous.subjects.includes(subject)
        ? previous.subjects.filter((item) => item !== subject)
        : [...previous.subjects, subject]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingStudents = JSON.parse(
      localStorage.getItem('edubridge_students') || '[]'
    );

    const studentExists = existingStudents.some(
      (student) => student.email.toLowerCase() === formData.email.toLowerCase()
    );

    if (studentExists) {
      alert('An account with this email already exists.');
      return;
    }

    const newStudent = {
      ...formData,
      id: Date.now().toString(),
      role: 'student',
      status: 'Pending',
      assignedTeacher: null,
      registeredAt: new Date().toISOString()
    };

    localStorage.setItem(
      'edubridge_students',
      JSON.stringify([...existingStudents, newStudent])
    );

    alert('Registration successful! Your profile is submitted for review.');

    navigate('/login');
  };

  return (
    <div className="register-page">
      <div className="register-container">

        <div className="register-heading">
          <GraduationCap size={42} />
          <h1>Join EduBridge</h1>
          <p>Create your student account and start learning!</p>
        </div>

        <form onSubmit={handleSubmit} className="register-form">

          <h3>Personal Information</h3>

          <div className="form-grid">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />
            </div>

            <div className="form-group">
              <label>Password *</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                minLength="6"
                required
              />
            </div>
          </div>

          <h3>Location Details</h3>

          <div className="form-grid">
            <div className="form-group">
              <label>State *</label>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Enter your state"
                required
              />
            </div>

            <div className="form-group">
              <label>City *</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter your city"
                required
              />
            </div>

            <div className="form-group">
              <label>PIN Code *</label>
              <input
                type="text"
                name="pinCode"
                value={formData.pinCode}
                onChange={handleChange}
                placeholder="6-digit PIN code"
                pattern="[0-9]{6}"
                maxLength="6"
                required
              />
            </div>
          </div>

          <h3>Academic Information</h3>

          <div className="form-grid">
            <div className="form-group">
              <label>Education Level *</label>
              <select
                name="educationLevel"
                value={formData.educationLevel}
                onChange={handleChange}
                required
              >
                <option value="">Select education level</option>
                <option value="School">School</option>
                <option value="Higher Secondary">Higher Secondary</option>
                <option value="College">College</option>
                <option value="Graduate">Graduate</option>
              </select>
            </div>

            <div className="form-group">
              <label>Stream *</label>
              <select
                name="stream"
                value={formData.stream}
                onChange={handleChange}
                required
              >
                <option value="">Select your stream</option>
                <option value="Science">Science</option>
                <option value="Commerce">Commerce</option>
                <option value="Arts">Arts</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Class / Semester *</label>
              <input
                type="text"
                name="classSemester"
                value={formData.classSemester}
                onChange={handleChange}
                placeholder="e.g. Class 12 or Semester 3"
                required
              />
            </div>
          </div>

          <div className="form-group subjects-group">
            <label>Choose Your Subjects * (Select at least one)</label>

            <div className="subjects-grid">
              {subjectOptions.map((subject) => (
                <label key={subject} className="subject-option">
                  <input
                    type="checkbox"
                    checked={formData.subjects.includes(subject)}
                    onChange={() => handleSubjectChange(subject)}
                  />
                  {subject}
                </label>
              ))}
            </div>

            {formData.subjects.length === 0 && (
              <small>Please select your preferred subjects.</small>
            )}
          </div>

          <div className="form-group">
            <label>Preferred Learning Mode *</label>
            <select
              name="learningMode"
              value={formData.learningMode}
              onChange={handleChange}
            >
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <button
            type="submit"
            className="register-submit"
            disabled={formData.subjects.length === 0}
          >
            <UserPlus size={19} />
            Create Student Account
          </button>

          <p className="register-login">
            Already have an account? <Link to="/login">Login here</Link>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Register;
