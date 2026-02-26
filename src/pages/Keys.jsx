import { useState, useEffect } from 'react'
import { getKeys, registerKey, deleteKey } from '../api/keys'
import './Keys.css'

function Keys() {
  const [keys, setKeys]       = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const [name, setName]       = useState('')
  const [tagUid, setTagUid]   = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function fetchKeys() {
    try {
      const resp = await getKeys()
      setKeys(resp.data)
    } catch {
      setError('Failed to load keys')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchKeys() }, [])

  async function handleRegister(e) {
    e.preventDefault()
    setSubmitting(true)
    try {
      await registerKey(name, tagUid)
      setName(''); setTagUid('')
      await fetchKeys()
    } catch (e) {
      setError(e.response?.data?.error || 'Failed to register key')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this key?')) return
    try {
      await deleteKey(id)
      await fetchKeys()
    } catch {
      setError('Failed to delete key')
    }
  }

  return (
    <div className="page">
      <h1>Keys</h1>

      <form className="register-form" onSubmit={handleRegister}>
        <h2>Register New Key</h2>
        <input
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <input
          placeholder="Tag UID"
          value={tagUid}
          onChange={e => setTagUid(e.target.value)}
          required
        />
        <button type="submit" disabled={submitting}>
          {submitting ? 'Registering...' : 'Register'}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {loading ? <p>Loading...</p> : (
        <table className="keys-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Tag UID</th>
              <th>Created</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {keys.map(k => (
              <tr key={k.keyId}>
                <td>{k.name}</td>
                <td className="mono">{k.tagUid}</td>
                <td>{new Date(k.createdAt).toLocaleString()}</td>
                <td><button className="btn-delete" onClick={() => handleDelete(k.keyId)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Keys