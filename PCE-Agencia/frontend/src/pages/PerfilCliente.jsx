import { useState, useEffect } from 'react'
import { User, Mail, Phone, MapPin, Calendar, CheckCircle, Clock, XCircle, Save } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import { reservasService, clientesService } from '../services/api'

export default function PerfilCliente() {
  const { user } = useAuthStore()
  const [reservas, setReservas] = useState([])
  const [perfil, setPerfil] = useState({
    nombre: user?.nombre || '',
    email: user?.email || '',
    telefono: '',
    ciudad: '',
    direccion: '',
    preferencias: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        // Cargamos todas las reservas y filtramos por el nombre/email del cliente
        const resReservas = await reservasService.getAll()
        const misReservas = (resReservas.data || []).filter(r => 
          r.cliente === user?.nombre || r.email === user?.email
        )
        setReservas(misReservas)

        // Intentamos cargar detalles adicionales si el cliente existe en la lista de clientes
        const resClientes = await clientesService.getAll()
        const clienteData = resClientes.data.find(c => c.email === user?.email)
        if (clienteData) {
          setPerfil(clienteData)
        }
      } catch (err) {
        console.error('Error cargando datos del perfil:', err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [user])

  const handleUpdateProfile = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      // En una implementación real, buscaríamos el ID del cliente vinculado al usuario
      // Por simplicidad con inMemoryDb, usamos el email para actualizar
      await clientesService.update(perfil.id || user.id, perfil)
      setMessage({ type: 'success', text: 'Perfil actualizado correctamente' })
    } catch (err) {
      setMessage({ type: 'error', text: 'Error al actualizar el perfil' })
    } finally {
      setSaving(false)
      setTimeout(() => setMessage({ type: '', text: '' }), 3000)
    }
  }

  const getStatusBadge = (status) => {
    const styles = {
      confirmada: 'bg-green-100 text-green-800',
      pendiente: 'bg-yellow-100 text-yellow-800',
      cancelada: 'bg-red-100 text-red-800'
    }
    const icons = {
      confirmada: <CheckCircle className="w-3 h-3" />,
      pendiente: <Clock className="w-3 h-3" />,
      cancelada: <XCircle className="w-3 h-3" />
    }
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${styles[status]}`}>
        {icons[status]}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  if (loading) return <div className="p-8 text-center">Cargando tu perfil...</div>

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Mi Perfil</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Información Personal */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-primary-600 p-6 flex flex-col items-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-primary-600 text-3xl font-bold mb-4">
                {perfil.nombre.charAt(0)}
              </div>
              <h2 className="text-white font-bold text-xl">{perfil.nombre}</h2>
              <p className="text-primary-100 text-sm">Cliente Sol y Playa</p>
            </div>
            
            <form onSubmit={handleUpdateProfile} className="p-6 space-y-4">
              {message.text && (
                <div className={`p-3 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  {message.text}
                </div>
              )}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase">Email</label>
                <div className="flex items-center gap-2 mt-1 text-gray-700">
                  <Mail className="w-4 h-4" />
                  <input 
                    type="email" 
                    className="w-full text-sm focus:outline-none border-b border-transparent focus:border-primary-500"
                    value={perfil.email}
                    onChange={e => setPerfil({...perfil, email: e.target.value})}
                    disabled
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase">Teléfono</label>
                <div className="flex items-center gap-2 mt-1 text-gray-700">
                  <Phone className="w-4 h-4" />
                  <input 
                    type="tel" 
                    className="w-full text-sm focus:outline-none border-b border-gray-200 focus:border-primary-500"
                    value={perfil.telefono}
                    onChange={e => setPerfil({...perfil, telefono: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase">Ciudad</label>
                <div className="flex items-center gap-2 mt-1 text-gray-700">
                  <MapPin className="w-4 h-4" />
                  <input 
                    type="text" 
                    className="w-full text-sm focus:outline-none border-b border-gray-200 focus:border-primary-500"
                    value={perfil.ciudad}
                    onChange={e => setPerfil({...perfil, ciudad: e.target.value})}
                  />
                </div>
              </div>
              <button 
                type="submit"
                disabled={saving}
                className="w-full bg-primary-600 text-white py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Guardando...' : 'Actualizar Datos'}
              </button>
            </form>
          </div>
        </div>

        {/* Mis Reservas */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary-600" />
              Mis Reservas Anteriores y Actuales
            </h3>
            
            <div className="space-y-4">
              {reservas.length === 0 ? (
                <div className="text-center py-12 text-gray-500 italic">
                  No tienes reservas registradas actualmente.
                </div>
              ) : (
                reservas.map(reserva => (
                  <div key={reserva.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors gap-4">
                    <div>
                      <p className="font-bold text-gray-900">{reserva.destino}</p>
                      <p className="text-xs text-gray-500">Del {reserva.fechaSalida} al {reserva.fechaRegreso}</p>
                    </div>
                    <div className="flex items-center gap-4 justify-between md:justify-end">
                      <p className="font-bold text-primary-600">RD$ {reserva.monto.toLocaleString()}</p>
                      {getStatusBadge(reserva.estado)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}