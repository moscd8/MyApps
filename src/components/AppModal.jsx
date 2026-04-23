import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

const EMPTY = { name: '', icon: '', url: '', repo: '', desc: '', tech: '' }

export default function AppModal({ editApp, editIndex, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY)

  useEffect(() => {
    setForm(editApp ? { ...EMPTY, ...editApp } : EMPTY)
  }, [editApp])

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSave = () => {
    if (!form.name.trim()) return
    onSave({ ...form, icon: form.icon || '📦' }, editIndex)
    onClose()
  }

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">{editApp ? 'Edit App' : 'Add App'}</span>
          <button className="close-btn" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="form-group">
          <label className="form-label">App Name *</label>
          <input className="form-input" value={form.name} onChange={set('name')} placeholder="My Awesome App" />
        </div>

        <div className="form-group">
          <label className="form-label">Icon (emoji)</label>
          <input className="form-input" value={form.icon} onChange={set('icon')} placeholder="🚀" maxLength={4} />
        </div>

        <div className="form-group">
          <label className="form-label">URL</label>
          <input className="form-input" value={form.url} onChange={set('url')} placeholder="https://myapp.com" />
        </div>

        <div className="form-group">
          <label className="form-label">Git Repository</label>
          <input className="form-input" value={form.repo} onChange={set('repo')} placeholder="https://github.com/user/repo" />
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea className="form-textarea" value={form.desc} onChange={set('desc')} placeholder="What does this app do?" />
        </div>

        <div className="form-group">
          <label className="form-label">Tech Notes</label>
          <textarea className="form-textarea" value={form.tech} onChange={set('tech')} placeholder="React, Node.js, PostgreSQL…" />
          <p className="form-hint">Comma-separated tags, e.g. React, Node, Docker</p>
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-save" onClick={handleSave}>Save App</button>
        </div>
      </div>
    </div>
  )
}
