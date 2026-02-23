import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SyllabusUploader from '../components/onboarding/SyllabusUploader'
import ContextForm from '../components/onboarding/ContextForm'

const NewLesson = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [syllabusText, setSyllabusText] = useState('')
  const [syllabusStructure, setSyllabusStructure] = useState(null)

  const handleExtracted = (text, structure) => {
    setSyllabusText(text)
    setSyllabusStructure(structure)
    setStep(2)
  }

  const handleSkip = () => {
    setStep(2)
  }

  const handleBack = () => {
    setStep(1)
  }

  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="container mx-auto px-6 py-8">
        <button onClick={() => navigate('/dashboard')} className="text-text-secondary hover:text-text-primary mb-6">
          ← Back to Dashboard
        </button>
        
        {step === 1 ? (
          <SyllabusUploader onExtracted={handleExtracted} onSkip={handleSkip} />
        ) : (
          <ContextForm 
            syllabusText={syllabusText} 
            syllabusStructure={syllabusStructure}
            onBack={handleBack}
          />
        )}
      </div>
    </div>
  )
}

export default NewLesson
