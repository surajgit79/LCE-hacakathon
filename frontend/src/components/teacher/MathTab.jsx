import { useState } from 'react'
import { BlockMath } from 'react-katex'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, Lightbulb } from 'lucide-react'

const MathTab = ({ math }) => {
  const [expandedProblem, setExpandedProblem] = useState(null)
  const [showSolution, setShowSolution] = useState({})

  if (!math) return <div className="text-text-secondary">No math content available</div>

  return (
    <div className="max-w-4xl">
      {math.equations && math.equations.length > 0 && (
        <div className="bg-bg-card border border-border rounded-2xl p-6 mb-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Key Equations</h3>
          <div className="space-y-4">
            {math.equations.map((eq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-text-secondary text-sm mb-2">{eq.label}</p>
                <div className="bg-bg-secondary rounded-xl p-4 overflow-x-auto">
                  <BlockMath math={eq.latex} />
                </div>
                {eq.description && (
                  <p className="text-text-disabled text-sm mt-2">{eq.description}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {math.step_by_step && math.step_by_step.length > 0 && (
        <div className="bg-bg-card border border-border rounded-2xl p-6 mb-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Step-by-Step Solution</h3>
          <div className="space-y-3">
            {math.step_by_step.map((step, i) => (
              <div key={i} className="flex gap-4">
                <span className="w-8 h-8 bg-primary/20 text-primary rounded-lg flex items-center justify-center font-semibold shrink-0">
                  {step.step_number}
                </span>
                <div className="flex-1">
                  <p className="text-text-secondary mb-1">{step.instruction}</p>
                  {step.latex && (
                    <div className="bg-bg-secondary rounded-lg p-2 inline-block">
                      <BlockMath math={step.latex} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {math.practice_problems && math.practice_problems.length > 0 && (
        <div className="bg-bg-card border border-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Practice Problems</h3>
          <div className="space-y-3">
            {math.practice_problems.map((problem, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-bg-secondary rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedProblem(expandedProblem === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <div>
                    <span className={`px-2 py-0.5 text-xs rounded-lg mr-2 ${
                      problem.difficulty === 'easy' ? 'bg-success/20 text-success' :
                      problem.difficulty === 'medium' ? 'bg-warning/20 text-warning' :
                      'bg-danger/20 text-danger'
                    }`}>
                      {problem.difficulty}
                    </span>
                    <span className="text-text-primary">{problem.problem}</span>
                  </div>
                  {expandedProblem === i ? (
                    <ChevronUp className="w-5 h-5 text-text-secondary" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-text-secondary" />
                  )}
                </button>
                <AnimatePresence>
                  {expandedProblem === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-4 pb-4"
                    >
                      <button
                        onClick={() => setShowSolution({ ...showSolution, [i]: !showSolution[i] })}
                        className="flex items-center gap-2 text-primary text-sm mb-3"
                      >
                        <Lightbulb className="w-4 h-4" />
                        {showSolution[i] ? 'Hide Solution' : 'Reveal Solution'}
                      </button>
                      {showSolution[i] && (
                        <div className="space-y-2">
                          {problem.solution_steps?.map((step, j) => (
                            <p key={j} className="text-text-secondary text-sm">{step}</p>
                          ))}
                          <p className="text-accent font-semibold">Answer: {problem.final_answer}</p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default MathTab
