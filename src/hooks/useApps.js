import { useState, useEffect } from 'react'
import { APPS_CONFIG } from '../apps_config'

const APPS_KEY = 'devhub_apps'

function load() {
  try {
    const raw = localStorage.getItem(APPS_KEY)
    return raw ? JSON.parse(raw) : APPS_CONFIG
  } catch {
    return APPS_CONFIG
  }
}

export function useApps() {
  const [apps, setApps] = useState(load)

  useEffect(() => {
    localStorage.setItem(APPS_KEY, JSON.stringify(apps))
  }, [apps])

  const addApp    = (app)        => setApps((prev) => [...prev, app])
  const updateApp = (i, app)     => setApps((prev) => prev.map((a, idx) => idx === i ? app : a))
  const deleteApp = (i)          => setApps((prev) => prev.filter((_, idx) => idx !== i))
  const clearAll  = ()           => setApps([])

  const exportData = () => {
    const blob = new Blob([JSON.stringify(apps, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'devhub-apps.json'
    a.click()
  }

  const importData = (data) => {
    if (Array.isArray(data)) setApps(data)
    else if (data.apps) setApps(data.apps)
  }

  return { apps, addApp, updateApp, deleteApp, clearAll, exportData, importData }
}
