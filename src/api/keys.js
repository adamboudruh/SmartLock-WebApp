import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL })

export const getKeys      = ()           => api.get('/keys')
export const registerKey  = (name, tagUid) => api.post('/keys/register', { name, tagUid })
export const deleteKey    = (id)         => api.delete(`/keys/${id}`)