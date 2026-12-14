
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  BookOpen,
  Users,
  BriefcaseBusiness,
  ClipboardCheck,
  Award,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

function Home() {
  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            Your Learning. Your Future.
          </span>

          <h1>
            Learn From The Best.
            <span> Build Your Future.</span>
          </h1>

          <p>
            Connect with expert teachers, learn your favourite
            subjects, take monthly tests and discover internship
            opportunities — all in one place.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Start Learning <ArrowRight size={18} />
            </Link>

            <Link to="/courses" className="secondary-btn">
              Explore Courses
            </Link>
          </div>

          <div className="hero-points">
            <span><CheckCircle size={16} /> Expert Teachers</span>
            <span><CheckCircle size={16} /> Affordable Plans</span>
            <span><CheckCircle size={16} /> Career Support</span>
          </div>
        </div>

        <div className="hero-illustration">
          <div className="hero-icon">
            <GraduationCap size={100} />
          </div>
          <div className="floating-card">
            <BookOpen size={22} />
            <div>
              <strong>Learn Every Day</strong>
              <small>Grow your knowledge</small>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div>
          <h2>Expert</h2>
          <p>Teacher Guidance</p>
        </div>
        <div>
          <h2>Flexible</h2>
          <p>Learning Sessions</p>
        </div>
        <div>
          <h2>Monthly</h2>
          <p>Tests & Assessments</p>
        </div>
        <div>
          <h2>Career</h2>
          <p>Internship Support</p>
        </div>
      </section>

      <section className="features-section">
        <div className="section-heading">
          <span>WHY EDUBRIDGE?</span>
          <h2>Everything You Need to Succeed</h2>
          <p>
            A complete learning platform designed to help you
            achieve your academic and career goals.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <Users size={28} />
            </div>
            <h3>Expert Teachers</h3>
            <p>
              Get matched with suitable teachers according
              to your subjects and learning level.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <BookOpen size={28} />
            </div>
            <h3>Online Learning</h3>
            <p>
              Attend learning sessions, access study materials
              and learn at your own pace.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <ClipboardCheck size={28} />
            </div>
            <h3>Tests & Assignments</h3>
            <p>
              Practice regularly with monthly tests,
              assignments and performance reports.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <BriefcaseBusiness size={28} />
            </div>
            <h3>Internship Opportunities</h3>
            <p>
              Discover internship opportunities based on
              your skills, qualifications and location.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Award size={28} />
            </div>
            <h3>Completion Certificates</h3>
            <p>
              Earn certificates after completing your
              required learning sessions.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <GraduationCap size={28} />
            </div>
            <h3>Affordable Education</h3>
            <p>
              Access structured learning plans at
              student-friendly monthly prices.
            </p>
          </div>
        </div>
      </section>

      <section className="pricing-section">
        <div className="section-heading">
          <span>OUR PLANS</span>
          <h2>Quality Learning at Affordable Prices</h2>
          <p>Choose a plan that suits your learning goals.</p>
        </div>

        <div className="pricing-grid">
          <div className="price-card">
            <h3>Basic</h3>
            <h2>₹499 <small>/ month</small></h2>
            <p>Recorded classes and study materials</p>
            <ul>
              <li>Recorded lessons</li>
              <li>Study materials</li>
              <li>Monthly tests</li>
              <li>Assignments</li>
            </ul>
            <Link to="/register" className="price-btn">
              Get Started
            </Link>
          </div>

          <div className="price-card popular">
            <span className="popular-tag">Most Popular</span>
            <h3>Standard</h3>
            <h2>₹799 <small>/ month</small></h2>
            <p>Interactive learning with teacher support</p>
            <ul>
              <li>Live teacher sessions</li>
              <li>Recorded lessons</li>
              <li>Weekly assignments</li>
              <li>Monthly tests</li>
              <li>Doubt-solving support</li>
            </ul>
            <Link to="/register" className="price-btn">
              Get Started
            </Link>
          </div>

          <div className="price-card">
            <h3>Premium</h3>
            <h2>₹1,199 <small>/ month</small></h2>
            <p>Personalized learning and career guidance</p>
            <ul>
              <li>Personal teacher allocation</li>
              <li>Live and recorded sessions</li>
              <li>Weekly and monthly tests</li>
              <li>Progress reports</li>
              <li>Career guidance</li>
            </ul>
            <Link to="/register" className="price-btn">
              Get Started
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Your Future Starts Here!</h2>
        <p>
          Take the first step towards better learning
          and exciting career opportunities.
        </p>
        <Link to="/register" className="primary-btn">
          Join EduBridge <ArrowRight size={18} />
        </Link>
      </section>

    </div>
  );
}

export default Home;
