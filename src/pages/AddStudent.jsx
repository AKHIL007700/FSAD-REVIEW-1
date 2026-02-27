import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import { supabase } from '../supabaseClient'
import '../styles/Form.css'

function AddStudent() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    studentName: '',
    mathMarks: '',
    scienceMarks: '',
    englishMarks: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const value = e.target.value
    setFormData({
      ...formData,
      [e.target.name]: value
    })
  }

  const calculatePerformanceLevel = (average) => {
    if (average >= 75) return 'Excellent'
    if (average >= 60) return 'Good'
    if (average >= 40) return 'Average'
    return 'Needs Improvement'
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const math = parseInt(formData.mathMarks)
    const science = parseInt(formData.scienceMarks)
    const english = parseInt(formData.englishMarks)

    if (math < 0 || math > 100 || science < 0 || science > 100 || english < 0 || english > 100) {
      setError('Marks must be between 0 and 100')
      return
    }

    const total = math + science + english
    const average = (total / 3).toFixed(2)
    const performanceLevel = calculatePerformanceLevel(parseFloat(average))

    setLoading(true)

    try {
      const { error: insertError } = await supabase
        .from('student_records')
        .insert([{
          student_name: formData.studentName,
          math_marks: math,
          science_marks: science,
          english_marks: english,
          total_marks: total,
          average_marks: average,
          performance_level: performanceLevel,
          teacher_id: user.id
        }])

      if (insertError) throw insertError

      setSuccess('Student record added successfully!')
      setFormData({
        studentName: '',
        mathMarks: '',
        scienceMarks: '',
        englishMarks: ''
      })

      setTimeout(() => {
        navigate('/teacher/reports')
      }, 2000)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="form-container">
      <div className="form-header">
        <button className="back-btn" onClick={() => navigate('/teacher/dashboard')}>
          ← Back to Dashboard
        </button>
        <h2>Add Student Performance Data</h2>
      </div>

      <div className="form-card">
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit} className="student-form">
          <div className="form-group">
            <label htmlFor="studentName">Student Name</label>
            <input
              id="studentName"
              type="text"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              placeholder="Enter student's full name"
              required
            />
          </div>

          <div className="marks-grid">
            <div className="form-group">
              <label htmlFor="mathMarks">Math Marks</label>
              <input
                id="mathMarks"
                type="number"
                name="mathMarks"
                value={formData.mathMarks}
                onChange={handleChange}
                placeholder="0-100"
                min="0"
                max="100"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="scienceMarks">Science Marks</label>
              <input
                id="scienceMarks"
                type="number"
                name="scienceMarks"
                value={formData.scienceMarks}
                onChange={handleChange}
                placeholder="0-100"
                min="0"
                max="100"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="englishMarks">English Marks</label>
              <input
                id="englishMarks"
                type="number"
                name="englishMarks"
                value={formData.englishMarks}
                onChange={handleChange}
                placeholder="0-100"
                min="0"
                max="100"
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Saving...' : 'Save Student Record'}
            </button>
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate('/teacher/dashboard')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddStudent
