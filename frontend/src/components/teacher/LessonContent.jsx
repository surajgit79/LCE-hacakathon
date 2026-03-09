import { motion } from 'framer-motion'
import { BookOpen, Lightbulb, Rocket, MessageCircle, ChevronRight, CheckCircle } from 'lucide-react'

const LessonContent = ({ lesson, onTopicClick }) => {
  if (!lesson) return <div className="text-text-secondary">No lesson content available</div>

  const { master_lesson, summary, tags } = lesson

  const formatContent = (content) => {
    if (!content) return null
    const lines = content.split('\n').filter(line => line.trim())
    
    return lines.map((line, idx) => {
      const trimmed = line.trim()
      if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
        return (
          <li key={idx} className="ml-4 text-text-secondary leading-relaxed">
            {trimmed.substring(2)}
          </li>
        )
      }
      if (/^\d+\.\s/.test(trimmed)) {
        return (
          <li key={idx} className="ml-4 text-text-secondary leading-relaxed list-decimal">
            {trimmed.replace(/^\d+\.\s/, '')}
          </li>
        )
      }
      return (
        <p key={idx} className="text-text-secondary leading-relaxed mb-2">
          {trimmed}
        </p>
      )
    })
  }

  const formatParagraphs = (content) => {
    if (!content) return null
    const paragraphs = content.split('\n\n').filter(p => p.trim())
    
    return paragraphs.map((para, idx) => {
      const lines = para.split('\n').filter(l => l.trim())
      if (lines.length > 1) {
        const bullets = lines.filter(l => l.trim().startsWith('-') || l.trim().startsWith('•'))
        if (bullets.length > lines.length / 2) {
          return (
            <ul key={idx} className="ml-4 space-y-1 mb-3">
              {lines.map((line, i) => (
                <li key={i} className="text-text-secondary leading-relaxed">
                  {line.replace(/^[-•]\s*/, '')}
                </li>
              ))}
            </ul>
          )
        }
      }
      return <p key={idx} className="text-text-secondary leading-relaxed mb-2">{para}</p>
    })
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {summary && (
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary uppercase tracking-wide">Lesson Overview</span>
          </div>
          <div className="text-text-primary leading-relaxed">
            {formatParagraphs(summary)}
          </div>
        </div>
      )}

      {master_lesson && (
        <>
          <div className="bg-bg-card rounded-2xl p-6">
            <h3 className="text-xl font-bold text-text-primary mb-4">Introduction</h3>
            <div className="text-text-secondary leading-relaxed text-base">
              {formatParagraphs(master_lesson.introduction)}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-text-disabled uppercase mb-4 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              Core Topics - Click to expand
            </h3>
            <div className="grid gap-4">
              {master_lesson.core_concepts?.map((concept, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => onTopicClick(concept)}
                  className="w-full text-left bg-bg-card hover:bg-bg-hover rounded-xl p-5 transition-all group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="font-bold text-text-primary text-lg mb-2">{concept.heading}</h4>
                      <p className="text-text-disabled text-sm line-clamp-3">{concept.content}</p>
                      {concept.example && (
                        <p className="text-text-disabled text-xs mt-2 italic">Click to see example →</p>
                      )}
                    </div>
                    <ChevronRight className="w-5 h-5 text-text-disabled group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {master_lesson.real_world_application && (
            <div className="bg-bg-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Rocket className="w-5 h-5 text-accent" />
                <span className="text-lg font-bold text-text-primary">Real-World Applications</span>
              </div>
              <div className="text-text-secondary leading-relaxed text-base">
                {formatParagraphs(master_lesson.real_world_application)}
              </div>
            </div>
          )}

          {master_lesson.key_takeaways && (
            <div className="bg-bg-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="text-lg font-bold text-text-primary">Key Takeaways</span>
              </div>
              <ul className="space-y-3">
                {master_lesson.key_takeaways.map((takeaway, i) => (
                  <li key={i} className="flex items-start gap-3 text-text-secondary">
                    <span className="text-primary mt-1 flex-shrink-0">✓</span>
                    <span className="leading-relaxed">{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {master_lesson.discussion_questions && (
            <div className="bg-bg-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <MessageCircle className="w-5 h-5 text-text-secondary" />
                <span className="text-lg font-bold text-text-primary">Discussion Questions</span>
              </div>
              <ol className="space-y-3">
                {master_lesson.discussion_questions.map((q, i) => (
                  <li key={i} className="flex items-start gap-3 text-text-secondary">
                    <span className="text-primary font-bold flex-shrink-0">{i + 1}.</span>
                    <span className="leading-relaxed">{q}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </>
      )}

      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-4">
          {tags.map((tag, i) => (
            <span key={i} className="px-3 py-1.5 bg-bg-card text-text-secondary text-sm rounded-lg">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default LessonContent
