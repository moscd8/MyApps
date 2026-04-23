import { useState, useEffect, useRef } from 'react'
import { Search, Plus, Download, Upload, Trash2 } from 'lucide-react'
import { HUB_NAME, SETTINGS } from './config'
import { useApps } from './hooks/useApps'
import AppCard from './components/AppCard'
import AppModal from './components/AppModal'
import './App.css'

export default function App() {
  const { apps, addApp, updateApp, deleteApp, clearAll, exportData, importData } = useApps()
  const [query, setQuery]       = useState('')
  const [modal, setModal]       = useState(null)   // null | 'add' | 'edit'
  const [editIndex, setEditIndex] = useState(null)
  const importRef = useRef()

  useEffect(() => {
    document.title = HUB_NAME
  }, [])

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') closeModal() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const filtered = apps.filter((a) => {
    const q = query.toLowerCase()
    return (
      a.name.toLowerCase().includes(q) ||
      (a.desc || '').toLowerCase().includes(q) ||
      (a.tech || '').toLowerCase().includes(q)
    )
  })

  const openEdit  = (i) => { setEditIndex(i); setModal('edit') }
  const openAdd   = ()  => { setEditIndex(null); setModal('add') }
  const closeModal = () => { setModal(null); setEditIndex(null) }

  const handleSave = (app, i) => {
    if (i != null) updateApp(i, app)
    else addApp(app)
  }

  const handleDelete = (i) => {
    if (confirm(`Delete "${apps[i].name}"?`)) deleteApp(i)
  }

  const handleClear = () => {
    if (confirm('Delete ALL apps? This cannot be undone.')) clearAll()
  }

  const handleImportFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try { importData(JSON.parse(ev.target.result)); alert('Import successful!') }
      catch { alert('Invalid JSON file.') }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const techs = new Set(
    apps.flatMap((a) => (a.tech || '').split(',').map((t) => t.trim()).filter(Boolean))
  )

  const colMin = SETTINGS.compactCards ? '260px' : '320px'

  return (
    <div className="app-shell">
      {/* ── Header ── */}
      <header className="header">
        <div className="logo">
          <span className="logo-accent">{HUB_NAME.slice(0, Math.ceil(HUB_NAME.length / 2))}</span>
          {HUB_NAME.slice(Math.ceil(HUB_NAME.length / 2))}
        </div>

        <div className="header-actions">
          <div className="search-bar">
            <Search size={15} color="var(--text-muted)" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search apps…"
            />
          </div>
          <button className="icon-btn" title="Export apps" onClick={exportData}>
            <Download size={16} />
          </button>
          <button className="icon-btn" title="Import apps" onClick={() => importRef.current.click()}>
            <Upload size={16} />
          </button>
          <button className="icon-btn danger-icon" title="Clear all apps" onClick={handleClear}>
            <Trash2 size={16} />
          </button>
          <input ref={importRef} type="file" accept=".json" onChange={handleImportFile} style={{ display: 'none' }} />
        </div>
      </header>

      {/* ── Main ── */}
      <main className="main">
        <div className="section-header">
          <span className="section-title">Apps</span>
          <button className="add-btn" onClick={openAdd}>
            <Plus size={16} /> Add App
          </button>
        </div>

        {/* Stats */}
        <div className="stats-row">
          {[
            { num: apps.length,                         label: 'Apps'         },
            { num: apps.filter((a) => a.url).length,    label: 'Live URLs'    },
            { num: apps.filter((a) => a.repo).length,   label: 'Repos'        },
            { num: techs.size,                          label: 'Technologies' },
          ].map(({ num, label }) => (
            <div key={label} className="stat-card">
              <div className="stat-num">{num}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="apps-grid" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${colMin}, 1fr))` }}>
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="big-icon">{apps.length === 0 ? '🚀' : '🔍'}</div>
              <p>
                {apps.length === 0
                  ? <><strong>No apps yet.</strong> Click + Add App to get started.</>
                  : 'No apps match your search.'}
              </p>
            </div>
          ) : (
            filtered.map((app) => {
              const realIdx = apps.indexOf(app)
              return (
                <AppCard
                  key={realIdx}
                  app={app}
                  index={realIdx}
                  settings={SETTINGS}
                  onEdit={openEdit}
                  onDelete={handleDelete}
                />
              )
            })
          )}
        </div>
      </main>

      {/* ── Modal ── */}
      {modal && (
        <AppModal
          editApp={modal === 'edit' ? apps[editIndex] : null}
          editIndex={editIndex}
          onSave={handleSave}
          onClose={closeModal}
        />
      )}
    </div>
  )
}
