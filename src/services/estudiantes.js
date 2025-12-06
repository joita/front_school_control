import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
})

export const getEstudiantes = () => API.get('/estudiantes')
export const createEstudiante = (data) => API.post('/estudiantes', data)
export const updateEstudiante = (id, data) => API.put(`/estudiantes/${id}`, data)
export const deleteEstudiante = (id) => API.delete(`/estudiantes/${id}`)
export const getNumberOfEstudiantes = () => API.get('/estudiantes/count')
