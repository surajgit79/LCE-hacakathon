import { motion } from 'framer-motion'

const StandardView = ({ lesson }) => {
  const { content, math, quiz } = lesson

  if (!content?.master_lesson) return <div className="text-text-secondary">No lesson content</div>

  const { master_lesson, summary, tags } = content

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-bg-card border border-border rounded-2xl p-8 mb-6"
      >
        <h1 className="text-3xl font-bold text-text-primary mb-4">{lesson.topic}</h1>
        <div className="flex gap-2 mb-4">
          <span className="px-3 py-1 bg-primary/20 text-primary rounded-lg">{lesson.subject}</span>
          <span className="px-3 py-1 bg-border text-text-secondary rounded-lg">{lesson.grade}</span>
        </div>
        {summary && <p className="text-text-secondary text-lg">{summary}</p>}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-bg-card border border-border rounded-2xl p-8 mb-6"
      >
        <h2 className="text-xl font-semibold text-text-primary mb-4">Introduction</h2>
        <p className="text-text-secondary leading-relaxed">{master_lesson.introduction}</p>
      </motion.div>

      {master_lesson.core_concepts?.map((concept, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + i * 0.1 }}
          className="bg-bg-card border border-border rounded-2xl p-8 mb-6"
        >
          <h3 className="text-lg font-semibold text-primary mb-3">{concept.heading}</h3>
          <p className="text-text-secondary leading-relaxed mb-4">{concept.content}</p>
          {concept.example && (
            <div className="bg-bg-secondary rounded-xl p-4">
              <p className="text-text-disabled text-sm mb-1">Example:</p>
              <p className="text-text-primary">{concept.example}</p>
            </div>
          )}
        </motion.div>
      ))}

      {master_lesson.key_takeaways && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-bg-card border border-border rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold text-text-primary mb-4">Key Takeaways</h2>
          <ul className="space-y-2">
            {master_lesson.key_takeaways.map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-text-secondary">
                <span className="text-primary">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  )
}

export default StandardView
