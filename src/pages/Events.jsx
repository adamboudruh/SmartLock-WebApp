import { useState, useEffect } from 'react'
import { getEvents, clearEvents } from '../api/events'
import './Events.css'

function Events() {
  const [events, setEvents]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  async function fetchEvents() {
    try {
      const resp = await getEvents()
      setEvents(resp.data.data)
    } catch {
      setError('Failed to load events')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchEvents() }, [])

  async function handleClear() {
    if (!confirm('Clear all events?')) return
    try {
      await clearEvents()
      setEvents([])
    } catch {
      setError('Failed to clear events')
    }
  }

  return (
    <div className="page">
      <div className="events-header">
        <h1>Events</h1>
        <button className="btn-clear" onClick={handleClear} disabled={events.length === 0}>
          Clear All
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {loading ? <p>Loading...</p> : events.length === 0 ? <p className="empty">No events recorded.</p> : (
        <table className="events-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Key</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {events.map(e => (
              <tr key={e.eventId}>
                <td><span className={`event-type event-${e.eventType}`}>{e.eventType}</span></td>
                <td>{e.keyName ?? <span className="na">—</span>}</td>
                <td>{new Date(e.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Events