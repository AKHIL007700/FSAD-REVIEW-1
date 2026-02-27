import { useNavigate } from 'react-router-dom'
import '../styles/Home.css'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">Student Performance Analytics</h1>
        <h2 className="home-subtitle">& Reporting System</h2>

        <p className="home-description">
          A comprehensive platform designed to track and analyze student academic performance.
          Teachers can manage student records, generate detailed reports, and monitor progress.
          Students can access their performance data and receive personalized recommendations
          to improve their academic outcomes.
        </p>

        <div className="login-section">
          <h3>Select Your Role</h3>
          <div className="button-group">
            <button
              className="login-btn teacher-btn"
              onClick={() => navigate('/teacher/signin')}
            >
              Teacher Login
            </button>
            <button
              className="login-btn student-btn"
              onClick={() => navigate('/student/signin')}
            >
              Student Login
            </button>
          </div>
        </div>

        <div className="features">
          <div className="feature-card">
            <h4>Performance Tracking</h4>
            <p>Track student progress across multiple subjects with detailed analytics</p>
          </div>
          <div className="feature-card">
            <h4>Automated Reports</h4>
            <p>Generate comprehensive performance reports with calculated metrics</p>
          </div>
          <div className="feature-card">
            <h4>Personalized Insights</h4>
            <p>Receive tailored recommendations based on performance levels</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
