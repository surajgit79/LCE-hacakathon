import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BlockMath } from 'react-katex'
import { Send, Sparkles, Image, Calculator, MessageCircle } from 'lucide-react'
import { liveIllustrate } from '../../services/api'
import DiagramTab from './DiagramTab'

const LiveAssistTab = ({ subject, grade, topic }) => {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([])
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (topic) {
      setMessages([
        { 
          id: 0, 
          role: 'assistant', 
          content: `Hi! I'm your classroom assistant for "${topic}". Ask me anything about the lesson, and I'll explain. Try commands like "draw water cycle" or "show math formula" for illustrations.` 
        }
      ])
    }
  }, [topic])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return
    
    const userMessage = { id: Date.now(), role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    
    const cmd = input
    setInput('')
    setLoading(true)
    
    try {
      const { data } = await liveIllustrate({
        command: cmd,
        subject,
        grade,
        topic
      })
      
      const assistantMessage = { 
        id: Date.now() + 1, 
        role: 'assistant', 
        content: data.content || data.summary || data.message || 'Here\'s what I found:',
        type: data.type,
        fullData: data
      }
      setMessages(prev => [...prev, assistantMessage])
    } catch (e) {
      console.error(e)
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        role: 'assistant', 
        content: 'Sorry, I couldn\'t process that request. Please try again.' 
      }])
    }
    setLoading(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const renderMessage = (msg) => {
    const isUser = msg.role === 'user'
    const isIllustration = msg.type === 'diagram' || msg.type === 'math'
    
    return (
      <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
        <div className={`max-w-[85%] ${isUser ? 'order-2' : 'order-1'}`}>
          <div className={`${
            isUser 
              ? 'bg-primary text-white rounded-2xl rounded-br-sm' 
              : 'bg-bg-card rounded-2xl rounded-bl-sm'
          } px-3 py-2`}>
            {isIllustration && !isUser && (
              <div className="flex items-center gap-1.5 mb-2">
                {msg.type === 'diagram' ? (
                  <span className="flex items-center gap-1 text-xs text-primary">
                    <Image className="w-3 h-3" /> Diagram
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs text-accent">
                    <Calculator className="w-3 h-3" /> Math
                  </span>
                )}
              </div>
            )}
            
            {isIllustration && msg.type === 'diagram' && msg.fullData?.mermaid_code ? (
              <div className="text-xs">
                <DiagramTab diagram={{ mermaid_code: msg.fullData.mermaid_code, topic: 'Live Diagram' }} />
              </div>
            ) : isIllustration && msg.type === 'math' && msg.fullData?.content ? (
              <div className="bg-bg-secondary rounded-lg p-2">
                <BlockMath math={msg.fullData.content} />
              </div>
            ) : (
              <p className={`text-sm ${isUser ? 'text-white' : 'text-text-primary'} whitespace-pre-wrap`}>
                {msg.content}
              </p>
            )}
          </div>
          
          {!isUser && msg.fullData?.quiz_question && (
            <div className="mt-2 p-2 bg-accent/10 border border-accent/30 rounded-lg">
              <p className="text-accent text-xs font-medium">Quick Check: {msg.fullData.quiz_question}</p>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="pb-3 border-b border-border mb-3">
        <h3 className="font-semibold text-text-primary flex items-center gap-2">
          <MessageCircle className="w-4 h-4" />
          Class Assistant
        </h3>
        <p className="text-text-disabled text-xs">Ask questions or try "draw X"</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 mb-3 pr-1">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {renderMessage(msg)}
            </motion.div>
          ))}
        </AnimatePresence>
        
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-bg-card rounded-2xl rounded-bl-sm px-3 py-2">
              <div className="flex items-center gap-2 text-text-disabled">
                <Sparkles className="w-3 h-3 animate-spin" />
                <span className="text-xs">Thinking...</span>
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <div className="flex gap-2 pt-3 border-t border-border">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="flex-1 bg-bg-secondary rounded-xl px-3 py-2 text-sm text-text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
        />
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-3 py-2 rounded-xl disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  )
}

export default LiveAssistTab
