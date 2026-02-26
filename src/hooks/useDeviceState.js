import { useState, useEffect } from 'react'
import { getState } from '../api/devices'

export function useDeviceState(intervalMs = 3000) {
  const [state, setState] = useState({ isLocked: null, isAjar: null, online: false })

  useEffect(() => {
    async function fetchState() {
      try {
        const resp = await getState()
        setState(resp.data)
      } catch {
        setState({ isLocked: null, isAjar: null, online: false })
      }
    }

    fetchState() // fetch immediately on mount
    const id = setInterval(fetchState, intervalMs)
    return () => clearInterval(id) // cleanup on unmount
  }, [intervalMs])

  return state
}