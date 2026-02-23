import { useEffect, useRef, useState } from 'react'
import mermaid from 'mermaid'
import { motion } from 'framer-motion'
import { AlertCircle } from 'lucide-react'

mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  themeVariables: {
    primaryColor: '#7C5CFC',
    primaryTextColor: '#EAEAF5',
    primaryBorderColor: '#2E2E45',
    lineColor: '#8B8BA7',
    sectionBkgColor: '#1E1E2E',
    altSectionBkgColor: '#252535',
    gridColor: '#2E2E45',
    secondaryColor: '#1A1A24',
    tertiaryColor: '#0F0F13',
    background: '#1E1E2E',
    mainBkg: '#1E1E2E',
    nodeBorder: '#7C5CFC',
    clusterBkg: '#252535',
    titleColor: '#EAEAF5',
    edgeLabelBackground: '#1E1E2E',
    fontFamily: 'Plus Jakarta Sans'
  }
})

const DiagramTab = ({ diagram }) => {
  const containerRef = useRef(null)
  const [svg, setSvg] = useState('')
  const [error, setError] = useState(null)

  useEffect(() => {
    if (diagram?.mermaid_code) {
      renderDiagram(diagram.mermaid_code)
    }
  }, [diagram])

  const renderDiagram = async (code) => {
    try {
      const id = `mermaid-${Date.now()}`
      const { svg } = await mermaid.render(id, code)
      setSvg(svg)
      setError(null)
    } catch (err) {
      setError('Diagram could not be rendered. Try regenerating.')
      console.error(err)
    }
  }

  if (!diagram) return <div className="text-text-secondary">No diagram available</div>

  return (
    <div className="max-w-4xl">
      <div className="bg-bg-card border border-border rounded-2xl p-6 mb-6">
        <h3 className="text-lg font-semibold text-text-primary mb-2">{diagram.topic}</h3>
        <p className="text-text-secondary text-sm">Educational diagram generated for this topic</p>
      </div>

      {error ? (
        <div className="bg-danger/10 border border-danger/30 rounded-2xl p-6 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-danger" />
          <p className="text-danger">{error}</p>
        </div>
      ) : svg ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-bg-card border border-border rounded-2xl p-6 overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div className="bg-bg-secondary border border-border rounded-2xl p-6">
          <pre className="text-text-secondary text-sm font-mono whitespace-pre-wrap">{diagram.mermaid_code}</pre>
        </div>
      )}
    </div>
  )
}

export default DiagramTab
