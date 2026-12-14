
import { useState } from 'react';
import {
  BookOpen,
  Clock,
  GraduationCap,
  CheckCircle,
  Search
} from 'lucide-react';

const courses = [
  {
    id: 1,
    title: 'Complete Web Development',
    category: 'Development',
    level: 'Beginner',
    duration: '12 Weeks',
    description: 'Learn HTML, CSS, JavaScript and React to build modern websites.',
    price: 499
  },
  {
    id: 2,
    title: 'Python Programming',
    category: 'Programming',
    level: 'Beginner',
    duration: '8 Weeks',
    description: 'Learn Python fundamentals, functions, OOP and practical coding.',
    price: 499
  },
  {
    id: 3,
    title: 'Data Analytics',
    category: 'Data Science',
    level: 'Intermediate',
    duration: '10 Weeks',
    description: 'Explore Excel, SQL, Python and data visualisation.',
    price: 799
  },
  {
    id: 4,
    title: 'Artificial Intelligence & ML',
    category: 'Artificial Intelligence',
    level: 'Intermediate',
    duration: '12 Weeks',
    description: 'Understand AI, machine learning and practical model development.',
    price: 1199
  },
  {
    id: 5,
    title: 'UI/UX Design',
    category: 'Design',
    level: 'Beginner',
    duration: '6 Weeks',
    description: 'Learn design principles, wireframes and user experience.',
    price: 499
  },
  {
    id: 6,
    title: 'Database Management with SQL',
    category: 'Programming',
    level: 'Beginner',
    duration: '6 Weeks',
    description: 'Learn SQL queries, database design and data management.',
    price: 499
  }
];

function Courses() {
  const currentUser = JSON.parse(
    localStorage.getItem('edubridge_current_user') || 'null'
  );

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [enrollments, setEnrollments] = useState(() =>
    JSON.parse(localStorage.getItem('edubridge_enrollments') || '[]')
  );

  const studentEnrollments = enrollments.filter(
    (item) => String(item.studentId) === String(currentUser?.id)
  );

  const enrolledCourseIds = studentEnrollments.map(
    (item) => item.courseId
  );

  const categories = [
    'All',
    ...new Set(courses.map((course) => course.category))
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || course.category === category;

    return matchesSearch && matchesCategory;
  });

  const handleEnroll = (course) => {
    if (!currentUser || currentUser.role !== 'student') {
      alert('Please log in using your student account to enroll.');
      return;
    }

    if (enrolledCourseIds.includes(course.id)) {
      alert('You are already enrolled in this course.');
      return;
    }

    const newEnrollment = {
      id: `${currentUser.id}-${course.id}`,
      studentId: currentUser.id,
      studentName: currentUser.fullName,
      courseId: course.id,
      courseTitle: course.title,
      enrolledAt: new Date().toISOString(),
      status: 'Enrolled'
    };

    const updatedEnrollments = [...enrollments, newEnrollment];

    setEnrollments(updatedEnrollments);

    localStorage.setItem(
      'edubridge_enrollments',
      JSON.stringify(updatedEnrollments)
    );

    alert(`Successfully enrolled in ${course.title}!`);
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="dashboard-welcome">EDUBRIDGE LEARNING</span>
          <h1>Explore Courses 📚</h1>
          <p>Learn new skills and build your future with EduBridge.</p>
        </div>

        <div className="profile-icon">
          <GraduationCap size={30} />
        </div>
      </div>

      <div className="dashboard-section-heading">
        <h2>Find Your Course</h2>
        <p>Choose a course that matches your learning goals.</p>
      </div>

      <div className="course-search">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="course-categories">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? 'active' : ''}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="dashboard-section-heading">
        <h2>Available Courses</h2>
        <p>{filteredCourses.length} courses available</p>
      </div>

      <div className="dashboard-grid">
        {filteredCourses.map((course) => {
          const isEnrolled = enrolledCourseIds.includes(course.id);

          return (
            <div className="dashboard-card" key={course.id}>
              <div className="dashboard-card-icon">
                <BookOpen size={28} />
              </div>

              <span>{course.category}</span>
              <h3>{course.title}</h3>
              <p>{course.description}</p>

              <p>
                <GraduationCap size={16} /> {course.level}
              </p>

              <p>
                <Clock size={16} /> {course.duration}
              </p>

              <h3>₹{course.price}</h3>

              <button
                className="register-btn"
                onClick={() => handleEnroll(course)}
                disabled={isEnrolled}
              >
                {isEnrolled ? (
                  <>
                    <CheckCircle size={16} /> Enrolled
                  </>
                ) : (
                  'Enroll Now'
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div className="dashboard-section-heading">
        <h2>My Enrolled Courses</h2>
        <p>Your learning journey starts here.</p>
      </div>

      {studentEnrollments.length === 0 ? (
        <p>You haven't enrolled in any courses yet.</p>
      ) : (
        <div className="dashboard-grid">
          {studentEnrollments.map((item) => (
            <div className="dashboard-card" key={item.id}>
              <div className="dashboard-card-icon">
                <CheckCircle size={28} />
              </div>
              <h3>{item.courseTitle}</h3>
              <p>Enrollment Status: {item.status}</p>
              <span>Successfully Enrolled</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Courses;
