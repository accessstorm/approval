import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const requestsAPI = {
  // Get all requests
  getAll: () => api.get('/requests'),
  
  // Create a new request
  create: (data) => api.post('/requests', data),
  
  // Update request status
  update: (id, data) => api.put(`/requests/${id}`, data),
}

export default api
