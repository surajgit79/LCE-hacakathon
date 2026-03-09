import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getLesson } from '../../services/api'
import { useAuthContext } from '../../context/AuthContext'
import LessonContent from './LessonContent'
import MathTab from './MathTab'
import DiagramTab from './DiagramTab'
import ChartTab from './ChartTab'
import QuizTab from './QuizTab'
import LiveAssistTab from './LiveAssistTab'
import YouTubePanel from './YouTubePanel'
import NotesPanel from './NotesPanel'
import { Eye, Plus, BookOpen, LogOut, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const TeacherWorkspace = () => {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const { user, logout } = useAuthContext()
  const [activeTab, setActiveTab] = useState('lesson')
  const [lesson, setLesson] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notesOpen, setNotesOpen] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState(null)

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

  const renderContent = () => {
    if (!lesson) return null
    switch (activeTab) {
      case 'lesson':
        return (
          <LessonContent
            lesson={lesson.content}
            onTopicClick={setSelectedTopic}
          />
        )
      case 'math':
        return <MathTab math={lesson.math} />
      case 'diagram':
        return <DiagramTab diagram={lesson.diagram} />
      case 'chart':
        return <ChartTab chart={lesson.chart} />
      case 'quiz':
        return <QuizTab quiz={lesson.quiz} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-bg-primary">
      <nav className="bg-bg-secondary px-6 py-3 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1
              onClick={() => navigate('/dashboard')}
              className="text-xl font-bold text-primary cursor-pointer"
            >
              LCE
            </h1>
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                Dashboard
              </button>
              <button
                onClick={() => navigate('/new-lesson')}
                className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                <Plus className="w-4 h-4" />
                New Lesson
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-text-secondary text-sm">{lesson?.topic}</span>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/student/${sessionId}`)}
              className="flex items-center gap-2 bg-accent hover:bg-accent/80 text-bg-primary px-3 py-1.5 rounded-lg text-sm font-medium"
            >
              <Eye className="w-4 h-4" />
              Student View
            </motion.button>
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt=""
                className="w-8 h-8 rounded-full border border-border cursor-pointer"
                onClick={logout}
              />
            ) : (
              <button
                onClick={logout}
                className="flex items-center gap-2 text-text-secondary hover:text-text-primary"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </nav>

      <div className="flex h-[calc(100vh-56px)]">
        <div className="w-72 lg:w-80 bg-bg-secondary flex flex-col flex-shrink-0">
          <LiveAssistTab subject={lesson?.subject} grade={lesson?.grade} topic={lesson?.topic} />
        </div>

        <div className="flex-1 overflow-y-auto p-4 lg:p-6">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto"
            >
              {renderContent()}
            </motion.div>
          )}
        </div>

        <div className="hidden lg:flex w-80 xl:w-96 bg-bg-secondary p-4 overflow-hidden flex-col flex-shrink-0">
          <YouTubePanel subject={lesson?.subject} grade={lesson?.grade} topic={lesson?.topic} />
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

      <AnimatePresence>
        {selectedTopic && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedTopic(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-bg-card rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-bg-card p-5 border-b border-border">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-text-primary">{selectedTopic.heading}</h3>
                  <button
                    onClick={() => setSelectedTopic(null)}
                    className="p-1.5 hover:bg-bg-secondary rounded-lg"
                  >
                    <X className="w-5 h-5 text-text-secondary" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="prose prose-sm max-w-none">
                  {selectedTopic.content.split('\n\n').map((para, idx) => (
                    <p key={idx} className="text-text-secondary leading-relaxed mb-4 text-base">
                      {para}
                    </p>
                  ))}
                </div>
                {selectedTopic.example && (
                  <div className="mt-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-5">
                    <p className="text-sm font-semibold text-primary mb-2">📝 Example</p>
                    <p className="text-text-primary leading-relaxed">{selectedTopic.example}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default TeacherWorkspace
