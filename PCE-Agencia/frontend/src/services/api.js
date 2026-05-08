import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Interceptor para agregar token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Servicios de Autenticación
export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
}

// Servicios de Clientes
export const clientesService = {
  getAll: () => api.get('/clientes'),
  getById: (id) => api.get(`/clientes/${id}`),
  create: (data) => api.post('/clientes', data),
  update: (id, data) => api.put(`/clientes/${id}`, data),
  delete: (id) => api.delete(`/clientes/${id}`),
  getHistorial: (id) => api.get(`/clientes/${id}/historial`),
}

// Servicios de Reservas
export const reservasService = {
  getAll: () => api.get('/reservas'),
  getById: (id) => api.get(`/reservas/${id}`),
  create: (data) => api.post('/reservas', data),
  update: (id, data) => api.put(`/reservas/${id}`, data),
  delete: (id) => api.delete(`/reservas/${id}`),
  cancel: (id) => api.post(`/reservas/${id}/cancel`),
  confirm: (id) => api.post(`/reservas/${id}/confirm`),
}

// Servicios de Itinerarios
export const itinerariosService = {
  getAll: () => api.get('/itinerarios'),
  getById: (id) => api.get(`/itinerarios/${id}`),
  create: (data) => api.post('/itinerarios', data),
  update: (id, data) => api.put(`/itinerarios/${id}`, data),
  delete: (id) => api.delete(`/itinerarios/${id}`),
}

// Servicios de Proveedores
export const proveedoresService = {
  getAll: () => api.get('/proveedores'),
  getById: (id) => api.get(`/proveedores/${id}`),
  create: (data) => api.post('/proveedores', data),
  update: (id, data) => api.put(`/proveedores/${id}`, data),
  delete: (id) => api.delete(`/proveedores/${id}`),
}

// Servicios de Servicios
export const serviciosService = {
  getAll: () => api.get('/servicios'),
  getByProveedor: (proveedorId) => api.get(`/servicios/proveedor/${proveedorId}`),
  create: (data) => api.post('/servicios', data),
  update: (id, data) => api.put(`/servicios/${id}`, data),
  delete: (id) => api.delete(`/servicios/${id}`),
}

// Servicios de Transacciones
export const transaccionesService = {
  getAll: () => api.get('/transacciones'),
  getById: (id) => api.get(`/transacciones/${id}`),
  create: (data) => api.post('/transacciones', data),
  getByReserva: (reservaId) => api.get(`/transacciones/reserva/${reservaId}`),
}

// Servicios de Facturas
export const facturasService = {
  getAll: () => api.get('/facturas'),
  create: (data) => api.post('/facturas', data),
  getById: (id) => api.get(`/facturas/${id}`),
  getByReserva: (reservaId) => api.get(`/facturas/reserva/${reservaId}`),
  download: (id) => api.get(`/facturas/${id}/download`, { responseType: 'blob' }),
}

// Servicios de Reportes
export const reportesService = {
  getResumen: () => api.get('/reportes/resumen'),
  getReservasPorPeriodo: (fechaInicio, fechaFin) => 
    api.get('/reportes/reservas', { params: { fechaInicio, fechaFin } }),
  getIngresosPorPeriodo: (fechaInicio, fechaFin) => 
    api.get('/reportes/ingresos', { params: { fechaInicio, fechaFin } }),
  getGraficaReservas: () => api.get('/reportes/grafica-reservas'), // Para el gráfico de reservas por mes
  getGraficaCategorias: () => api.get('/reportes/grafica-categorias'), // Para el gráfico de ingresos por destino
  getGraficaPreferencias: () => api.get('/reportes/clientes-preferencia'), // Para el gráfico de preferencias de clientes
  getProveedoresRendimiento: () => api.get('/reportes/proveedores-rendimiento'), // Ya existía
  getActividadReciente: () => api.get('/reportes/actividad-reciente'),
  getTopDestinos: () => api.get('/reportes/top-destinos'),
}

export default api
