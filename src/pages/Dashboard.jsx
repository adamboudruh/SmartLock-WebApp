import { useState } from 'react'
import { useDeviceState } from '../hooks/useDeviceState'
import { lockDoor, unlockDoor } from '../api/devices'
import './Dashboard.css'

function StatusPill({ value, trueLabel, falseLabel, nullLabel }) {
  if (value === null) return <span className="pill pill-unknown">{nullLabel}</span>
  return value
    ? <span className="pill pill-active">{trueLabel}</span>
    : <span className="pill pill-inactive">{falseLabel}</span>
}

function Dashboard() {
  const { isLocked, isAjar, online } = useDeviceState()
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  async function handleLock() {
    setLoading(true); setError(null)
    try { await lockDoor() } catch (e) { setError(e.response?.data?.error || 'Failed') }
    finally { setLoading(false) }
  }

  async function handleUnlock() {
    setLoading(true); setError(null)
    try { await unlockDoor() } catch (e) { setError(e.response?.data?.error || 'Failed') }
    finally { setLoading(false) }
  }

  return (
    <div className="page">
      <h1>Dashboard</h1>

      <div className="state-grid">
        <div className="state-card">
          <span className="state-label">Connection</span>
          <StatusPill value={online} trueLabel="Online" falseLabel="Offline" nullLabel="Unknown" />
        </div>
        <div className="state-card">
          <span className="state-label">Lock</span>
          <StatusPill value={isLocked} trueLabel="Locked" falseLabel="Unlocked" nullLabel="Unknown" />
        </div>
        <div className="state-card">
          <span className="state-label">Door</span>
          <StatusPill value={isAjar} trueLabel="Ajar" falseLabel="Closed" nullLabel="Unknown" />
        </div>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="controls">
        <button className="btn btn-lock"   onClick={handleLock}   disabled={loading || !online}>Lock</button>
        <button className="btn btn-unlock" onClick={handleUnlock} disabled={loading || !online}>Unlock</button>
      </div>
    </div>
  )
}

export default Dashboard