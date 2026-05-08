import { useEffect, useState } from 'react'
import { Calendar, CheckCircle, Clock, XCircle, Trash2, Plus } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import Modal from '../components/Modal'
import ReservaForm from '../components/ReservaForm'
import { reservasService } from '../services/api'

export default function MisReservas() {
  const { user } = useAuthStore()
  const [reservas, setReservas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    loadMisReservas()
  }, [user])

  const loadMisReservas = async () => {
    try {
      setLoading(true)
      const response = await reservasService.getAll()
      const data = response.data || []
      const misReservas = data.filter((reserva) =>
        reserva.cliente === user?.nombre || reserva.cliente === user?.email
      )
      setReservas(misReservas)
    } catch (err) {
      setError('No se pudieron cargar tus reservas. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = async (reserva) => {
    if (!window.confirm('¿Deseas cancelar esta reserva?')) return
    try {
      await reservasService.cancel(reserva.id)
      loadMisReservas()
    } catch (err) {
      setError('No se pudo cancelar la reserva. Intenta nuevamente.')
    }
  }

  const handleCreateReserva = () => {
    setShowModal(true)
  }

  const handleSaveReserva = async (reservaData) => {
    try {
      await reservasService.create(reservaData)
      setShowModal(false)
      loadMisReservas()
    } catch (err) {
      setError('No se pudo crear la reserva. Intenta nuevamente.')
    }
  }

  const getStatusBadge = (status) => {
    if (status === 'confirmada') return <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 text-xs font-semibold">Confirmada</span>
    if (status === 'pendiente') return <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-xs font-semibold">Pendiente</span>
    return <span className="px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-semibold">Cancelada</span>
  }

  const getStatusIcon = (status) => {
    if (status === 'confirmada') return <CheckCircle className="w-4 h-4 text-green-600" />
    if (status === 'pendiente') return <Clock className="w-4 h-4 text-yellow-600" />
    return <XCircle className="w-4 h-4 text-red-600" />
  }

  return (
    <div className="p-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mis Reservas</h1>
          <p className="text-gray-600 mt-2">Aquí puedes ver tus viajes reservados y gestionar tus próximas fechas.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={handleCreateReserva}
            className="inline-flex items-center gap-2 px-5 py-3 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nueva reserva
          </button>
          <div className="bg-white rounded-2xl shadow p-4 flex items-center gap-3">
            <Calendar className="w-6 h-6 text-primary-600" />
            <div>
              <p className="text-xs text-gray-500">Usuario</p>
              <p className="font-semibold text-gray-900">{user?.nombre}</p>
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-gray-500">Cargando tus reservas...</div>
      ) : reservas.length === 0 ? (
        <div className="p-8 bg-white rounded-3xl shadow text-center text-gray-500">No tienes reservas registradas.</div>
      ) : (
        <div className="space-y-6">
          {reservas.map((reserva) => (
            <div key={reserva.id} className="bg-white rounded-3xl shadow p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-lg font-bold text-gray-900">{reserva.destino}</span>
                    {getStatusBadge(reserva.estado)}
                  </div>
                  <p className="text-gray-600">Cliente: {reserva.cliente}</p>
                  <p className="text-gray-600">Salida: {reserva.fechaSalida}</p>
                  <p className="text-gray-600">Regreso: {reserva.fechaRegreso}</p>
                </div>

                <div className="text-right">
                  <p className="text-gray-500 text-sm">Monto total</p>
                  <p className="text-2xl font-bold text-primary-600">RD$ {Number(reserva.monto).toLocaleString()}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  {getStatusIcon(reserva.estado)}
                  <span>{reserva.estado === 'confirmada' ? 'Viaje confirmado' : reserva.estado === 'pendiente' ? 'Reserva pendiente' : 'Reserva cancelada'}</span>
                </div>
                {reserva.estado === 'pendiente' && (
                  <button
                    onClick={() => handleCancel(reserva)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    Cancelar reserva
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <Modal
          title="Crear nueva reserva"
          onClose={() => setShowModal(false)}
        >
          <ReservaForm
            onSave={handleSaveReserva}
            onCancel={() => setShowModal(false)}
            fixedCliente={user?.email || user?.nombre}
            hideCliente
          />
        </Modal>
      )}
    </div>
  )
}
