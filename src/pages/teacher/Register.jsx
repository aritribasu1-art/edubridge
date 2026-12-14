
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
    qualification: '',
    experience: '',
    subjects: [],
    state: '',
    city: '',
    pinCode: '',
    teachingMode: 'Online',
    availability: ''
  });

  const subjectOptions = [
    'Physics',
    'Chemistry',
    'Mathematics',
    'Biology',
    'Accountancy',
    'Business Studies',
    'Economics',
    'English',
    'History',
    'Political Science',
    'Computer Science',
    'Programming',
    'Statistics'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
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

    const existingTeachers = JSON.parse(
      localStorage.getItem('edubridge_teachers') || '[]'
    );

    const normalizedEmail = formData.email.trim().toLowerCase();

    const teacherExists = existingTeachers.some(
      (teacher) =>
        String(teacher.email || '').trim().toLowerCase() === normalizedEmail
    );

    if (teacherExists) {
      alert('An account with this email already exists. Please use another email or log in.');
      return;
    }

    const newTeacher = {
      ...formData,
      fullName: formData.fullName.trim(),
      email: normalizedEmail,
      id: Date.now().toString(),
      role: 'teacher',
      status: 'Pending',
      registeredAt: new Date().toISOString()
    };

    localStorage.setItem(
      'edubridge_teachers',
      JSON.stringify([...existingTeachers, newTeacher])
    );

    alert('Teacher registration successful! Please wait for admin approval.');

    navigate('/teacher/login');
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-heading">
          <GraduationCap size={42} />
          <h1>Join as a Teacher</h1>
          <p>Share your knowledge and inspire students with EduBridge.</p>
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

          <h3>Professional Information</h3>

          <div className="form-grid">
            <div className="form-group">
              <label>Highest Qualification *</label>
              <select
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                required
              >
                <option value="">Select qualification</option>
                <option value="Bachelors Degree">Bachelor's Degree</option>
                <option value="Masters Degree">Master's Degree</option>
                <option value="PhD">PhD</option>
                <option value="B.Ed">B.Ed</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Teaching Experience *</label>
              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
              >
                <option value="">Select experience</option>
                <option value="Fresher">Fresher</option>
                <option value="1-2 Years">1-2 Years</option>
                <option value="3-5 Years">3-5 Years</option>
                <option value="5-10 Years">5-10 Years</option>
                <option value="10+ Years">10+ Years</option>
              </select>
            </div>
          </div>

          <div className="form-group subjects-group">
            <label>Subjects You Can Teach * (Select at least one)</label>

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
              <small>Please select at least one subject.</small>
            )}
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

          <h3>Teaching Preferences</h3>

          <div className="form-grid">
            <div className="form-group">
              <label>Teaching Mode *</label>
              <select
                name="teachingMode"
                value={formData.teachingMode}
                onChange={handleChange}
              >
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            <div className="form-group">
              <label>Availability *</label>
              <select
                name="availability"
                value={formData.availability}
                onChange={handleChange}
                required
              >
                <option value="">Select availability</option>
                <option value="Morning">Morning</option>
                <option value="Afternoon">Afternoon</option>
                <option value="Evening">Evening</option>
                <option value="Flexible">Flexible</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="register-submit"
            disabled={formData.subjects.length === 0}
          >
            <UserPlus size={19} />
            Create Teacher Account
          </button>

          <p className="register-login">
            Already registered? <Link to="/teacher/login">Login here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
