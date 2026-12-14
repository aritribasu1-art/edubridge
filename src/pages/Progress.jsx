
import {
  BookOpen,
  ClipboardCheck,
  Award,
  TrendingUp,
  Target,
  CheckCircle
} from 'lucide-react';

function Progress() {
  const currentUser = JSON.parse(
    localStorage.getItem('edubridge_current_user') || 'null'
  );

  const students = JSON.parse(
    localStorage.getItem('edubridge_students') || '[]'
  );

  const student = students.find(
    (item) => String(item.id) === String(currentUser?.id)
  ) || currentUser;

  const enrollments = JSON.parse(
    localStorage.getItem('edubridge_enrollments') || '[]'
  );

  const testResults = JSON.parse(
    localStorage.getItem('edubridge_test_results') || '[]'
  );

  const submissions = JSON.parse(
    localStorage.getItem('edubridge_submissions') || '[]'
  );

  const certificates = JSON.parse(
    localStorage.getItem('edubridge_certificates') || '[]'
  );

  if (!currentUser || currentUser.role !== 'student') {
    return (
      <div className="page-container">
        <h2>Please log in as a student to view your progress.</h2>
      </div>
    );
  }

  const myEnrollments = enrollments.filter(
    (item) => String(item.studentId) === String(currentUser.id)
  );

  const myTestResults = testResults.filter(
    (item) => String(item.studentId) === String(currentUser.id)
  );

  const mySubmissions = submissions.filter(
    (item) => String(item.studentId) === String(currentUser.id)
  );

  const myCertificates = certificates.filter(
    (item) =>
      String(item.studentId) === String(currentUser.id) ||
      (
        item.studentEmail &&
        item.studentEmail.toLowerCase() ===
          String(currentUser.email || '').toLowerCase()
      )
  );

  const averageScore = myTestResults.length > 0
    ? Math.round(
        myTestResults.reduce(
          (total, result) => total + Number(result.percentage || 0),
          0
        ) / myTestResults.length
      )
    : 0;

  const stats = [
    {
      title: 'Enrolled Courses',
      value: myEnrollments.length,
      icon: BookOpen
    },
    {
      title: 'Tests Completed',
      value: myTestResults.length,
      icon: ClipboardCheck
    },
    {
      title: 'Average Test Score',
      value: `${averageScore}%`,
      icon: TrendingUp
    },
    {
      title: 'Certificates Earned',
      value: myCertificates.length,
      icon: Award
    }
  ];

  return (
    <div className="page-container">
      <div className="page-heading">
        <TrendingUp size={32} />
        <h1>My Learning Progress</h1>
        <p>Track your learning journey with EduBridge.</p>
      </div>

      <div className="dashboard-card">
        <h2>Welcome, {student.fullName || currentUser.fullName}!</h2>
        <p>Here is your learning activity overview.</p>
      </div>

      <div className="dashboard-grid">
        {stats.map((stat) => {
          const StatIcon = stat.icon;

          return (
            <div className="dashboard-card" key={stat.title}>
              <StatIcon size={30} />
              <h3>{stat.title}</h3>
              <h2>{stat.value}</h2>
            </div>
          );
        })}
      </div>

      <section className="dashboard-card">
        <h2>
          <BookOpen size={22} /> My Enrolled Courses
        </h2>

        {myEnrollments.length === 0 ? (
          <p>You haven't enrolled in any courses yet.</p>
        ) : (
          myEnrollments.map((item) => (
            <div key={item.id}>
              <h3>{item.courseTitle || item.title || 'Enrolled Course'}</h3>
              <p>Enrollment Status: {item.status || 'Enrolled'}</p>
              <hr />
            </div>
          ))
        )}
      </section>

      <section className="dashboard-card">
        <h2>
          <Target size={22} /> My Test Performance
        </h2>

        {myTestResults.length === 0 ? (
          <p>You haven't completed any tests yet.</p>
        ) : (
          myTestResults.map((result) => (
            <div key={result.id}>
              <h3>{result.testTitle || 'Completed Test'}</h3>
              <p>
                Score: {result.score}/{result.total}
              </p>
              <p>Percentage: {result.percentage}%</p>
              <hr />
            </div>
          ))
        )}
      </section>

      <section className="dashboard-card">
        <h2>
          <ClipboardCheck size={22} /> My Assignment Submissions
        </h2>

        {mySubmissions.length === 0 ? (
          <p>No assignment submissions yet.</p>
        ) : (
          mySubmissions.map((item) => (
            <div key={item.id}>
              <h3>{item.assignmentTitle || 'Assignment Submission'}</h3>
              <p>Status: {item.status || 'Submitted'}</p>
              {item.marks !== undefined && (
                <p>Marks: {item.marks}</p>
              )}
              <hr />
            </div>
          ))
        )}
      </section>

      <section className="dashboard-card">
        <h2>
          <Award size={22} /> My Certificates
        </h2>

        {myCertificates.length === 0 ? (
          <p>You haven't earned any certificates yet.</p>
        ) : (
          myCertificates.map((item) => (
            <div key={item.id}>
              <h3>{item.courseName || item.course || 'Certificate'}</h3>
              <p>Certificate ID: {item.certificateId || item.id}</p>
              <p>
                Issue Date:{' '}
                {item.issueDate
                  ? new Date(item.issueDate).toLocaleDateString('en-IN')
                  : 'Not available'}
              </p>
              <CheckCircle size={18} />
              <hr />
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default Progress;
