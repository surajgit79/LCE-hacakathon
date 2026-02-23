import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import StudentWorkspace from '../components/student/StudentWorkspace'

const StudentView = () => {
  const { sessionId } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    if (!sessionId) {
      navigate('/dashboard')
    }
  }, [sessionId, navigate])

  if (!sessionId) return null

  return <StudentWorkspace />
}

export default StudentView
