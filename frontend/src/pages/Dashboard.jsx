import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthContext } from '../context/AuthContext'
import { getLessonHistory, toggleSaveLesson, deleteLesson } from '../services/api'
import { Plus, BookOpen, Bookmark, FileText, ClipboardCheck, Search, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'
import Badge from '../components/shared/Badge'
import EmptyState from '../components/shared/EmptyState'

const Dashboard = () => {
  const { user } = useAuthContext()
  const navigate = useNavigate()
  const [lessons, setLessons] = useState([])
  const [stats, setStats] = useState({ total_lessons: 0, saved_lessons: 0, total_notes: 0, total_exams: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadLessons()
    }
  }, [user])

  const loadLessons = async () => {
    try {
      const { data } = await getLessonHistory(user.uid)
      setLessons(data || [])
      setStats({
        total_lessons: data?.length || 0,
        saved_lessons: data?.filter(l => l.is_saved).length || 0,
        total_notes: 0,
        total_exams: 0
      })
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  const handleSave = async (e, sessionId) => {
    e.stopPropagation()
    try {
      const { data } = await toggleSaveLesson(sessionId)
      setLessons(lessons.map(l => 
        l.session_id === sessionId ? { ...l, is_saved: data.is_saved } : l
      ))
    } catch (e) {}
  }

  const handleDelete = async (e, sessionId) => {
    e.stopPropagation()
    if (confirm('Delete this lesson?')) {
      try {
        await deleteLesson(sessionId)
        setLessons(lessons.filter(l => l.session_id !== sessionId))
      } catch (e) {}
    }
  }

  const statCards = [
    { icon: BookOpen, label: 'Total Lessons', value: stats.total_lessons, color: 'primary' },
    { icon: Bookmark, label: 'Saved Lessons', value: stats.saved_lessons, color: 'accent' },
    { icon: FileText, label: 'Notes Written', value: stats.total_notes, color: 'warning' },
    { icon: ClipboardCheck, label: 'Exams Taken', value: stats.total_exams, color: 'success' },
  ]

  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="container mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            {user?.photoURL && (
              <img src={user.photoURL} alt="" className="w-12 h-12 rounded-full border-2 border-primary" />
            )}
            <div>
              <h1 className="text-2xl font-semibold text-text-primary">
                Good morning, {user?.displayName?.split(' ')[0] || 'Teacher'}
              </h1>
              <p className="text-text-secondary text-sm">Ready to create something amazing?</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/new-lesson')}
            className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-medium transition-all"
          >
            <Plus className="w-5 h-5" />
            New Lesson
          </motion.button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-bg-card border border-border rounded-2xl p-4"
            >
              <div className={`w-10 h-10 rounded-xl bg-${stat.color}/20 flex items-center justify-center mb-3`}>
                <stat.icon className={`w-5 h-5 text-${stat.color}`} />
              </div>
              <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
              <p className="text-text-secondary text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <h2 className="text-xl font-semibold text-text-primary mb-4">Lesson History</h2>

        {lessons.length === 0 && !loading ? (
          <EmptyState
            icon={BookOpen}
            title="No lessons yet"
            description="Create your first lesson to get started"
            action={
              <motion.button
                whileHover={{ scale: 1.02 }}
                onClick={() => navigate('/new-lesson')}
                className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-medium"
              >
                Create First Lesson
              </motion.button>
            }
          />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lessons.map((lesson, i) => (
              <motion.div
                key={lesson.session_id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => navigate(`/lesson/${lesson.session_id}`)}
                className="bg-bg-card border border-border rounded-2xl p-5 cursor-pointer hover:border-primary/50 transition-all group"
              >
                <div className="flex justify-between items-start mb-3">
                  <Badge variant="primary">{lesson.subject}</Badge>
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => handleSave(e, lesson.session_id)}
                      className={`p-1.5 rounded-lg transition-colors ${lesson.is_saved ? 'text-warning' : 'text-text-disabled hover:text-warning'}`}
                    >
                      <Bookmark className={`w-4 h-4 ${lesson.is_saved ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={(e) => handleDelete(e, lesson.session_id)}
                      className="p-1.5 rounded-lg text-text-disabled hover:text-danger opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <h3 className="font-semibold text-text-primary mb-1">{lesson.topic}</h3>
                <p className="text-text-secondary text-sm mb-2">{lesson.grade}</p>
                <p className="text-text-disabled text-xs">
                  {new Date(lesson.created_at).toLocaleDateString()}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
