
import { useState } from 'react';
import {
  Users,
  UserCheck,
  Clock,
  GraduationCap,
  MapPin,
  CheckCircle,
  XCircle,
  BookOpen,
  UserPlus
} from 'lucide-react';

import matchTeachers from '../../features/teacherAllocation/matchTeachers';

function Dashboard() {
  const [students, setStudents] = useState(() =>
    JSON.parse(localStorage.getItem('edubridge_students') || '[]')
  );

  const [teachers, setTeachers] = useState(() =>
    JSON.parse(localStorage.getItem('edubridge_teachers') || '[]')
  );

  const [selectedTeachers, setSelectedTeachers] = useState({});

  const updateStudentStatus = (id, status) => {
    const updated = students.map((student) =>
      student.id === id ? { ...student, status } : student
    );

    setStudents(updated);
    localStorage.setItem('edubridge_students', JSON.stringify(updated));
  };

  const updateTeacherStatus = (id, status) => {
    const updated = teachers.map((teacher) =>
      teacher.id === id ? { ...teacher, status } : teacher
    );

    setTeachers(updated);
    localStorage.setItem('edubridge_teachers', JSON.stringify(updated));
  };

  const allocateTeacher = (studentId) => {
    const teacherId = selectedTeachers[studentId];

    if (!teacherId) {
      alert('Please select a teacher first.');
      return;
    }

    const teacher = teachers.find(
      (item) => String(item.id) === String(teacherId)
    );

    if (!teacher || teacher.status !== 'Approved') {
      alert('Please select an approved teacher.');
      return;
    }

    const updated = students.map((student) =>
      String(student.id) === String(studentId)
        ? {
            ...student,
            assignedTeacher: teacher.id,
            assignedTeacherName: teacher.fullName,
            allocationStatus: 'Assigned'
          }
        : student
    );

    setStudents(updated);
    localStorage.setItem('edubridge_students', JSON.stringify(updated));

    alert(`Teacher ${teacher.fullName} assigned successfully!`);
  };

  const pendingStudents = students.filter(
    (student) => student.status === 'Pending'
  );

  const approvedStudents = students.filter(
    (student) => student.status === 'Approved'
  );

  const pendingTeachers = teachers.filter(
    (teacher) => teacher.status === 'Pending'
  );

  const approvedTeachers = teachers.filter(
    (teacher) => teacher.status === 'Approved'
  );

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <span className="admin-label">ADMINISTRATION</span>
          <h1>Admin Dashboard</h1>
          <p>Manage students, teachers, approvals and allocations.</p>
        </div>
      </div>

      <div className="admin-stats">
        <div className="admin-stat-card">
          <Users size={27} />
          <div><h2>{students.length}</h2><p>Total Students</p></div>
        </div>

        <div className="admin-stat-card">
          <Clock size={27} />
          <div><h2>{pendingStudents.length}</h2><p>Pending Students</p></div>
        </div>

        <div className="admin-stat-card">
          <UserCheck size={27} />
          <div><h2>{approvedStudents.length}</h2><p>Approved Students</p></div>
        </div>

        <div className="admin-stat-card">
          <GraduationCap size={27} />
          <div><h2>{teachers.length}</h2><p>Total Teachers</p></div>
        </div>

        <div className="admin-stat-card">
          <UserCheck size={27} />
          <div><h2>{approvedTeachers.length}</h2><p>Approved Teachers</p></div>
        </div>

        <div className="admin-stat-card">
          <Clock size={27} />
          <div><h2>{pendingTeachers.length}</h2><p>Pending Teachers</p></div>
        </div>
      </div>

      {/* Student Registrations */}

      <div className="admin-section-heading">
        <h2>Student Registrations</h2>
        <p>Review student applications and manage their status.</p>
      </div>

      {students.length === 0 ? (
        <div className="admin-empty">
          <GraduationCap size={40} />
          <h3>No student registrations yet</h3>
          <p>New student registrations will appear here.</p>
        </div>
      ) : (
        <div className="admin-student-list">
          {students.map((student) => {
            const suggestions = matchTeachers(student, teachers);

            return (
              <div className="admin-student-card" key={student.id}>
                <div className="admin-student-top">
                  <div>
                    <h3>{student.fullName}</h3>
                    <p>{student.email}</p>
                    <p>{student.phone}</p>
                  </div>

                  <span className={`status-badge ${(student.status || 'Pending').toLowerCase()}`}>
                    {student.status}
                  </span>
                </div>

                <div className="admin-student-details">
                  <p><GraduationCap size={16} /> {student.educationLevel} · {student.stream}</p>
                  <p><MapPin size={16} /> {student.city}, {student.state} - {student.pinCode}</p>
                  <p><strong>Class / Semester:</strong> {student.classSemester}</p>
                  <p><strong>Subjects:</strong> {(student.subjects || []).join(', ')}</p>
                  <p><strong>Learning Mode:</strong> {student.learningMode}</p>
                </div>

                {student.status === 'Pending' && (
                  <div className="admin-actions">
                    <button
                      className="approve-btn"
                      onClick={() => updateStudentStatus(student.id, 'Approved')}
                    >
                      <CheckCircle size={17} /> Approve
                    </button>

                    <button
                      className="reject-btn"
                      onClick={() => updateStudentStatus(student.id, 'Rejected')}
                    >
                      <XCircle size={17} /> Reject
                    </button>
                  </div>
                )}

                {student.status === 'Approved' && (
                  <div className="teacher-allocation">
                    <h4><UserPlus size={18} /> Teacher Allocation</h4>

                    {student.assignedTeacher ? (
                      <p>
                        <CheckCircle size={17} />
                        Assigned Teacher: <strong>{student.assignedTeacherName || 'Teacher assigned'}</strong>
                      </p>
                    ) : (
                      <p>No teacher assigned yet.</p>
                    )}

                    <p><strong>Suggested Teachers:</strong></p>

                    {suggestions.length === 0 ? (
                      <p>No matching approved teachers found. Check subjects and teacher approvals.</p>
                    ) : (
                      <>
                        <select
                          value={selectedTeachers[student.id] || ''}
                          onChange={(e) =>
                            setSelectedTeachers((previous) => ({
                              ...previous,
                              [student.id]: e.target.value
                            }))
                          }
                        >
                          <option value="">Choose a suggested teacher</option>

                          {suggestions.map((teacher) => (
                            <option key={teacher.id} value={teacher.id}>
                              {teacher.fullName} — {teacher.matchingSubjects.join(', ')}
                            </option>
                          ))}
                        </select>

                        <div className="admin-actions">
                          <button
                            className="approve-btn"
                            onClick={() => allocateTeacher(student.id)}
                          >
                            <UserCheck size={17} />
                            {student.assignedTeacher ? 'Change Teacher' : 'Assign Teacher'}
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Teacher Applications */}

      <div className="admin-section-heading">
        <h2>Teacher Applications</h2>
        <p>Review teacher qualifications, subjects and locations.</p>
      </div>

      {teachers.length === 0 ? (
        <div className="admin-empty">
          <Users size={40} />
          <h3>No teacher applications yet</h3>
          <p>New teacher registrations will appear here.</p>
        </div>
      ) : (
        <div className="admin-student-list">
          {teachers.map((teacher) => (
            <div className="admin-student-card" key={teacher.id}>
              <div className="admin-student-top">
                <div>
                  <h3>{teacher.fullName}</h3>
                  <p>{teacher.email}</p>
                  <p>{teacher.phone}</p>
                </div>

                <span className={`status-badge ${(teacher.status || 'Pending').toLowerCase()}`}>
                  {teacher.status}
                </span>
              </div>

              <div className="admin-student-details">
                <p><GraduationCap size={16} /> {teacher.qualification}</p>
                <p><MapPin size={16} /> {teacher.city}, {teacher.state} - {teacher.pinCode}</p>
                <p><strong>Experience:</strong> {teacher.experience}</p>
                <p><BookOpen size={16} /> {(teacher.subjects || []).join(', ')}</p>
                <p><strong>Teaching Mode:</strong> {teacher.teachingMode}</p>
                <p><strong>Availability:</strong> {teacher.availability}</p>
              </div>

              {teacher.status === 'Pending' && (
                <div className="admin-actions">
                  <button
                    className="approve-btn"
                    onClick={() => updateTeacherStatus(teacher.id, 'Approved')}
                  >
                    <CheckCircle size={17} /> Approve Teacher
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() => updateTeacherStatus(teacher.id, 'Rejected')}
                  >
                    <XCircle size={17} /> Reject Teacher
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
