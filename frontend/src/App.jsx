import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ClassroomProvider } from './context/ClassroomContext'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import NewLesson from './pages/NewLesson'
import TeacherView from './pages/TeacherView'
import StudentView from './pages/StudentView'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/auth/ProtectedRoute'

function App() {
  return (
    <AuthProvider>
      <ClassroomProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/new-lesson" element={
              <ProtectedRoute>
                <NewLesson />
              </ProtectedRoute>
            } />
            <Route path="/lesson/:sessionId" element={
              <ProtectedRoute>
                <TeacherView />
              </ProtectedRoute>
            } />
            <Route path="/student/:sessionId" element={
              <ProtectedRoute>
                <StudentView />
              </ProtectedRoute>
            } />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ClassroomProvider>
    </AuthProvider>
  )
}

export default App
