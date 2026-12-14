
import { useState } from 'react';
import {
  ClipboardList,
  Plus,
  Send,
  CheckCircle,
  Clock,
  Award
} from 'lucide-react';

function Assignments() {
  const currentUser = JSON.parse(
    localStorage.getItem('edubridge_current_user') || 'null'
  );

  const [assignments, setAssignments] = useState(() =>
    JSON.parse(localStorage.getItem('edubridge_assignments') || '[]')
  );

  const [submissions, setSubmissions] = useState(() =>
    JSON.parse(localStorage.getItem('edubridge_submissions') || '[]')
  );

  const [newAssignment, setNewAssignment] = useState({
    title: '',
    subject: '',
    description: '',
    dueDate: ''
  });

  const [answers, setAnswers] = useState({});
  const [marks, setMarks] = useState({});

  const isAdmin = currentUser?.role === 'admin';
  const isStudent = currentUser?.role === 'student';

  const saveAssignments = (updated) => {
    setAssignments(updated);
    localStorage.setItem('edubridge_assignments', JSON.stringify(updated));
  };

  const saveSubmissions = (updated) => {
    setSubmissions(updated);
    localStorage.setItem('edubridge_submissions', JSON.stringify(updated));
  };

  const createAssignment = (e) => {
    e.preventDefault();

    if (!newAssignment.title.trim() || !newAssignment.description.trim()) {
      alert('Please enter the assignment title and description.');
      return;
    }

    const assignment = {
      id: Date.now(),
      ...newAssignment,
      createdAt: new Date().toISOString()
    };

    saveAssignments([assignment, ...assignments]);

    setNewAssignment({
      title: '',
      subject: '',
      description: '',
      dueDate: ''
    });

    alert('Assignment created successfully!');
  };

  const submitAssignment = (assignment) => {
    const answer = answers[assignment.id]?.trim();

    if (!answer) {
      alert('Please write your answer before submitting.');
      return;
    }

    const alreadySubmitted = submissions.some(
      (item) =>
        String(item.assignmentId) === String(assignment.id) &&
        String(item.studentId) === String(currentUser.id)
    );

    if (alreadySubmitted) {
      alert('You have already submitted this assignment.');
      return;
    }

    const submission = {
      id: Date.now(),
      assignmentId: assignment.id,
      assignmentTitle: assignment.title,
      studentId: currentUser.id,
      studentName: currentUser.fullName,
      answer,
      status: 'Submitted',
      marks: null,
      submittedAt: new Date().toISOString()
    };

    saveSubmissions([submission, ...submissions]);
    setAnswers((previous) => ({
      ...previous,
      [assignment.id]: ''
    }));

    alert('Assignment submitted successfully!');
  };

  const gradeSubmission = (submission) => {
    const score = Number(marks[submission.id]);

    if (
      marks[submission.id] === undefined ||
      marks[submission.id] === '' ||
      !Number.isFinite(score) ||
      score < 0 ||
      score > 100
    ) {
      alert('Please enter marks between 0 and 100.');
      return;
    }

    const updated = submissions.map((item) =>
      item.id === submission.id
        ? { ...item, marks: score, status: 'Reviewed' }
        : item
    );

    saveSubmissions(updated);
    alert('Submission reviewed successfully!');
  };

  const studentSubmissions = submissions.filter(
    (item) => String(item.studentId) === String(currentUser?.id)
  );

  if (!currentUser || (!isAdmin && !isStudent)) {
    return (
      <div className="page-container">
        <h2>Please log in to access assignments.</h2>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <ClipboardList size={30} />
        <h1>Assignments</h1>
        <p>Manage and complete your learning assignments.</p>
      </div>

      {isAdmin && (
        <section className="dashboard-card">
          <h2><Plus size={20} /> Create New Assignment</h2>

          <form onSubmit={createAssignment}>
            <input
              type="text"
              placeholder="Assignment title"
              value={newAssignment.title}
              onChange={(e) =>
                setNewAssignment({
                  ...newAssignment,
                  title: e.target.value
                })
              }
              required
            />

            <input
              type="text"
              placeholder="Subject"
              value={newAssignment.subject}
              onChange={(e) =>
                setNewAssignment({
                  ...newAssignment,
                  subject: e.target.value
                })
              }
            />

            <textarea
              placeholder="Assignment instructions"
              value={newAssignment.description}
              onChange={(e) =>
                setNewAssignment({
                  ...newAssignment,
                  description: e.target.value
                })
              }
              required
            />

            <label>Due date</label>
            <input
              type="date"
              value={newAssignment.dueDate}
              onChange={(e) =>
                setNewAssignment({
                  ...newAssignment,
                  dueDate: e.target.value
                })
              }
            />

            <button type="submit">Create Assignment</button>
          </form>
        </section>
      )}

      <section>
        <h2>Available Assignments</h2>

        {assignments.length === 0 ? (
          <p>No assignments available yet.</p>
        ) : (
          assignments.map((assignment) => {
            const submission = submissions.find(
              (item) =>
                String(item.assignmentId) === String(assignment.id) &&
                String(item.studentId) === String(currentUser.id)
            );

            return (
              <div className="dashboard-card" key={assignment.id}>
                <h3>{assignment.title}</h3>
                <p><strong>Subject:</strong> {assignment.subject || 'General'}</p>
                <p>{assignment.description}</p>

                {assignment.dueDate && (
                  <p>
                    <Clock size={16} /> Due: {assignment.dueDate}
                  </p>
                )}

                {isStudent && (
                  submission ? (
                    <p>
                      <CheckCircle size={18} />
                      {submission.status}
                      {submission.marks !== null &&
                        ` — Marks: ${submission.marks}/100`}
                    </p>
                  ) : (
                    <>
                      <textarea
                        placeholder="Write your answer here..."
                        value={answers[assignment.id] || ''}
                        onChange={(e) =>
                          setAnswers({
                            ...answers,
                            [assignment.id]: e.target.value
                          })
                        }
                      />

                      <button
                        onClick={() => submitAssignment(assignment)}
                      >
                        <Send size={16} /> Submit Assignment
                      </button>
                    </>
                  )
                )}
              </div>
            );
          })
        )}
      </section>

      {isStudent && (
        <section className="dashboard-card">
          <h2><Award size={20} /> My Submission History</h2>
          {studentSubmissions.length === 0 ? (
            <p>You haven't submitted any assignments yet.</p>
          ) : (
            studentSubmissions.map((item) => (
              <p key={item.id}>
                {item.assignmentTitle} — {item.status}
                {item.marks !== null && ` — ${item.marks}/100`}
              </p>
            ))
          )}
        </section>
      )}

      {isAdmin && (
        <section className="dashboard-card">
          <h2>Student Submissions</h2>

          {submissions.length === 0 ? (
            <p>No student submissions yet.</p>
          ) : (
            submissions.map((item) => (
              <div key={item.id}>
                <h3>{item.assignmentTitle}</h3>
                <p><strong>Student:</strong> {item.studentName}</p>
                <p><strong>Answer:</strong> {item.answer}</p>
                <p><strong>Status:</strong> {item.status}</p>

                <input
                  type="number"
                  min="0"
                  max="100"
                  placeholder="Marks out of 100"
                  value={marks[item.id] ?? (item.marks ?? '')}
                  onChange={(e) =>
                    setMarks({
                      ...marks,
                      [item.id]: e.target.value
                    })
                  }
                />

                <button onClick={() => gradeSubmission(item)}>
                  Review Submission
                </button>
                <hr />
              </div>
            ))
          )}
        </section>
      )}
    </div>
  );
}

export default Assignments;
