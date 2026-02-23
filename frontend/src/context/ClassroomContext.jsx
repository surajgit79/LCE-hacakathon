import { createContext, useContext, useState } from 'react'

const ClassroomContext = createContext()

export const useClassroom = () => useContext(ClassroomContext)

export const ClassroomProvider = ({ children }) => {
  const [state, setState] = useState({
    sessionId: null,
    userId: null,
    subject: '',
    grade: '',
    topic: '',
    curriculumStandard: '',
    teacherStyle: '',
    studentNeeds: [],
    syllabusText: '',
    syllabusStructure: null,
    lessonData: null,
    mathData: null,
    diagramData: null,
    chartData: null,
    quizData: null,
    youtubeVideos: [],
    adaptedDyslexia: null,
    adaptedADHD: null,
    examData: null,
    examResults: null,
    notes: [],
    activeTab: 'lesson',
    studentMode: 'standard',
    isLoading: false,
    error: null
  })

  const updateState = (updates) => setState(prev => ({ ...prev, ...updates }))

  return (
    <ClassroomContext.Provider value={{ state, updateState }}>
      {children}
    </ClassroomContext.Provider>
  )
}
