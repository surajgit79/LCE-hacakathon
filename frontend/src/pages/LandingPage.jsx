import GoogleLoginButton from '../components/auth/GoogleLoginButton'
import { motion } from 'framer-motion'
import { Brain, Accessibility, Zap } from 'lucide-react'

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const features = [
  {
    icon: Brain,
    title: 'Smart Lesson Generation',
    description: 'From context to full curriculum in seconds',
  },
  {
    icon: Accessibility,
    title: 'Universal Accessibility',
    description: 'Dyslexia & ADHD modes built-in for every learner',
  },
  {
    icon: Zap,
    title: 'Live Classroom Assist',
    description: 'Draw diagrams on command during live teaching',
  },
]

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-bg-primary overflow-hidden relative">
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-float-delay" />
      
      <div className="relative z-10 container mx-auto px-6 py-20">
        <motion.div 
          className="text-center max-w-4xl mx-auto"
          initial="initial"
          animate="animate"
          variants={fadeUp}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-primary via-primary-hover to-accent bg-clip-text text-transparent">
              The AI Engine Powering
            </span>
            <br />
            <span className="text-text-primary">Tomorrow's Classrooms</span>
          </h1>
          
          <p className="text-xl text-text-secondary mb-10 max-w-2xl mx-auto">
            Generate lessons, adapt for every learner, and teach with confidence — 
            all in one workspace.
          </p>
          
          <div className="flex justify-center">
            <GoogleLoginButton />
          </div>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-6 mt-24 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="bg-bg-card border border-border rounded-2xl p-6 border-l-4 border-l-primary"
            >
              <feature.icon className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {feature.title}
              </h3>
              <p className="text-text-secondary text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default LandingPage
