import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import '../styles/Dashboard.css'

function TeacherDashboard() {
  const navigate = useNavigate()
  const { userProfile, signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <h2>Teacher Dashboard</h2>
        </div>
        <div className="nav-user">
          <span>Welcome, {userProfile?.name || 'Teacher'}</span>
          <button onClick={handleSignOut} className="signout-btn">
            Sign Out
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="welcome-section">
          <h1>Welcome to Your Dashboard</h1>
          <p>Manage student records and generate comprehensive performance reports</p>
        </div>

        <div className="dashboard-cards">
          <div className="dashboard-card" onClick={() => navigate('/teacher/add-student')}>
            <div className="card-icon">📝</div>
            <h3>Add Student Data</h3>
            <p>Record new student performance data including marks for Math, Science, and English</p>
            <button className="card-btn">Add Student</button>
          </div>

          <div className="dashboard-card" onClick={() => navigate('/teacher/reports')}>
            <div className="card-icon">📊</div>
            <h3>View Reports</h3>
            <p>Access comprehensive reports with performance analytics and insights</p>
            <button className="card-btn">View Reports</button>
          </div>
        </div>

        <div className="info-section">
          <h3>Quick Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <h4>Performance Levels</h4>
              <ul>
                <li>Excellent: Average ≥ 75</li>
                <li>Good: Average ≥ 60</li>
                <li>Average: Average ≥ 40</li>
                <li>Needs Improvement: Average &lt; 40</li>
              </ul>
            </div>
            <div className="info-item">
              <h4>System Features</h4>
              <ul>
                <li>Real-time data updates</li>
                <li>Automated calculations</li>
                <li>Comprehensive reporting</li>
                <li>Student-specific insights</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeacherDashboard
