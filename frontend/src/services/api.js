import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
})

export const createLesson = (data) => api.post('/api/lesson/create', data)
export const getLessonHistory = (userUid) => api.get(`/api/lesson/history/${userUid}`)
export const getLesson = (sessionId) => api.get(`/api/lesson/${sessionId}`)
export const toggleSaveLesson = (sessionId) => api.put(`/api/lesson/${sessionId}/save`)
export const deleteLesson = (sessionId) => api.delete(`/api/lesson/${sessionId}`)

export const adaptLesson = (data) => api.post('/api/student/adapt', data)

export const searchYouTube = (query) => api.post('/api/media/youtube', { query })

export const liveIllustrate = (data) => api.post('/api/live/illustrate', data)

export const uploadSyllabus = (formData) => api.post('/api/upload/syllabus', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
})

export const addNote = (data) => api.post('/api/notes/add', data)
export const getNotes = (sessionId) => api.get(`/api/notes/${sessionId}`)
export const updateNote = (noteId, content) => api.put(`/api/notes/${noteId}`, { content })
export const deleteNote = (noteId) => api.delete(`/api/notes/${noteId}`)

export const generateExam = (data) => api.post('/api/exam/generate', data)
export const gradeExam = (data) => api.post('/api/exam/grade', data)

export default api
