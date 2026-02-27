import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './AuthContext'
import ProtectedRoute from './ProtectedRoute'
import Home from './pages/Home'
import TeacherSignIn from './pages/TeacherSignIn'
import TeacherSignUp from './pages/TeacherSignUp'
import StudentSignIn from './pages/StudentSignIn'
import StudentSignUp from './pages/StudentSignUp'
import TeacherDashboard from './pages/TeacherDashboard'
import AddStudent from './pages/AddStudent'
import Reports from './pages/Reports'
import StudentDashboard from './pages/StudentDashboard'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/teacher/signin" element={<TeacherSignIn />} />
          <Route path="/teacher/signup" element={<TeacherSignUp />} />
          <Route path="/student/signin" element={<StudentSignIn />} />
          <Route path="/student/signup" element={<StudentSignUp />} />

          <Route
            path="/teacher/dashboard"
            element={
              <ProtectedRoute requiredRole="teacher">
                <TeacherDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/add-student"
            element={
              <ProtectedRoute requiredRole="teacher">
                <AddStudent />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/reports"
            element={
              <ProtectedRoute requiredRole="teacher">
                <Reports />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute requiredRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
