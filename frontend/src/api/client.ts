import axios from 'axios'

const API_URL = (import.meta as any).env?.VITE_API_URL || '/api'

const client = axios.create({
  baseURL: `${API_URL}/`,
})

export default client


