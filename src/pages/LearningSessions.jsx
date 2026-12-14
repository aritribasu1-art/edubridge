
import { useState } from 'react';
import {
  CalendarDays,
  Clock,
  Video,
  Plus,
  CheckCircle,
  BookOpen
} from 'lucide-react';

function LearningSessions() {
  const currentUser = JSON.parse(
    localStorage.getItem('edubridge_current_user') || 'null'
  );

  const [sessions, setSessions] = useState(() =>
    JSON.parse(
      localStorage.getItem('edubridge_learning_sessions') || '[]'
    )
  );

  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    teacherName: '',
    date: '',
    time: '',
    meetingLink: '',
    description: ''
  });

  const isAdmin = currentUser?.role === 'admin';
  const isStudent = currentUser?.role === 'student';
  const isTeacher = currentUser?.role === 'teacher';

  const saveSessions = (updated) => {
    setSessions(updated);

    localStorage.setItem(
      'edubridge_learning_sessions',
      JSON.stringify(updated)
    );
  };

  const createSession = (e) => {
    e.preventDefault();

    const session = {
      id: crypto.randomUUID(),
      ...formData,
      status: 'Scheduled',
      createdAt: new Date().toISOString()
    };

    saveSessions([session, ...sessions]);

    setFormData({
      title: '',
      subject: '',
      teacherName: '',
      date: '',
      time: '',
      meetingLink: '',
      description: ''
    });

    alert('Learning session scheduled successfully!');
  };

  const updateSessionStatus = (sessionId, status) => {
    const updated = sessions.map((session) =>
      session.id === sessionId
        ? { ...session, status }
        : session
    );

    saveSessions(updated);
  };

  if (!currentUser || (!isAdmin && !isStudent && !isTeacher)) {
    return (
      <div className="page-container">
        <h2>Please log in to access learning sessions.</h2>
      </div>
    );
  }

  const visibleSessions = isTeacher
    ? sessions.filter(
        (session) =>
          session.teacherName.toLowerCase() ===
          String(currentUser.fullName || '').toLowerCase()
      )
    : sessions;

  return (
    <div className="page-container">
      <div className="page-heading">
        <CalendarDays size={32} />
        <h1>Learning Sessions</h1>
        <p>Manage and attend your EduBridge learning sessions.</p>
      </div>

      {isAdmin && (
        <section className="dashboard-card">
          <h2>
            <Plus size={20} /> Schedule New Session
          </h2>

          <form onSubmit={createSession}>
            <input
              type="text"
              placeholder="Session title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Subject"
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Teacher name"
              value={formData.teacherName}
              onChange={(e) =>
                setFormData({ ...formData, teacherName: e.target.value })
              }
              required
            />

            <label>Session Date</label>
            <input
              type="date"
              min={new Date().toLocaleDateString('en-CA')}
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              required
            />

            <label>Session Time</label>
            <input
              type="time"
              value={formData.time}
              onChange={(e) =>
                setFormData({ ...formData, time: e.target.value })
              }
              required
            />

            <input
              type="url"
              placeholder="Online meeting link"
              value={formData.meetingLink}
              onChange={(e) =>
                setFormData({ ...formData, meetingLink: e.target.value })
              }
            />

            <textarea
              placeholder="Session description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              required
            />

            <button type="submit">
              <Plus size={16} /> Schedule Session
            </button>
          </form>
        </section>
      )}

      <section>
        <h2>
          {isAdmin
            ? 'All Learning Sessions'
            : isTeacher
              ? 'My Teaching Sessions'
              : 'Upcoming Learning Sessions'}
        </h2>

        {visibleSessions.length === 0 ? (
          <div className="dashboard-card">
            <p>No learning sessions available yet.</p>
          </div>
        ) : (
          visibleSessions.map((session) => (
            <div className="dashboard-card" key={session.id}>
              <h3>
                <BookOpen size={19} /> {session.title}
              </h3>

              <p><strong>Subject:</strong> {session.subject}</p>

              <p><strong>Teacher:</strong> {session.teacherName}</p>

              <p>
                <CalendarDays size={16} /> {session.date}
              </p>

              <p>
                <Clock size={16} /> {session.time}
              </p>

              <p><strong>Description:</strong> {session.description}</p>

              <p>
                <strong>Status:</strong> {session.status}
              </p>

              {session.meetingLink && (
                <p>
                  <Video size={16} />{' '}
                  <a
                    href={session.meetingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Join Meeting
                  </a>
                </p>
              )}

              {isAdmin && (
                <div>
                  <label>Update Session Status</label>

                  <select
                    value={session.status}
                    onChange={(e) =>
                      updateSessionStatus(session.id, e.target.value)
                    }
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              )}

              {isStudent && session.status === 'Scheduled' && (
                <p>
                  <CheckCircle size={16} /> Session scheduled. Get ready to learn!
                </p>
              )}

              <hr />
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default LearningSessions;
