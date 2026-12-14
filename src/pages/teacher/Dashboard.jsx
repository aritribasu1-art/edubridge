
import { Link, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Users,
  BookOpen,
  ClipboardCheck,
  User,
  MapPin,
  LogOut,
  Clock,
  UserCheck
} from 'lucide-react';

function Dashboard() {
  const navigate = useNavigate();

  const teacher = JSON.parse(
    localStorage.getItem('edubridge_current_user') || 'null'
  );

  const teachers = JSON.parse(
    localStorage.getItem('edubridge_teachers') || '[]'
  );

  const students = JSON.parse(
    localStorage.getItem('edubridge_students') || '[]'
  );

  const teacherProfile = teachers.find(
    (item) => String(item.id) === String(teacher?.id)
  ) || teacher;

  const assignedStudents = students.filter(
    (student) =>
      String(student.assignedTeacher) === String(teacher?.id)
  );

  const handleLogout = () => {
    localStorage.removeItem('edubridge_current_user');
    navigate('/teacher/login');
  };

  if (!teacher || teacher.role !== 'teacher') {
    return (
      <div className="dashboard-page">
        <h2>Please login using your teacher account.</h2>
        <Link to="/teacher/login">Teacher Login</Link>
      </div>
    );
  }

  const subjects = teacherProfile.subjects || [];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="dashboard-welcome">TEACHER PORTAL</span>
          <h1>Welcome, {teacherProfile.fullName}! 👋</h1>
          <p>Your teaching workspace at EduBridge.</p>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={17} />
          Logout
        </button>
      </div>

      <div className="student-profile-card">
        <div className="profile-icon">
          <User size={30} />
        </div>

        <div className="profile-details">
          <h3>{teacherProfile.fullName}</h3>
          <p>{teacherProfile.email}</p>

          <p>
            <GraduationCap size={15} />
            {teacherProfile.qualification} · {teacherProfile.experience}
          </p>

          <p>
            <MapPin size={15} />
            {teacherProfile.city}, {teacherProfile.state}
          </p>

          <p>
            <BookOpen size={15} />
            {subjects.join(', ')}
          </p>
        </div>

        <div className="student-status">
          <span>Account Status</span>
          <strong>{teacherProfile.status}</strong>
        </div>
      </div>

      <div className="dashboard-section-heading">
        <h2>Your Teaching Space</h2>
        <p>Manage your students and teaching activities.</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="dashboard-card-icon">
            <Users size={28} />
          </div>
          <h3>My Students</h3>
          <p>View students assigned to your account.</p>
          <span>{assignedStudents.length} Students</span>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-icon">
            <BookOpen size={28} />
          </div>
          <h3>My Subjects</h3>
          <p>View the subjects you are approved to teach.</p>
          <span>{subjects.length} Subjects</span>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-icon">
            <ClipboardCheck size={28} />
          </div>
          <h3>Assignments</h3>
          <p>Manage student assignments and activities.</p>
          <span>Coming Soon</span>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-icon">
            <Clock size={28} />
          </div>
          <h3>Availability</h3>
          <p>Your preferred teaching schedule.</p>
          <span>{teacherProfile.availability}</span>
        </div>
      </div>

      <div className="dashboard-section-heading">
        <h2>My Assigned Students</h2>
        <p>Students allocated to you by the EduBridge administration.</p>
      </div>

      {assignedStudents.length === 0 ? (
        <div className="teacher-status-card">
          <div className="teacher-status-icon">
            <Clock size={25} />
          </div>
          <div>
            <h3>No Students Assigned Yet</h3>
            <p>
              Please wait for the admin to allocate students to your account.
            </p>
          </div>
        </div>
      ) : (
        <div className="admin-student-list">
          {assignedStudents.map((student) => (
            <div className="admin-student-card" key={student.id}>
              <div className="admin-student-top">
                <div>
                  <h3>{student.fullName}</h3>
                  <p>{student.email}</p>
                  <p>{student.phone}</p>
                </div>

                <span className="status-badge approved">
                  <UserCheck size={14} /> Assigned
                </span>
              </div>

              <div className="admin-student-details">
                <p>
                  <GraduationCap size={16} />
                  {student.educationLevel} · {student.stream}
                </p>

                <p>
                  <MapPin size={16} />
                  {student.city}, {student.state} - {student.pinCode}
                </p>

                <p>
                  <strong>Class / Semester:</strong>{' '}
                  {student.classSemester}
                </p>

                <p>
                  <strong>Subjects:</strong>{' '}
                  {(student.subjects || []).join(', ')}
                </p>

                <p>
                  <strong>Learning Mode:</strong>{' '}
                  {student.learningMode}
                </p>

                <p>
                  <strong>Allocation Status:</strong>{' '}
                  {student.allocationStatus || 'Assigned'}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
