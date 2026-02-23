import { motion } from 'framer-motion'

const LessonTab = ({ lesson }) => {
  if (!lesson) return <div className="text-text-secondary">No lesson content available</div>

  const { master_lesson, summary, tags } = lesson

  return (
    <div className="max-w-4xl">
      {summary && (
        <div className="bg-bg-card border border-border rounded-2xl p-6 mb-6">
          <h3 className="text-lg font-semibold text-text-primary mb-2">Summary</h3>
          <p className="text-text-secondary">{summary}</p>
        </div>
      )}

      {master_lesson && (
        <>
          <div className="bg-bg-card border border-border rounded-2xl p-6 mb-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Introduction</h3>
            <p className="text-text-secondary leading-relaxed">{master_lesson.introduction}</p>
          </div>

          <div className="space-y-4 mb-6">
            {master_lesson.core_concepts?.map((concept, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-bg-card border border-border rounded-2xl p-6"
              >
                <h4 className="text-lg font-semibold text-primary mb-2">{concept.heading}</h4>
                <p className="text-text-secondary mb-3">{concept.content}</p>
                {concept.example && (
                  <div className="bg-bg-secondary rounded-xl p-4">
                    <p className="text-text-disabled text-sm">Example:</p>
                    <p className="text-text-primary">{concept.example}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {master_lesson.real_world_application && (
            <div className="bg-bg-card border border-accent/30 rounded-2xl p-6 mb-6">
              <h3 className="text-lg font-semibold text-accent mb-2">Real-World Application</h3>
              <p className="text-text-secondary">{master_lesson.real_world_application}</p>
            </div>
          )}

          {master_lesson.key_takeaways && (
            <div className="bg-bg-card border border-border rounded-2xl p-6 mb-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Key Takeaways</h3>
              <ul className="space-y-2">
                {master_lesson.key_takeaways.map((takeaway, i) => (
                  <li key={i} className="flex items-start gap-2 text-text-secondary">
                    <span className="text-primary">✓</span>
                    {takeaway}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {master_lesson.discussion_questions && (
            <div className="bg-bg-card border border-border rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Discussion Questions</h3>
              <ol className="space-y-2">
                {master_lesson.discussion_questions.map((q, i) => (
                  <li key={i} className="text-text-secondary">
                    <span className="text-primary mr-2">{i + 1}.</span>
                    {q}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </>
      )}

      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-6">
          {tags.map((tag, i) => (
            <span key={i} className="px-3 py-1 bg-border text-text-secondary text-sm rounded-lg">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default LessonTab
