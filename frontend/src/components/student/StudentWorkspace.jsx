import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getLesson, adaptLesson } from '../../services/api'
import StandardView from './StandardView'
import DyslexiaMode from './DyslexiaMode'
import ADHDMode from './ADHDMode'
import ExamTab from './ExamTab'
import { BookOpen, Brain, Zap, FileText, ArrowLeft } from 'lucide-react'
import { motion } from 'framer-motion'

const modes = [
  { id: 'standard', label: 'Standard', icon: BookOpen },
  { id: 'dyslexia', label: 'Dyslexia Mode', icon: Brain },
  { id: 'adhd', label: 'ADHD Mode', icon: Zap },
  { id: 'exam', label: 'Take Exam', icon: FileText },
]

const StudentWorkspace = () => {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const [lesson, setLesson] = useState(null)
  const [mode, setMode] = useState('standard')
  const [loading, setLoading] = useState(true)
  const [adapting, setAdapting] = useState(false)

  useEffect(() => {
    loadLesson()
  }, [sessionId])

  const loadLesson = async () => {
    try {
      const { data } = await getLesson(sessionId)
      setLesson(data)
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  const handleModeChange = async (newMode) => {
    if (newMode === 'exam') {
      setMode('exam')
      return
    }
    
    if (newMode === 'dyslexia' && !lesson?.adaptive?.dyslexia) {
      setAdapting(true)
      try {
        const { data } = await adaptLesson({ session_id: sessionId, mode: 'dyslexia' })
        setLesson({ ...lesson, adaptive: { ...lesson.adaptive, dyslexia: data.dyslexia } })
      } catch (e) {}
      setAdapting(false)
    }
    
    if (newMode === 'adhd' && !lesson?.adaptive?.adhd) {
      setAdapting(true)
      try {
        const { data } = await adaptLesson({ session_id: sessionId, mode: 'adhd' })
        setLesson({ ...lesson, adaptive: { ...lesson.adaptive, adhd: data.adhd } })
      } catch (e) {}
      setAdapting(false)
    }
    
    setMode(newMode)
  }

  const renderContent = () => {
    if (loading || adapting) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )
    }

    if (!lesson) return <div className="text-text-secondary">Lesson not found</div>

    switch (mode) {
      case 'standard':
        return <StandardView lesson={lesson} />
      case 'dyslexia':
        return <DyslexiaMode lesson={lesson} />
      case 'adhd':
        return <ADHDMode lesson={lesson} />
      case 'exam':
        return <ExamTab sessionId={sessionId} lesson={lesson} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="border-b border-border bg-bg-secondary px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => navigate(`/lesson/${sessionId}`)}
            className="flex items-center gap-2 text-text-secondary hover:text-text-primary"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Teacher View
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {modes.map(m => (
            <button
              key={m.id}
              onClick={() => handleModeChange(m.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                mode === m.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
              }`}
            >
              <m.icon className="w-4 h-4" />
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        {mode === 'exam' ? renderContent() : (
          <motion.div
            key={mode}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default StudentWorkspace
