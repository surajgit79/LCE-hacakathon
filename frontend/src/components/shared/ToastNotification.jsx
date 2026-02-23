import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'

const ToastNotification = ({ message, type = 'info', onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [duration, onClose])

  const icons = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info
  }

  const colors = {
    success: 'border-success text-success',
    error: 'border-danger text-danger',
    info: 'border-primary text-primary'
  }

  const Icon = icons[type]

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, x: '-50%' }}
      animate={{ opacity: 1, y: 0, x: '-50%' }}
      exit={{ opacity: 0, y: -20, x: '-50%' }}
      className={`fixed top-4 left-1/2 bg-bg-card border ${colors[type]} rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg z-50`}
    >
      <Icon className="w-5 h-5" />
      <span className="text-text-primary text-sm">{message}</span>
      <button onClick={onClose} className="text-text-secondary hover:text-text-primary">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  )
}

export default ToastNotification
