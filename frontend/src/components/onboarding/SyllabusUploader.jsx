import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, FileText, ArrowRight, SkipForward } from 'lucide-react'
import { uploadSyllabus } from '../../services/api'

const SyllabusUploader = ({ onExtracted, onSkip }) => {
  const [file, setFile] = useState(null)
  const [extracting, setExtracting] = useState(false)
  const [preview, setPreview] = useState(null)

  const handleDrop = (e) => {
    e.preventDefault()
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && (droppedFile.type === 'application/pdf' || droppedFile.type.startsWith('image/'))) {
      setFile(droppedFile)
    }
  }

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile) {
      setFile(selectedFile)
    }
  }

  const handleExtract = async () => {
    if (!file) return
    setExtracting(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const { data } = await uploadSyllabus(formData)
      setPreview(data)
    } catch (e) {
      console.error(e)
    }
    setExtracting(false)
  }

  const handleContinue = () => {
    if (preview) {
      onExtracted(preview.extracted_text, preview.structure)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-2xl mx-auto"
    >
      <h2 className="text-2xl font-semibold text-text-primary mb-2">Upload Your Syllabus</h2>
      <p className="text-text-secondary mb-6">Upload a PDF or image of your syllabus for AI-powered content generation</p>

      {!preview ? (
        <>
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => document.getElementById('fileInput').click()}
            className="border-2 border-dashed border-border rounded-2xl p-12 text-center cursor-pointer hover:border-primary/50 transition-all mb-6"
          >
            <input id="fileInput" type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={handleFileChange} />
            <Upload className="w-12 h-12 text-primary mx-auto mb-4" />
            <p className="text-text-primary font-medium mb-1">Drop your syllabus here or click to browse</p>
            <p className="text-text-secondary text-sm">Supports PDF, JPG, PNG</p>
          </div>

          {file && (
            <div className="bg-bg-card border border-border rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3">
                <FileText className="w-8 h-8 text-primary" />
                <div className="flex-1">
                  <p className="text-text-primary font-medium">{file.name}</p>
                  <p className="text-text-secondary text-sm">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between">
            <button
              onClick={onSkip}
              className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <SkipForward className="w-4 h-4" />
              Skip, I'll enter manually
            </button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleExtract}
              disabled={!file || extracting}
              className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-medium disabled:opacity-50"
            >
              {extracting ? 'Extracting...' : 'Extract Content'}
              {!extracting && <ArrowRight className="w-4 h-4" />}
            </motion.button>
          </div>
        </>
      ) : (
        <>
          <div className="bg-bg-secondary border border-border rounded-xl p-4 mb-6">
            <p className="text-text-secondary text-xs uppercase mb-2">Extracted Text Preview</p>
            <pre className="text-text-primary text-sm font-mono whitespace-pre-wrap max-h-60 overflow-y-auto">
              {preview.extracted_text}
            </pre>
            <p className="text-text-secondary text-sm mt-2">{preview.word_count} words</p>
          </div>

          {preview.structure && (
            <div className="bg-bg-card border border-border rounded-xl p-4 mb-6">
              <p className="text-text-secondary text-xs uppercase mb-2">AI-Generated Structure</p>
              <div className="space-y-2">
                <p><span className="text-text-disabled">Subject:</span> <span className="text-text-primary">{preview.structure.subject}</span></p>
                <p><span className="text-text-disabled">Grade:</span> <span className="text-text-primary">{preview.structure.grade_level}</span></p>
                <p><span className="text-text-disabled">Topics:</span> <span className="text-text-primary">{preview.structure.topics?.join(', ')}</span></p>
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleContinue}
              className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-medium"
            >
              Looks good, continue
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </>
      )}
    </motion.div>
  )
}

export default SyllabusUploader
