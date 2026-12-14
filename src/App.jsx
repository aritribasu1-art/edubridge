
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Courses from './pages/Courses';
import Tests from './pages/Tests';
import Assignments from './pages/Assignments';
import Certificates from './pages/Certificates';
import Internships from './pages/Internships';
import Subscriptions from './pages/Subscriptions';
import LearningSessions from './pages/LearningSessions';
import Progress from './pages/Progress';
import Notifications from './pages/Notifications';
import Reports from './pages/admin/Reports';

import Register from './pages/student/Register';
import Login from './pages/student/Login';
import StudentDashboard from './pages/student/Dashboard';

import TeacherRegister from './pages/teacher/Register';
import TeacherLogin from './pages/teacher/Login';
import TeacherDashboard from './pages/teacher/Dashboard';

import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';

function PlaceholderPage({ title }) {
  return (
    <div style={{ padding: '100px 20px', textAlign: 'center' }}>
      <h1>{title}</h1>
      <p>This section of EduBridge is coming soon!</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* Student */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        {/* Teacher */}
        <Route path="/teacher/register" element={<TeacherRegister />} />
        <Route path="/teacher/login" element={<TeacherLogin />} />

        <Route
          path="/teacher/dashboard"
          element={
            <ProtectedRoute role="teacher">
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute role="admin">
              <Reports />
            </ProtectedRoute>
          }
        />

        {/* Learning Features */}
        <Route path="/courses" element={<Courses />} />
        <Route path="/tests" element={<Tests />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/subscriptions" element={<Subscriptions />} />
        <Route path="/learning-sessions" element={<LearningSessions />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/notifications" element={<Notifications />} />

        {/* Other Pages */}
        <Route
          path="/about"
          element={<PlaceholderPage title="About Us" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
