import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import TeacherWorkspace from '../components/teacher/TeacherWorkspace'

const TeacherView = () => {
  const { sessionId } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    if (!sessionId) {
      navigate('/dashboard')
    }
  }, [sessionId, navigate])

  if (!sessionId) return null

  return <TeacherWorkspace />
}

export default TeacherView
