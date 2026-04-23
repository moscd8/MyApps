import { useRef } from 'react'
import { X } from 'lucide-react'

function Toggle({ on, onClick }) {
  return (
    <button className={`toggle ${on ? 'on' : ''}`} onClick={onClick} />
  )
}

export default function SettingsPanel({ settings, onUpdate, onExport, onImport, onClear, onClose }) {
  const fileRef = useRef()

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        onImport(JSON.parse(ev.target.result))
        alert('Import successful!')
      } catch {
        alert('Invalid JSON file.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="settings-panel">
        <div className="modal-header">
          <span className="modal-title">Settings</span>
          <button className="close-btn" onClick={onClose}><X size={18} /></button>
        </div>

        {/* Display */}
        <div className="settings-section">
          <div className="settings-section-title">Display</div>

          <div className="settings-row">
            <div>
              <div className="settings-row-label">Compact cards</div>
              <div className="settings-row-sub">Smaller cards, more per row</div>
            </div>
            <Toggle on={settings.compactCards} onClick={() => onUpdate({ compactCards: !settings.compactCards })} />
          </div>

          <div className="settings-row">
            <div>
              <div className="settings-row-label">Show tech tags</div>
              <div className="settings-row-sub">Display technology badges on cards</div>
            </div>
            <Toggle on={settings.showTags} onClick={() => onUpdate({ showTags: !settings.showTags })} />
          </div>

          <div className="settings-row">
            <div>
              <div className="settings-row-label">Open links in new tab</div>
              <div className="settings-row-sub">target=_blank on all app links</div>
            </div>
            <Toggle on={settings.newTab} onClick={() => onUpdate({ newTab: !settings.newTab })} />
          </div>
        </div>

        {/* Hub name */}
        <div className="settings-section">
          <div className="settings-section-title">Hub Name</div>
          <input
            className="form-input"
            value={settings.hubName}
            onChange={(e) => onUpdate({ hubName: e.target.value || 'Dev Hub' })}
            placeholder="Dev Hub"
          />
        </div>

        {/* Data */}
        <div className="settings-section">
          <div className="settings-section-title">Data</div>
          <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
            <button className="btn-cancel" style={{ flex: 1 }} onClick={onExport}>⬇ Export JSON</button>
            <button className="btn-save" style={{ flex: 1 }} onClick={() => fileRef.current.click()}>⬆ Import JSON</button>
            <input ref={fileRef} type="file" accept=".json" onChange={handleFile} style={{ display: 'none' }} />
          </div>
          <button
            className="btn-cancel"
            style={{ width: '100%', color: 'var(--red)', borderColor: 'var(--red)' }}
            onClick={onClear}
          >
            🗑 Clear all apps
          </button>
        </div>
      </div>
    </div>
  )
}
