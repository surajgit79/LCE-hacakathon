import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { CheckCircle } from 'lucide-react'

const ADHDMode = ({ lesson }) => {
  const { content, adaptive } = lesson
  const [completedChunks, setCompletedChunks] = useState([])

  if (!adaptive?.adhd) return <div className="text-text-secondary">Loading ADHD-friendly version...</div>

  const chunks = adaptive.adhd

  const toggleComplete = (id) => {
    if (completedChunks.includes(id)) {
      setCompletedChunks(completedChunks.filter(c => c !== id))
    } else {
      setCompletedChunks([...completedChunks, id])
    }
  }

  const progress = (completedChunks.length / chunks.length) * 100

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-bg-card border-2 border-warning rounded-2xl p-6 mb-6 sticky top-4 z-10"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="px-3 py-1 bg-warning/20 text-warning rounded-lg font-medium">ADHD Focus Mode</span>
          <span className="text-text-secondary">{completedChunks.length} / {chunks.length} completed</span>
        </div>
        <div className="h-2 bg-bg-secondary rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-warning"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      </motion.div>

      <div className="space-y-4">
        {chunks.map((chunk, i) => (
          <motion.div
            key={chunk.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`bg-bg-card border rounded-2xl p-6 transition-all ${
              completedChunks.includes(chunk.id)
                ? 'border-success/50 opacity-60'
                : 'border-border hover:border-warning/50'
            }`}
          >
            <div className="flex items-start gap-3 mb-3">
              <span className="text-2xl">{chunk.emoji}</span>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-text-primary">{chunk.title}</h3>
                <p className="text-text-secondary mt-2 leading-relaxed">{chunk.content}</p>
              </div>
              <button
                onClick={() => toggleComplete(chunk.id)}
                className={`p-2 rounded-lg transition-all ${
                  completedChunks.includes(chunk.id)
                    ? 'bg-success/20 text-success'
                    : 'bg-bg-secondary text-text-disabled hover:text-success'
                }`}
              >
                <CheckCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-accent text-sm font-medium">💡 {chunk.takeaway}</p>
            </div>

            {chunk.quick_check && (
              <div className="mt-4 p-3 bg-warning/10 border border-warning/30 rounded-xl">
                <p className="text-warning text-sm font-medium">❓ Quick Check: {chunk.quick_check}</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default ADHDMode
