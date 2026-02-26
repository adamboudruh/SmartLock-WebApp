import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL })

export const getEvents   = () => api.get('/events')
export const clearEvents = () => api.delete('/events')