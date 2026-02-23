import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getLesson, getNotes, addNote, updateNote, deleteNote } from '../../services/api'
import LessonTab from './LessonTab'
import MathTab from './MathTab'
import DiagramTab from './DiagramTab'
import ChartTab from './ChartTab'
import QuizTab from './QuizTab'
import LiveAssistTab from './LiveAssistTab'
import YouTubeTab from './YouTubeTab'
import NotesPanel from './NotesPanel'
import { FileText, Sigma, Shapes, BarChart3, HelpCircle, Zap, Youtube, Eye } from 'lucide-react'
import { motion } from 'framer-motion'

const tabs = [
  { id: 'lesson', label: 'Lesson', icon: FileText },
  { id: 'math', label: 'Math', icon: Sigma },
  { id: 'diagram', label: 'Diagram', icon: Shapes },
  { id: 'chart', label: 'Chart', icon: BarChart3 },
  { id: 'quiz', label: 'Quiz', icon: HelpCircle },
  { id: 'live', label: 'Live', icon: Zap },
  { id: 'youtube', label: 'YouTube', icon: Youtube },
]

const TeacherWorkspace = () => {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('lesson')
  const [lesson, setLesson] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notesOpen, setNotesOpen] = useState(false)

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

  const renderTab = () => {
    if (!lesson) return null
    switch (activeTab) {
      case 'lesson': return <LessonTab lesson={lesson.content} />
      case 'math': return <MathTab math={lesson.math} />
      case 'diagram': return <DiagramTab diagram={lesson.diagram} />
      case 'chart': return <ChartTab chart={lesson.chart} />
      case 'quiz': return <QuizTab quiz={lesson.quiz} />
      case 'live': return <LiveAssistTab subject={lesson.subject} grade={lesson.grade} topic={lesson.topic} />
      case 'youtube': return <YouTubeTab subject={lesson.subject} grade={lesson.grade} topic={lesson.topic} />
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="flex">
        <div className="w-full">
          <div className="border-b border-border bg-bg-secondary px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h1 className="text-xl font-semibold text-text-primary">{lesson?.topic}</h1>
                <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-lg">{lesson?.subject}</span>
                <span className="px-2 py-1 bg-border text-text-secondary text-xs rounded-lg">{lesson?.grade}</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/student/${sessionId}`)}
                className="flex items-center gap-2 bg-accent hover:bg-accent/80 text-bg-primary px-4 py-2 rounded-xl font-medium"
              >
                <Eye className="w-4 h-4" />
                Student View
              </motion.button>
            </div>

            <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              >
                {renderTab()}
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={() => setNotesOpen(true)}
        className="fixed bottom-6 right-6 bg-primary hover:bg-primary-hover text-white px-4 py-3 rounded-xl font-medium shadow-lg flex items-center gap-2 z-40"
      >
        📝 Notes
      </button>

      <NotesPanel
        isOpen={notesOpen}
        onClose={() => setNotesOpen(false)}
        sessionId={sessionId}
      />
    </div>
  )
}

export default TeacherWorkspace
