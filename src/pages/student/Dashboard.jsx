
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ClipboardCheck,
  Award,
  BriefcaseBusiness,
  User,
  MapPin,
  GraduationCap,
  LogOut,
  Clock,
  UserCheck
} from 'lucide-react';

function Dashboard() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem('edubridge_current_user') || 'null'
  );

  const students = JSON.parse(
    localStorage.getItem('edubridge_students') || '[]'
  );

  const teachers = JSON.parse(
    localStorage.getItem('edubridge_teachers') || '[]'
  );

  const student = students.find(
    (item) => String(item.id) === String(currentUser?.id)
  ) || currentUser;

  const assignedTeacher = teachers.find(
    (teacher) =>
      String(teacher.id) === String(student?.assignedTeacher)
  );

  const handleLogout = () => {
    localStorage.removeItem('edubridge_current_user');
    navigate('/login');
  };

  if (!student || student.role !== 'student') {
    return (
      <div className="dashboard-page">
        <h2>Please login to access your dashboard.</h2>
        <Link to="/login">Go to Login</Link>
      </div>
    );
  }

  const dashboardCards = [
    {
      title: 'My Courses',
      description: 'Explore your enrolled courses and learning materials.',
      icon: <BookOpen size={28} />,
      link: '/courses'
    },
    {
      title: 'Tests & Assignments',
      description: 'Check your upcoming tests and assignments.',
      icon: <ClipboardCheck size={28} />,
      link: '/tests'
    },
    {
      title: 'My Certificates',
      description: 'View your course completion certificates.',
      icon: <Award size={28} />,
      link: '/certificates'
    },
    {
      title: 'Internships',
      description: 'Discover internship opportunities near you.',
      icon: <BriefcaseBusiness size={28} />,
      link: '/internships'
    }
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="dashboard-welcome">STUDENT PORTAL</span>
          <h1>Hello, {student.fullName}! 👋</h1>
          <p>Welcome to your EduBridge learning dashboard.</p>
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
          <h3>{student.fullName}</h3>
          <p>{student.email}</p>
          <p>
            <GraduationCap size={15} />
            {student.educationLevel} · {student.stream}
          </p>
          <p>
            <MapPin size={15} />
            {student.city}, {student.state}
          </p>
        </div>

        <div className="student-status">
          <span>Account Status</span>
          <strong>{student.status}</strong>
        </div>
      </div>

      <div className="dashboard-section-heading">
        <h2>Your Learning Space</h2>
        <p>Everything you need to move forward.</p>
      </div>

      <div className="dashboard-grid">
        {dashboardCards.map((card) => (
          <Link
            to={card.link}
            className="dashboard-card"
            key={card.title}
          >
            <div className="dashboard-card-icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <span>Explore →</span>
          </Link>
        ))}
      </div>

      <div className="teacher-status-card">
        <div className="teacher-status-icon">
          {assignedTeacher ? (
            <UserCheck size={25} />
          ) : (
            <Clock size={25} />
          )}
        </div>

        <div>
          <h3>My Teacher Allocation</h3>

          {assignedTeacher ? (
            <>
              <p>
                <strong>Teacher:</strong> {assignedTeacher.fullName}
              </p>

              <p>
                <strong>Qualification:</strong>{' '}
                {assignedTeacher.qualification}
              </p>

              <p>
                <strong>Subjects:</strong>{' '}
                {(assignedTeacher.subjects || []).join(', ')}
              </p>

              <p>
                <strong>Teaching Mode:</strong>{' '}
                {assignedTeacher.teachingMode}
              </p>

              <p>
                <strong>Location:</strong>{' '}
                {assignedTeacher.city}, {assignedTeacher.state}
              </p>

              <p>
                <UserCheck size={16} />
                <strong>Allocation Status:</strong> Assigned
              </p>
            </>
          ) : (
            <p>
              Your teacher allocation is pending admin approval.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
