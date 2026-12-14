
import {
  Users,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  BriefcaseBusiness,
  CreditCard,
  Award,
  CalendarDays,
  TrendingUp,
  UserCheck,
  Clock
} from 'lucide-react';

function Reports() {
  const currentUser = JSON.parse(
    localStorage.getItem('edubridge_current_user') || 'null'
  );

  const getData = (key) => {
    try {
      const data = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  };

  const students = getData('edubridge_students');
  const teachers = getData('edubridge_teachers');
  const enrollments = getData('edubridge_enrollments');
  const testResults = getData('edubridge_test_results');
  const submissions = getData('edubridge_submissions');
  const certificates = getData('edubridge_certificates');
  const internships = getData('edubridge_internships');
  const applications = getData('edubridge_internship_applications');
  const subscriptions = getData('edubridge_subscriptions');
  const sessions = getData('edubridge_learning_sessions');

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="page-container">
        <h2>Access denied. Please log in as Admin.</h2>
      </div>
    );
  }

  const approvedStudents = students.filter(
    (item) => item.status === 'Approved'
  ).length;

  const pendingStudents = students.filter(
    (item) => item.status === 'Pending'
  ).length;

  const approvedTeachers = teachers.filter(
    (item) => item.status === 'Approved'
  ).length;

  const pendingTeachers = teachers.filter(
    (item) => item.status === 'Pending'
  ).length;

  const activeSubscriptions = subscriptions.filter(
    (item) => item.status === 'Active'
  );

  const averageScore = testResults.length > 0
    ? Math.round(
        testResults.reduce(
          (total, item) => total + Number(item.percentage || 0),
          0
        ) / testResults.length
      )
    : 0;

  const completedSessions = sessions.filter(
    (item) => item.status === 'Completed'
  ).length;

  const totalRevenue = activeSubscriptions.reduce(
    (total, item) => total + Number(item.price || 0),
    0
  );

  const reportCards = [
    {
      title: 'Total Students',
      value: students.length,
      icon: Users
    },
    {
      title: 'Total Teachers',
      value: teachers.length,
      icon: GraduationCap
    },
    {
      title: 'Course Enrollments',
      value: enrollments.length,
      icon: BookOpen
    },
    {
      title: 'Tests Completed',
      value: testResults.length,
      icon: ClipboardCheck
    },
    {
      title: 'Certificates Issued',
      value: certificates.length,
      icon: Award
    },
    {
      title: 'Internship Opportunities',
      value: internships.length,
      icon: BriefcaseBusiness
    },
    {
      title: 'Internship Applications',
      value: applications.length,
      icon: UserCheck
    },
    {
      title: 'Active Subscriptions',
      value: activeSubscriptions.length,
      icon: CreditCard
    },
    {
      title: 'Learning Sessions',
      value: sessions.length,
      icon: CalendarDays
    }
  ];

  return (
    <div className="page-container">
      <div className="page-heading">
        <TrendingUp size={32} />
        <h1>Admin Reports & Analytics</h1>
        <p>Monitor EduBridge platform activity and performance.</p>
      </div>

      <section>
        <h2>Platform Overview</h2>

        <div className="dashboard-grid">
          {reportCards.map((card) => {
            const CardIcon = card.icon;

            return (
              <div className="dashboard-card" key={card.title}>
                <CardIcon size={30} />
                <h3>{card.title}</h3>
                <h2>{card.value}</h2>
              </div>
            );
          })}
        </div>
      </section>

      <section className="dashboard-card">
        <h2>
          <Users size={22} /> Student Overview
        </h2>

        <p>Total Registered Students: {students.length}</p>
        <p>Approved Students: {approvedStudents}</p>
        <p>Pending Students: {pendingStudents}</p>
        <p>
          Rejected Students:{' '}
          {students.filter((item) => item.status === 'Rejected').length}
        </p>
      </section>

      <section className="dashboard-card">
        <h2>
          <GraduationCap size={22} /> Teacher Overview
        </h2>

        <p>Total Registered Teachers: {teachers.length}</p>
        <p>Approved Teachers: {approvedTeachers}</p>
        <p>Pending Teachers: {pendingTeachers}</p>
        <p>
          Rejected Teachers:{' '}
          {teachers.filter((item) => item.status === 'Rejected').length}
        </p>
      </section>

      <section className="dashboard-card">
        <h2>
          <TrendingUp size={22} /> Academic Performance
        </h2>

        <p>Total Tests Completed: {testResults.length}</p>
        <p>Average Test Score: {averageScore}%</p>
        <p>Total Assignment Submissions: {submissions.length}</p>
        <p>Total Certificates Issued: {certificates.length}</p>
      </section>

      <section className="dashboard-card">
        <h2>
          <CreditCard size={22} /> Subscription Overview
        </h2>

        <p>Total Subscriptions: {subscriptions.length}</p>
        <p>Active Subscriptions: {activeSubscriptions.length}</p>
        <p>
          Demo Subscription Value: ₹{totalRevenue.toLocaleString('en-IN')}
        </p>

        <p>
          <small>
            This is the sum of active plan prices, not verified payment revenue.
          </small>
        </p>
      </section>

      <section className="dashboard-card">
        <h2>
          <BriefcaseBusiness size={22} /> Career & Internship Overview
        </h2>

        <p>Total Internship Opportunities: {internships.length}</p>
        <p>Total Applications: {applications.length}</p>
        <p>
          Selected Applicants:{' '}
          {applications.filter((item) => item.status === 'Selected').length}
        </p>
        <p>
          Rejected Applications:{' '}
          {applications.filter((item) => item.status === 'Rejected').length}
        </p>
      </section>

      <section className="dashboard-card">
        <h2>
          <Clock size={22} /> Learning Session Overview
        </h2>

        <p>Total Sessions: {sessions.length}</p>
        <p>Completed Sessions: {completedSessions}</p>
        <p>
          Scheduled Sessions:{' '}
          {sessions.filter((item) => item.status === 'Scheduled').length}
        </p>
        <p>
          Cancelled Sessions:{' '}
          {sessions.filter((item) => item.status === 'Cancelled').length}
        </p>
      </section>
    </div>
  );
}

export default Reports;
