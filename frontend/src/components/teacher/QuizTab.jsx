import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, HelpCircle } from 'lucide-react'

const QuizTab = ({ quiz }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const [score, setScore] = useState(0)

  if (!quiz || !quiz.length) return <div className="text-text-secondary">No quiz available</div>

  const question = quiz[currentQuestion]
  const isCorrect = selectedAnswer === question.correct_answer

  const handleSelect = (option) => {
    if (!showAnswer) {
      setSelectedAnswer(option.charAt(0))
    }
  }

  const handleReveal = () => {
    setShowAnswer(true)
    if (selectedAnswer === question.correct_answer) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    setCurrentQuestion(currentQuestion + 1)
    setSelectedAnswer(null)
    setShowAnswer(false)
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <span className="text-text-secondary">Question {currentQuestion + 1} of {quiz.length}</span>
        <span className="px-3 py-1 bg-primary/20 text-primary rounded-lg text-sm">
          Score: {score}/{currentQuestion + (showAnswer ? 1 : 0)}
        </span>
      </div>

      <div className="bg-bg-card border border-border rounded-2xl p-6 mb-6">
        <span className={`px-2 py-1 text-xs rounded-lg mb-3 inline-block ${
          question.difficulty === 'easy' ? 'bg-success/20 text-success' :
          question.difficulty === 'medium' ? 'bg-warning/20 text-warning' :
          'bg-danger/20 text-danger'
        }`}>
          {question.difficulty}
        </span>
        <h3 className="text-xl font-semibold text-text-primary mb-6">{question.question}</h3>

        <div className="space-y-3">
          {question.options.map((option, i) => {
            const letter = option.charAt(0)
            const isSelected = selectedAnswer === letter
            const isCorrectOption = showAnswer && letter === question.correct_answer

            return (
              <motion.button
                key={i}
                whileHover={{ scale: showAnswer ? 1 : 1.01 }}
                onClick={() => handleSelect(option)}
                disabled={showAnswer}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-center gap-3 ${
                  isCorrectOption
                    ? 'bg-success/20 border-success text-success'
                    : isSelected && showAnswer
                    ? 'bg-danger/20 border-danger text-danger'
                    : isSelected
                    ? 'bg-primary/20 border-primary text-primary'
                    : 'bg-bg-secondary border-border text-text-secondary hover:border-primary/50'
                }`}
              >
                {showAnswer ? (
                  isCorrectOption ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : isSelected ? (
                    <XCircle className="w-5 h-5" />
                  ) : (
                    <HelpCircle className="w-5 h-5" />
                  )
                ) : isSelected ? (
                  <CheckCircle className="w-5 h-5" />
                ) : null}
                {option}
              </motion.button>
            )
          })}
        </div>

        {showAnswer && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-bg-secondary rounded-xl"
          >
            <p className="text-text-primary font-medium mb-2">Explanation:</p>
            <p className="text-text-secondary">{question.explanation}</p>
          </motion.div>
        )}
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          disabled={currentQuestion === 0}
          className="px-4 py-2 bg-bg-secondary border border-border rounded-xl text-text-secondary disabled:opacity-50"
        >
          Previous
        </button>

        {!showAnswer ? (
          <button
            onClick={handleReveal}
            disabled={!selectedAnswer}
            className="px-5 py-2 bg-primary hover:bg-primary-hover text-white rounded-xl font-medium disabled:opacity-50"
          >
            Check Answer
          </button>
        ) : currentQuestion < quiz.length - 1 ? (
          <button
            onClick={handleNext}
            className="px-5 py-2 bg-primary hover:bg-primary-hover text-white rounded-xl font-medium"
          >
            Next Question
          </button>
        ) : (
          <button
            onClick={() => { setCurrentQuestion(0); setScore(0); setShowAnswer(false); setSelectedAnswer(null); }}
            className="px-5 py-2 bg-accent hover:bg-accent/80 text-bg-primary rounded-xl font-medium"
          >
            Restart Quiz
          </button>
        )}
      </div>
    </div>
  )
}

export default QuizTab
