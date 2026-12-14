
import { useState } from 'react';
import {
  Award,
  Plus,
  Download,
  GraduationCap,
  Calendar
} from 'lucide-react';

function Certificates() {
  const currentUser = JSON.parse(
    localStorage.getItem('edubridge_current_user') || 'null'
  );

  const [students] = useState(() =>
    JSON.parse(localStorage.getItem('edubridge_students') || '[]')
  );

  const [certificates, setCertificates] = useState(() =>
    JSON.parse(localStorage.getItem('edubridge_certificates') || '[]')
  );

  const [formData, setFormData] = useState({
    studentId: '',
    courseName: ''
  });

  const isAdmin = currentUser?.role === 'admin';
  const isStudent = currentUser?.role === 'student';

  const issueCertificate = (e) => {
    e.preventDefault();

    const student = students.find(
      (item) => String(item.id) === String(formData.studentId)
    );

    if (!student || !formData.courseName.trim()) {
      alert('Please select a student and enter a course name.');
      return;
    }

    const duplicate = certificates.some(
      (item) =>
        String(item.studentId) === String(student.id) &&
        item.courseName.toLowerCase() ===
          formData.courseName.trim().toLowerCase()
    );

    if (duplicate) {
      alert('This student already has a certificate for this course.');
      return;
    }

    const certificate = {
      id: Date.now(),
      studentId: student.id,
      studentName: student.fullName,
      courseName: formData.courseName.trim(),
      certificateNumber: `EDU-${Date.now()}`,
      issueDate: new Date().toISOString()
    };

    const updated = [certificate, ...certificates];

    setCertificates(updated);

    localStorage.setItem(
      'edubridge_certificates',
      JSON.stringify(updated)
    );

    setFormData({
      studentId: '',
      courseName: ''
    });

    alert('Certificate issued successfully!');
  };

  const myCertificates = certificates.filter(
    (item) => String(item.studentId) === String(currentUser?.id)
  );

  const handleDownload = () => {
    window.print();
  };

  if (!currentUser || (!isAdmin && !isStudent)) {
    return (
      <div className="page-container">
        <h2>Please log in to access certificates.</h2>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <Award size={32} />
        <h1>Certificates</h1>
        <p>Celebrate your learning achievements with EduBridge.</p>
      </div>

      {isAdmin && (
        <section className="dashboard-card">
          <h2>
            <Plus size={20} /> Issue New Certificate
          </h2>

          <form onSubmit={issueCertificate}>
            <label>Select Student</label>

            <select
              value={formData.studentId}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  studentId: e.target.value
                })
              }
              required
            >
              <option value="">Choose a student</option>

              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.fullName} ({student.email})
                </option>
              ))}
            </select>

            <label>Course Name</label>

            <input
              type="text"
              placeholder="Enter completed course name"
              value={formData.courseName}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  courseName: e.target.value
                })
              }
              required
            />

            <button type="submit">
              <Plus size={16} /> Issue Certificate
            </button>
          </form>
        </section>
      )}

      <section>
        <h2>
          {isAdmin ? 'All Issued Certificates' : 'My Certificates'}
        </h2>

        {(isAdmin ? certificates : myCertificates).length === 0 ? (
          <div className="dashboard-card">
            <Award size={35} />
            <p>No certificates available yet.</p>
          </div>
        ) : (
          (isAdmin ? certificates : myCertificates).map((certificate) => (
            <div className="dashboard-card" key={certificate.id}>
              <div className="certificate-preview">
                <Award size={45} />

                <h2>Certificate of Achievement</h2>

                <p>This certificate is proudly presented to</p>

                <h1>{certificate.studentName}</h1>

                <p>For successfully completing</p>

                <h3>{certificate.courseName}</h3>

                <div>
                  <GraduationCap size={20} />
                  <span>EduBridge Learning Platform</span>
                </div>

                <p>
                  <Calendar size={15} />
                  Issued on:{' '}
                  {new Date(certificate.issueDate).toLocaleDateString('en-IN')}
                </p>

                <small>
                  Certificate ID: {certificate.certificateNumber}
                </small>
              </div>

              <button onClick={handleDownload}>
                <Download size={16} /> Print / Save as PDF
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default Certificates;
