import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { generateExam, gradeExam } from '../../services/api'
import { ChevronLeft, ChevronRight, Clock, CheckCircle, XCircle, RotateCcw, ArrowLeft } from 'lucide-react'

const ExamTab = ({ sessionId, lesson }) => {
  const navigate = useNavigate()
  const [setup, setSetup] = useState(true)
  const [taking, setTaking] = useState(false)
  const [results, setResults] = useState(null)
  const [difficulty, setDifficulty] = useState('medium')
  const [numQuestions, setNumQuestions] = useState(5)
  const [questionTypes, setQuestionTypes] = useState(['mcq'])
  const [examData, setExamData] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timer, setTimer] = useState(0)

  const startExam = async () => {
    try {
      const { data } = await generateExam({
        session_id: sessionId,
        difficulty,
        num_questions: numQuestions,
        question_types: questionTypes
      })
      setExamData(data)
      setTaking(true)
      setAnswers({})
      setCurrentQuestion(0)
      setTimer(0)
    } catch (e) {
      console.error(e)
    }
  }

  const handleAnswer = (answer) => {
    setAnswers({ ...answers, [examData.questions[currentQuestion].id]: answer })
  }

  const submitExam = async () => {
    const answerList = Object.entries(answers).map(([qId, student_answer]) => ({
      question_id: parseInt(qId),
      student_answer
    }))
    
    try {
      const { data } = await gradeExam({
        exam_id: examData.exam_id,
        answers: answerList,
        session_id: sessionId
      })
      setResults(data)
      setTaking(false)
    } catch (e) {
      console.error(e)
    }
  }

  const formatTime = (s) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`
  }

  if (setup) {
    return (
      <div className="max-w-xl mx-auto">
        <div className="bg-bg-card border border-border rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-text-primary mb-6">Exam Setup</h2>
          
          <div className="mb-6">
            <label className="block text-text-secondary text-sm mb-2">Difficulty</label>
            <div className="flex gap-2">
              {['easy', 'medium', 'hard'].map(d => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium capitalize transition-all ${
                    difficulty === d
                      ? 'bg-primary text-white'
                      : 'bg-bg-secondary border border-border text-text-secondary'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-text-secondary text-sm mb-2">Number of Questions: {numQuestions}</label>
            <input
              type="range"
              min="5"
              max="20"
              value={numQuestions}
              onChange={(e) => setNumQuestions(parseInt(e.target.value))}
              className="w-full accent-primary"
            />
          </div>

          <div className="mb-6">
            <label className="block text-text-secondary text-sm mb-2">Question Types</label>
            <div className="flex gap-2 flex-wrap">
              {[
                { id: 'mcq', label: 'MCQ' },
                { id: 'short_answer', label: 'Short Answer' },
                { id: 'true_false', label: 'True/False' }
              ].map(type => (
                <button
                  key={type.id}
                  onClick={() => setQuestionTypes([type.id])}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    questionTypes.includes(type.id)
                      ? 'bg-primary text-white'
                      : 'bg-bg-secondary border border-border text-text-secondary'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-warning/10 border border-warning/30 rounded-xl p-4 mb-6">
            <p className="text-warning text-sm">⚠️ Once started, the timer will begin. Complete all questions before submitting.</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={startExam}
            className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-xl font-medium"
          >
            Start Exam
          </motion.button>
        </div>
      </div>
    )
  }

  if (results) {
    const { total_marks, obtained_marks, percentage, grade, results: resultsList } = results
    
    return (
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-bg-card border border-border rounded-2xl p-8 text-center mb-6"
        >
          <div className="w-32 h-32 mx-auto mb-4 relative">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="64" cy="64" r="56" stroke="#2E2E45" strokeWidth="8" fill="none" />
              <circle
                cx="64" cy="64" r="56"
                stroke={grade === 'A' ? '#4CAF82' : grade === 'F' ? '#FF5C5C' : '#7C5CFC'}
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${(percentage / 100) * 352} 352`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-3xl font-bold ${
                grade === 'A' ? 'text-success' :
                grade === 'F' ? 'text-danger' :
                'text-primary'
              }`}>{grade}</span>
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-text-primary mb-2">
            {obtained_marks} / {total_marks}
          </h2>
          <p className="text-text-secondary mb-4">{percentage}%</p>
          <p className="text-lg text-text-primary">
            {percentage >= 70 ? 'Well done!' : percentage >= 50 ? 'Good effort!' : 'Keep practicing!'}
          </p>
        </motion.div>

        <div className="space-y-3 mb-6">
          {resultsList?.map((r, i) => (
            <div key={i} className="bg-bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-text-secondary text-sm">Q{r.question_id}</span>
                {r.is_correct !== undefined && (
                  r.is_correct ? (
                    <CheckCircle className="w-4 h-4 text-success" />
                  ) : (
                    <XCircle className="w-4 h-4 text-danger" />
                  )
                )}
                <span className="text-text-disabled text-xs ml-auto">{r.marks_awarded}/{r.max_marks} marks</span>
              </div>
              {r.feedback && (
                <p className="text-text-secondary text-sm">{r.feedback}</p>
              )}
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate(`/lesson/${sessionId}`)}
            className="flex-1 bg-bg-secondary border border-border text-text-primary py-3 rounded-xl font-medium"
          >
            Review Lesson
          </button>
          <button
            onClick={() => { setSetup(true); setResults(null); }}
            className="flex-1 bg-primary hover:bg-primary-hover text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Retake Exam
          </button>
        </div>
      </div>
    )
  }

  const question = examData?.questions[currentQuestion]
  const totalQuestions = examData?.questions?.length || 0
  const answeredCount = Object.keys(answers).length

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-bg-card border border-border rounded-xl p-4 mb-6 flex items-center justify-between">
        <div>
          <span className="text-text-secondary">Question {currentQuestion + 1} of {totalQuestions}</span>
          <div className="flex gap-1 mt-1">
            {Array.from({ length: totalQuestions }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentQuestion(i)}
                className={`w-2 h-2 rounded-full ${
                  answers[examData.questions[i]?.id] ? 'bg-primary' : 'bg-border'
                }`}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-text-secondary">
            <Clock className="w-4 h-4" />
            {formatTime(timer)}
          </div>
          <button
            onClick={submitExam}
            className={`px-4 py-2 rounded-xl font-medium ${
              answeredCount === totalQuestions
                ? 'bg-danger hover:bg-danger/80 text-white'
                : 'bg-bg-secondary text-text-disabled'
            }`}
          >
            Submit
          </button>
        </div>
      </div>

      <div className="bg-bg-card border border-border rounded-2xl p-8">
        <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-lg mb-4 inline-block">
          {question?.type.toUpperCase()} • {question?.marks} marks
        </span>
        <h3 className="text-xl font-semibold text-text-primary mb-6">{question?.question}</h3>

        {question?.type === 'mcq' && (
          <div className="space-y-3">
            {question.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt.charAt(0))}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  answers[question.id] === opt.charAt(0)
                    ? 'bg-primary/20 border-primary text-primary'
                    : 'bg-bg-secondary border-border text-text-secondary hover:border-primary/50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {question?.type === 'true_false' && (
          <div className="flex gap-3">
            {['True', 'False'].map(opt => (
              <button
                key={opt}
                onClick={() => handleAnswer(opt)}
                className={`flex-1 py-4 rounded-xl border font-medium transition-all ${
                  answers[question.id] === opt
                    ? 'bg-primary/20 border-primary text-primary'
                    : 'bg-bg-secondary border-border text-text-secondary hover:border-primary/50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {question?.type === 'short_answer' && (
          <textarea
            value={answers[question.id] || ''}
            onChange={(e) => handleAnswer(e.target.value)}
            placeholder="Type your answer here..."
            className="w-full bg-bg-secondary border border-border rounded-xl p-4 text-text-primary h-40 resize-none focus:border-primary outline-none"
          />
        )}
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          disabled={currentQuestion === 0}
          className="flex items-center gap-2 px-4 py-2 bg-bg-secondary border border-border rounded-xl text-text-secondary disabled:opacity-50"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>
        <button
          onClick={() => setCurrentQuestion(Math.min(totalQuestions - 1, currentQuestion + 1))}
          disabled={currentQuestion === totalQuestions - 1}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-xl font-medium disabled:opacity-50"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default ExamTab
