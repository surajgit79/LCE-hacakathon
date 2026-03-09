import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Loader2 } from 'lucide-react'
import { useAuthContext } from '../../context/AuthContext'
import { createLesson } from '../../services/api'
import { useNavigate } from 'react-router-dom'

const subjects = ['Math', 'Science', 'English/Literature', 'History', 'Geography', 'Computer Science', 'Biology', 'Chemistry', 'Physics', 'Other']
const grades = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'Undergraduate']
const styles = ['Lecture', 'Discussion-Based', 'Socratic Method', 'Project-Based', 'Flipped Classroom']
const needs = [
  { id: 'dyslexia', label: 'Dyslexia Support' },
  { id: 'adhd', label: 'ADHD Support' },
  { id: 'ell', label: 'English Language Learner (ELL)' },
  { id: 'none', label: 'None / Standard' }
]

const ContextForm = ({ syllabusText, syllabusStructure, onBack }) => {
  const { user } = useAuthContext()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const hasTopicsFromSyllabus = syllabusStructure?.topics && syllabusStructure.topics.length > 0
  const [formData, setFormData] = useState({
    subject: syllabusStructure?.subject || '',
    grade: syllabusStructure?.grade_level || '',
    topic: '',
    selectedChapter: hasTopicsFromSyllabus ? syllabusStructure.topics[0] : '',
    curriculumStandard: '',
    teacherStyle: 'Lecture',
    studentNeeds: []
  })

  const statusMessages = [
    'Generating your lesson...',
    'Preparing math content...',
    'Drawing diagrams...',
    'Creating quiz questions...',
    'Almost ready...'
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    let msgIndex = 0
    const statusInterval = setInterval(() => {
      setStatusMessage(statusMessages[msgIndex])
      msgIndex = (msgIndex + 1) % statusMessages.length
    }, 2000)

    try {
      const topicToUse = hasTopicsFromSyllabus ? formData.selectedChapter : formData.topic
      const { data } = await createLesson({
        user_uid: user.uid,
        subject: formData.subject,
        grade: formData.grade,
        topic: topicToUse,
        curriculum_standard: formData.curriculumStandard,
        teacher_style: formData.teacherStyle,
        student_needs: formData.studentNeeds,
        syllabus_text: syllabusText
      })
      
      clearInterval(statusInterval)
      navigate(`/lesson/${data.session_id}`)
    } catch (e) {
      console.error(e)
      clearInterval(statusInterval)
    }
    setLoading(false)
  }

  const toggleNeed = (id) => {
    if (id === 'none') {
      setFormData({ ...formData, studentNeeds: [] })
    } else {
      const newNeeds = formData.studentNeeds.includes(id)
        ? formData.studentNeeds.filter(n => n !== id)
        : [...formData.studentNeeds, id]
      setFormData({ ...formData, studentNeeds: newNeeds.filter(n => n !== 'none') })
    }
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-bg-primary flex flex-col items-center justify-center z-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full mb-6"
        />
        <p className="text-xl text-text-primary font-medium">{statusMessage || 'Generating your lesson...'}</p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-2xl mx-auto"
    >
      <button onClick={onBack} className="text-text-secondary hover:text-text-primary mb-4">
        ← Back
      </button>
      
      <h2 className="text-2xl font-semibold text-text-primary mb-2">Lesson Context</h2>
      <p className="text-text-secondary mb-6">Tell us about what you want to teach</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {!hasTopicsFromSyllabus && (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-text-secondary text-sm mb-2">Subject *</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-bg-secondary border border-border rounded-xl px-4 py-2.5 text-text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                required
              >
                <option value="">Select subject</option>
                {subjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-text-secondary text-sm mb-2">Grade *</label>
              <select
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                className="w-full bg-bg-secondary border border-border rounded-xl px-4 py-2.5 text-text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                required
              >
                <option value="">Select grade</option>
                {grades.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
          </div>
        )}

        {hasTopicsFromSyllabus && (
          <div className="bg-bg-secondary border border-border rounded-xl p-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-text-disabled text-xs uppercase mb-1">Subject</p>
                <p className="text-text-primary font-medium">{syllabusStructure.subject}</p>
              </div>
              <div>
                <p className="text-text-disabled text-xs uppercase mb-1">Grade</p>
                <p className="text-text-primary font-medium">{syllabusStructure.grade_level}</p>
              </div>
            </div>
          </div>
        )}

        <div>
          <label className="block text-text-secondary text-sm mb-2">
            {hasTopicsFromSyllabus ? 'Select Chapter *' : 'Topic *'}
          </label>
          {hasTopicsFromSyllabus ? (
            <select
              value={formData.selectedChapter}
              onChange={(e) => setFormData({ ...formData, selectedChapter: e.target.value })}
              className="w-full bg-bg-secondary border border-border rounded-xl px-4 py-2.5 text-text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              required
            >
              <option value="">Select chapter</option>
              {syllabusStructure.topics.map((t, idx) => (
                <option key={idx} value={t}>{t}</option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              value={formData.topic}
              onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              placeholder="e.g., Newton's Laws of Motion"
              className="w-full bg-bg-secondary border border-border rounded-xl px-4 py-2.5 text-text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              required
            />
          )}
        </div>

        <div>
          <label className="block text-text-secondary text-sm mb-2">Curriculum Standard (optional)</label>
          <input
            type="text"
            value={formData.curriculumStandard}
            onChange={(e) => setFormData({ ...formData, curriculumStandard: e.target.value })}
            placeholder="e.g., NGSS HS-PS2-1"
            className="w-full bg-bg-secondary border border-border rounded-xl px-4 py-2.5 text-text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
          />
        </div>

        <div>
          <label className="block text-text-secondary text-sm mb-2">Teaching Style</label>
          <select
            value={formData.teacherStyle}
            onChange={(e) => setFormData({ ...formData, teacherStyle: e.target.value })}
            className="w-full bg-bg-secondary border border-border rounded-xl px-4 py-2.5 text-text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
          >
            {styles.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-text-secondary text-sm mb-2">Student Needs</label>
          <div className="flex flex-wrap gap-2">
            {needs.map(need => (
              <button
                key={need.id}
                type="button"
                onClick={() => toggleNeed(need.id)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                  formData.studentNeeds.includes(need.id)
                    ? 'bg-primary text-white'
                    : 'bg-bg-secondary border border-border text-text-secondary hover:border-primary'
                }`}
              >
                {need.label}
              </button>
            ))}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-3 rounded-xl font-medium"
        >
          Launch Engine
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </form>
    </motion.div>
  )
}

export default ContextForm
