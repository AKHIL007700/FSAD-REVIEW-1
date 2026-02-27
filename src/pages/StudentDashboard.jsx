import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import { supabase } from '../supabaseClient'
import '../styles/StudentDashboard.css'

function StudentDashboard() {
  const navigate = useNavigate()
  const { userProfile, signOut } = useAuth()
  const [studentRecords, setStudentRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (userProfile?.name) {
      fetchStudentRecords()
    }
  }, [userProfile])

  const fetchStudentRecords = async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('student_records')
        .select('*')
        .ilike('student_name', `%${userProfile.name}%`)
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError

      setStudentRecords(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  const getRecommendation = (performanceLevel, marks) => {
    switch (performanceLevel) {
      case 'Excellent':
        return {
          message: 'Outstanding performance! Keep up the excellent work.',
          tips: [
            'Continue maintaining your study schedule',
            'Consider helping peers who need assistance',
            'Challenge yourself with advanced topics',
            'Participate in academic competitions'
          ]
        }
      case 'Good':
        return {
          message: 'Great job! You are doing well. A little more effort can make you excellent.',
          tips: [
            'Focus on subjects where you scored lower',
            'Practice regular revision',
            'Set specific improvement goals',
            'Seek help from teachers when needed'
          ]
        }
      case 'Average':
        return {
          message: 'You can do better! Focus on consistent study habits.',
          tips: [
            'Create a daily study schedule',
            'Identify weak areas and work on them',
            'Practice more problems and exercises',
            'Join study groups for peer support',
            'Attend extra help sessions'
          ]
        }
      default:
        return {
          message: 'You need to work harder. Seek help from teachers and focus on fundamentals.',
          tips: [
            'Meet with your teachers regularly',
            'Build strong foundations in basics',
            'Dedicate more time to studying',
            'Use tutoring resources available',
            'Break down complex topics into smaller parts',
            'Practice daily and track your progress'
          ]
        }
    }
  }

  const getPerformanceClass = (level) => {
    switch (level) {
      case 'Excellent':
        return 'performance-excellent'
      case 'Good':
        return 'performance-good'
      case 'Average':
        return 'performance-average'
      default:
        return 'performance-needs-improvement'
    }
  }

  if (loading) {
    return (
      <div className="student-dashboard-container">
        <div className="loading">Loading your performance data...</div>
      </div>
    )
  }

  return (
    <div className="student-dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <h2>Student Dashboard</h2>
        </div>
        <div className="nav-user">
          <span>Welcome, {userProfile?.name || 'Student'}</span>
          <button onClick={handleSignOut} className="signout-btn">
            Sign Out
          </button>
        </div>
      </nav>

      <div className="student-content">
        {error && <div className="error-message">{error}</div>}

        {studentRecords.length === 0 ? (
          <div className="no-records">
            <h3>No Performance Records Found</h3>
            <p>Your teacher hasn't added any performance data for you yet.</p>
            <p>Check back later or contact your teacher.</p>
          </div>
        ) : (
          <>
            <div className="performance-overview">
              <h2>Your Performance Overview</h2>
              <p>Here's a summary of your academic performance</p>
            </div>

            {studentRecords.map((record) => {
              const recommendation = getRecommendation(
                record.performance_level,
                {
                  math: record.math_marks,
                  science: record.science_marks,
                  english: record.english_marks
                }
              )

              return (
                <div key={record.id} className="performance-card">
                  <div className="card-header">
                    <h3>{record.student_name}</h3>
                    <span className={`performance-badge ${getPerformanceClass(record.performance_level)}`}>
                      {record.performance_level}
                    </span>
                  </div>

                  <div className="marks-display">
                    <div className="subject-mark">
                      <span className="subject-label">Math</span>
                      <span className="mark-value">{record.math_marks}/100</span>
                    </div>
                    <div className="subject-mark">
                      <span className="subject-label">Science</span>
                      <span className="mark-value">{record.science_marks}/100</span>
                    </div>
                    <div className="subject-mark">
                      <span className="subject-label">English</span>
                      <span className="mark-value">{record.english_marks}/100</span>
                    </div>
                  </div>

                  <div className="totals-display">
                    <div className="total-item">
                      <span className="total-label">Total Marks</span>
                      <span className="total-value">{record.total_marks}/300</span>
                    </div>
                    <div className="total-item">
                      <span className="total-label">Average</span>
                      <span className="total-value">{record.average_marks}%</span>
                    </div>
                  </div>

                  <div className="recommendation-section">
                    <h4>Personalized Recommendation</h4>
                    <p className="recommendation-message">{recommendation.message}</p>

                    <h5>Tips for Improvement:</h5>
                    <ul className="tips-list">
                      {recommendation.tips.map((tip, index) => (
                        <li key={index}>{tip}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="record-date">
                    <small>
                      Recorded on: {new Date(record.created_at).toLocaleDateString()}
                    </small>
                  </div>
                </div>
              )
            })}
          </>
        )}
      </div>
    </div>
  )
}

export default StudentDashboard
