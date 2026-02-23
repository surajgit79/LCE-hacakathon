import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Save, Edit2, Trash2, Plus } from 'lucide-react'
import { getNotes, addNote, updateNote, deleteNote } from '../../services/api'
import { useAuthContext } from '../../context/AuthContext'

const NotesPanel = ({ isOpen, onClose, sessionId }) => {
  const { user } = useAuthContext()
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editContent, setEditContent] = useState('')

  useEffect(() => {
    if (isOpen && sessionId) {
      loadNotes()
    }
  }, [isOpen, sessionId])

  const loadNotes = async () => {
    try {
      const { data } = await getNotes(sessionId)
      setNotes(data || [])
    } catch (e) {
      console.error(e)
    }
  }

  const handleSave = async () => {
    if (!newNote.trim()) return
    try {
      await addNote({
        user_uid: user.uid,
        session_id: sessionId,
        content: newNote
      })
      setNewNote('')
      loadNotes()
    } catch (e) {
      console.error(e)
    }
  }

  const handleUpdate = async (noteId) => {
    try {
      await updateNote(noteId, editContent)
      setEditingId(null)
      loadNotes()
    } catch (e) {
      console.error(e)
    }
  }

  const handleDelete = async (noteId) => {
    if (!confirm('Delete this note?')) return
    try {
      await deleteNote(noteId)
      loadNotes()
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: 320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 320, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-80 bg-bg-secondary border-l border-border z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-lg font-semibold text-text-primary">Notes</h2>
              <button onClick={onClose} className="text-text-secondary hover:text-text-primary">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b border-border">
              <textarea
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Write a new note..."
                className="w-full bg-bg-card border border-border rounded-xl px-3 py-2 text-text-primary text-sm resize-none h-24 focus:border-primary outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
                disabled={!newNote.trim()}
                className="mt-2 flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-xl text-sm font-medium disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                Save Note
              </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {notes.map((note) => (
                <motion.div
                  key={note._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-bg-card border border-border rounded-xl p-3"
                >
                  {editingId === note._id ? (
                    <div>
                      <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className="w-full bg-bg-secondary border border-border rounded-lg px-2 py-1 text-text-primary text-sm resize-none h-20 focus:border-primary outline-none"
                      />
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => handleUpdate(note._id)}
                          className="flex items-center gap-1 text-success text-xs"
                        >
                          <Save className="w-3 h-3" /> Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="text-text-disabled text-xs"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-text-primary text-sm whitespace-pre-wrap">{note.content}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-text-disabled text-xs">
                          {new Date(note.created_at).toLocaleString()}
                        </span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => { setEditingId(note._id); setEditContent(note.content); }}
                            className="text-text-secondary hover:text-primary"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => handleDelete(note._id)}
                            className="text-text-secondary hover:text-danger"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              ))}

              {notes.length === 0 && (
                <div className="text-center py-8 text-text-disabled">
                  <p className="text-sm">No notes yet</p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default NotesPanel
