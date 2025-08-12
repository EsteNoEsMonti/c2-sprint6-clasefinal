import axios from 'axios';

// puedo crear la instacia en otro archivo y exportarla
const api = axios.create({
  baseURL: 'http://localhost:3000/api',
});

// modular consultas ej: por heros y por auth en archivos separados
// (pero todo dentro de /api)
export const getSuperheroes = () => api.get('/superheros');
export const getSuperhero = (id) => api.get(`/superheros/${id}`);
export const createSuperhero = (data) => api.post('/superheros', data);
export const updateSuperhero = (id, data) => api.put(`/superheros/${id}`, data);
export const deleteSuperhero = (id) => api.delete(`/superheros/${id}`);

export const loginUser = (credentials) => api.post(`/auth/login`, credentials);

export default api;