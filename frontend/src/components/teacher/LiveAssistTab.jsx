import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BlockMath } from 'react-katex'
import { Send, Save, Sparkles } from 'lucide-react'
import { liveIllustrate } from '../../services/api'
import DiagramTab from './DiagramTab'
import MathTab from './MathTab'

const LiveAssistTab = ({ subject, grade, topic }) => {
  const [command, setCommand] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState([])

  const handleGenerate = async () => {
    if (!command.trim()) return
    setLoading(true)
    try {
      const { data } = await liveIllustrate({
        command,
        subject,
        grade,
        topic
      })
      setResults([{ ...data, timestamp: new Date(), command }, ...results])
      setCommand('')
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleGenerate()
    }
  }

  const renderContent = (result) => {
    if (result.type === 'diagram') {
      return <DiagramTab diagram={{ mermaid_code: result.content, topic: 'Live Diagram' }} />
    }
    if (result.type === 'math') {
      return (
        <div className="bg-bg-card border border-border rounded-xl p-4">
          <BlockMath math={result.content} />
        </div>
      )
    }
    return (
      <div className="bg-bg-card border border-border rounded-xl p-4">
        <p className="text-text-primary">{result.content}</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl">
      <div className="bg-bg-card border border-border rounded-2xl p-6 mb-6">
        <h3 className="text-lg font-semibold text-text-primary mb-2">Live Classroom Assist</h3>
        <p className="text-text-secondary text-sm mb-4">Type a command to instantly generate diagrams, math, or explanations</p>
        
        <div className="flex gap-3">
          <input
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command... e.g., 'Draw the water cycle'"
            className="flex-1 bg-bg-secondary border border-border rounded-xl px-4 py-3 text-text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGenerate}
            disabled={loading || !command.trim()}
            className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-3 rounded-xl font-medium disabled:opacity-50"
          >
            {loading ? <Sparkles className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            Generate
          </motion.button>
        </div>
        <p className="text-text-disabled text-xs mt-2">Press Ctrl+Enter to generate</p>
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {results.map((result, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-bg-card border border-border rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-text-disabled text-sm">"{result.command}"</span>
                <span className={`px-2 py-0.5 text-xs rounded-lg ${
                  result.type === 'diagram' ? 'bg-primary/20 text-primary' :
                  result.type === 'math' ? 'bg-accent/20 text-accent' :
                  'bg-warning/20 text-warning'
                }`}>
                  {result.type.toUpperCase()}
                </span>
                <span className="text-text-disabled text-xs ml-auto">
                  {result.timestamp.toLocaleTimeString()}
                </span>
              </div>
              
              {renderContent(result)}
              
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
                <p className="text-text-disabled italic text-sm flex-1">{result.summary}</p>
                <button className="flex items-center gap-1 text-text-secondary hover:text-primary text-sm">
                  <Save className="w-4 h-4" />
                  Save to Lesson
                </button>
              </div>

              {result.quiz_question && (
                <div className="mt-4 p-3 bg-accent/10 border border-accent/30 rounded-xl">
                  <p className="text-accent text-sm font-medium">Quick Check: {result.quiz_question}</p>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {results.length === 0 && (
          <div className="text-center py-12 text-text-disabled">
            <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Your generated content will appear here</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default LiveAssistTab
