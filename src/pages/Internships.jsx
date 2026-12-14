
import { useState } from 'react';
import {
  BriefcaseBusiness,
  MapPin,
  Plus,
  Send,
  CheckCircle,
  Building2
} from 'lucide-react';

function Internships() {
  const currentUser = JSON.parse(
    localStorage.getItem('edubridge_current_user') || 'null'
  );

  const [internships, setInternships] = useState(() =>
    JSON.parse(localStorage.getItem('edubridge_internships') || '[]')
  );

  const [applications, setApplications] = useState(() =>
    JSON.parse(
      localStorage.getItem('edubridge_internship_applications') || '[]'
    )
  );

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    mode: 'Remote',
    description: ''
  });

  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [modeFilter, setModeFilter] = useState('All');

  const isAdmin = currentUser?.role === 'admin';
  const isStudent = currentUser?.role === 'student';

  const saveInternships = (updated) => {
    setInternships(updated);
    localStorage.setItem(
      'edubridge_internships',
      JSON.stringify(updated)
    );
  };

  const saveApplications = (updated) => {
    setApplications(updated);
    localStorage.setItem(
      'edubridge_internship_applications',
      JSON.stringify(updated)
    );
  };

  const createInternship = (e) => {
    e.preventDefault();

    const internship = {
      id: crypto.randomUUID(),
      ...formData,
      createdAt: new Date().toISOString()
    };

    saveInternships([internship, ...internships]);

    setFormData({
      title: '',
      company: '',
      location: '',
      mode: 'Remote',
      description: ''
    });

    alert('Internship posted successfully!');
  };

  const applyForInternship = (internship) => {
    const alreadyApplied = applications.some(
      (item) =>
        String(item.internshipId) === String(internship.id) &&
        String(item.studentId) === String(currentUser.id)
    );

    if (alreadyApplied) {
      alert('You have already applied for this internship.');
      return;
    }

    const application = {
      id: crypto.randomUUID(),
      internshipId: internship.id,
      internshipTitle: internship.title,
      company: internship.company,
      studentId: currentUser.id,
      studentName: currentUser.fullName,
      studentEmail: currentUser.email,
      status: 'Applied',
      appliedAt: new Date().toISOString()
    };

    saveApplications([application, ...applications]);

    alert('Your internship application has been submitted!');
  };

  const updateApplicationStatus = (applicationId, status) => {
    const updated = applications.map((item) =>
      item.id === applicationId ? { ...item, status } : item
    );

    saveApplications(updated);
  };

  const filteredInternships = internships.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.company.toLowerCase().includes(search.toLowerCase());

    const matchesLocation = item.location
      .toLowerCase()
      .includes(locationFilter.toLowerCase());

    const matchesMode =
      modeFilter === 'All' || item.mode === modeFilter;

    return matchesSearch && matchesLocation && matchesMode;
  });

  const myApplications = applications.filter(
    (item) => String(item.studentId) === String(currentUser?.id)
  );

  if (!currentUser || (!isAdmin && !isStudent)) {
    return (
      <div className="page-container">
        <h2>Please log in to access internships.</h2>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <BriefcaseBusiness size={32} />
        <h1>Internship Opportunities</h1>
        <p>Discover opportunities and build your career with EduBridge.</p>
      </div>

      {isAdmin && (
        <section className="dashboard-card">
          <h2><Plus size={20} /> Post New Internship</h2>

          <form onSubmit={createInternship}>
            <input
              type="text"
              placeholder="Internship title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Company name"
              value={formData.company}
              onChange={(e) =>
                setFormData({ ...formData, company: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Location (e.g. Kolkata)"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              required
            />

            <label>Work Mode</label>
            <select
              value={formData.mode}
              onChange={(e) =>
                setFormData({ ...formData, mode: e.target.value })
              }
            >
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </select>

            <textarea
              placeholder="Internship description and requirements"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              required
            />

            <button type="submit">
              <Plus size={16} /> Post Internship
            </button>
          </form>
        </section>
      )}

      <section>
        <h2>Explore Internships</h2>

        <div className="dashboard-card">
          <input
            type="text"
            placeholder="Search by title or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <input
            type="text"
            placeholder="Filter by location..."
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
          />

          <select
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value)}
          >
            <option value="All">All Work Modes</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
        </div>

        {filteredInternships.length === 0 ? (
          <p>No matching internships found.</p>
        ) : (
          filteredInternships.map((internship) => {
            const applied = applications.some(
              (item) =>
                String(item.internshipId) === String(internship.id) &&
                String(item.studentId) === String(currentUser.id)
            );

            return (
              <div className="dashboard-card" key={internship.id}>
                <h3>{internship.title}</h3>

                <p>
                  <Building2 size={16} /> {internship.company}
                </p>

                <p>
                  <MapPin size={16} /> {internship.location}
                </p>

                <p><strong>Work Mode:</strong> {internship.mode}</p>

                <p>{internship.description}</p>

                {isStudent && (
                  <button
                    onClick={() => applyForInternship(internship)}
                    disabled={applied}
                  >
                    {applied ? (
                      <>
                        <CheckCircle size={16} /> Applied
                      </>
                    ) : (
                      <>
                        <Send size={16} /> Apply Now
                      </>
                    )}
                  </button>
                )}
              </div>
            );
          })
        )}
      </section>

      {isStudent && (
        <section className="dashboard-card">
          <h2>My Internship Applications</h2>

          {myApplications.length === 0 ? (
            <p>You haven't applied for any internships yet.</p>
          ) : (
            myApplications.map((item) => (
              <div key={item.id}>
                <h3>{item.internshipTitle}</h3>
                <p>{item.company}</p>
                <p><strong>Status:</strong> {item.status}</p>
                <hr />
              </div>
            ))
          )}
        </section>
      )}

      {isAdmin && (
        <section className="dashboard-card">
          <h2>Student Applications</h2>

          {applications.length === 0 ? (
            <p>No applications received yet.</p>
          ) : (
            applications.map((item) => (
              <div key={item.id}>
                <h3>{item.internshipTitle}</h3>
                <p><strong>Student:</strong> {item.studentName}</p>
                <p><strong>Email:</strong> {item.studentEmail}</p>
                <p><strong>Company:</strong> {item.company}</p>
                <p><strong>Status:</strong> {item.status}</p>

                <label>Update Application Status</label>

                <select
                  value={item.status}
                  onChange={(e) =>
                    updateApplicationStatus(item.id, e.target.value)
                  }
                >
                  <option value="Applied">Applied</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>

                <hr />
              </div>
            ))
          )}
        </section>
      )}
    </div>
  );
}

export default Internships;
