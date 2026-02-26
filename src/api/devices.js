import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL })

export const getState  = ()       => api.get('/devices/state')
export const lockDoor  = ()       => api.post('/devices/lock')
export const unlockDoor = ()      => api.post('/devices/unlock')