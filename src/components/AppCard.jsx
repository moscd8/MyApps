import { Pencil, Trash2, GitBranch, ExternalLink } from 'lucide-react'

function repoShort(url) {
  try { return new URL(url).pathname.replace(/^\//, '').replace(/\.git$/, '') }
  catch { return url }
}

export default function AppCard({ app, index, settings, onEdit, onDelete }) {
  const target = settings.newTab ? '_blank' : '_self'
  const tags = app.tech ? app.tech.split(',').map((t) => t.trim()).filter(Boolean) : []

  return (
    <div className="app-card">
      <div className="card-top">
        <div className="app-icon">{app.icon || '📦'}</div>

        <div className="app-meta">
          <div className="app-name">{app.name}</div>
          {app.url
            ? <a className="app-url" href={app.url} target={target} rel="noopener noreferrer">{app.url}</a>
            : <span className="app-url muted">No URL set</span>
          }
        </div>

        <div className="card-actions">
          <button className="card-btn" title="Edit" onClick={() => onEdit(index)}>
            <Pencil size={14} />
          </button>
          <button className="card-btn danger" title="Delete" onClick={() => onDelete(index)}>
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {app.desc && <p className="app-desc">{app.desc}</p>}

      {settings.showTags && tags.length > 0 && (
        <div className="tech-tags">
          {tags.map((t) => <span key={t} className="tech-tag">{t}</span>)}
        </div>
      )}

      <div className="card-footer">
        {app.repo
          ? <a className="repo-link" href={app.repo} target="_blank" rel="noopener noreferrer">
              <GitBranch size={13} /> {repoShort(app.repo)}
            </a>
          : <span className="repo-link muted">No repo</span>
        }
        {app.url && (
          <a className="open-btn" href={app.url} target={target} rel="noopener noreferrer">
            Open <ExternalLink size={12} />
          </a>
        )}
      </div>
    </div>
  )
}
