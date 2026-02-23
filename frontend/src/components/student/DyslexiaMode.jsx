import { motion } from 'framer-motion'

const DyslexiaMode = ({ lesson }) => {
  const { content, adaptive } = lesson

  if (!adaptive?.dyslexia) return <div className="text-text-secondary">Loading dyslexia-friendly version...</div>

  const adaptedText = adaptive.dyslexia

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-bg-card border-2 border-accent rounded-2xl p-8 mb-6"
        style={{ fontFamily: 'OpenDyslexic, Arial, sans-serif' }}
      >
        <div className="flex items-center gap-2 mb-4">
          <span className="px-3 py-1 bg-accent/20 text-accent rounded-lg font-medium">Dyslexia-Friendly Mode</span>
        </div>
        
        <div className="space-y-6" style={{ fontSize: '1.25rem', lineHeight: '2' }}>
          {adaptedText.split('\n\n').map((para, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {para.split('\n').map((line, j) => (
                <p key={j} className="mb-2">
                  {line.startsWith('▶') ? (
                    <span className="text-primary font-semibold">{line}</span>
                  ) : (
                    <span className="text-text-primary">{line}</span>
                  )}
                </p>
              ))}
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-bg-secondary border border-border rounded-xl p-6"
      >
        <h3 className="text-lg font-semibold text-text-primary mb-2">Tips for Reading</h3>
        <ul className="text-text-secondary space-y-1">
          <li>• Increase font size in your browser settings</li>
          <li>• Use a ruler or bookmark to track your line</li>
          <li>• Take breaks every 15-20 minutes</li>
          <li>• Read aloud if it helps</li>
        </ul>
      </motion.div>
    </div>
  )
}

export default DyslexiaMode
