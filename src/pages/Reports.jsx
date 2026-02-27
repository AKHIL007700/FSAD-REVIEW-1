import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import '../styles/Reports.css'

function Reports() {
  const navigate = useNavigate()
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('student_records')
        .select('*')
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError

      setStudents(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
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
      <div className="reports-container">
        <div className="loading">Loading reports...</div>
      </div>
    )
  }

  return (
    <div className="reports-container">
      <div className="reports-header">
        <button className="back-btn" onClick={() => navigate('/teacher/dashboard')}>
          ← Back to Dashboard
        </button>
        <h2>Student Performance Reports</h2>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="reports-content">
        {students.length === 0 ? (
          <div className="no-data">
            <p>No student records found</p>
            <button onClick={() => navigate('/teacher/add-student')} className="add-btn">
              Add First Student
            </button>
          </div>
        ) : (
          <>
            <div className="reports-summary">
              <div className="summary-card">
                <h3>{students.length}</h3>
                <p>Total Students</p>
              </div>
              <div className="summary-card">
                <h3>
                  {students.filter((s) => s.performance_level === 'Excellent').length}
                </h3>
                <p>Excellent</p>
              </div>
              <div className="summary-card">
                <h3>{students.filter((s) => s.performance_level === 'Good').length}</h3>
                <p>Good</p>
              </div>
              <div className="summary-card">
                <h3>
                  {students.filter((s) => s.performance_level === 'Needs Improvement').length}
                </h3>
                <p>Needs Improvement</p>
              </div>
            </div>

            <div className="table-container">
              <table className="reports-table">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Math</th>
                    <th>Science</th>
                    <th>English</th>
                    <th>Total</th>
                    <th>Average</th>
                    <th>Performance Level</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id}>
                      <td className="student-name">{student.student_name}</td>
                      <td>{student.math_marks}</td>
                      <td>{student.science_marks}</td>
                      <td>{student.english_marks}</td>
                      <td className="total-marks">{student.total_marks}</td>
                      <td className="average-marks">{student.average_marks}</td>
                      <td>
                        <span className={`performance-badge ${getPerformanceClass(student.performance_level)}`}>
                          {student.performance_level}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Reports
