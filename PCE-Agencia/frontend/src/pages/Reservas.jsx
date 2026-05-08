import { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, Search, CheckCircle, XCircle, Clock } from 'lucide-react'
import Modal from '../components/Modal'
import ReservaForm from '../components/ReservaForm'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import { reservasService } from '../services/api'

export default function Reservas() {
  const [reservas, setReservas] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [selectedReserva, setSelectedReserva] = useState(null)
  const [filterStatus, setFilterStatus] = useState('todos')
  const [selectedDate, setSelectedDate] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadReservas()
  }, [])

  const loadReservas = async () => {
    try {
      setLoading(true)
      const response = await reservasService.getAll()
      setReservas(response.data || [])
    } catch (err) {
      console.error('Error cargando reservas:', err)
      setError('No se pudieron cargar las reservas.')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (reserva) => {
    setSelectedReserva(reserva)
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar esta reserva?')) return

    try {
      await reservasService.delete(id)
      setReservas(reservas.filter((r) => r.id !== id))
    } catch (err) {
      console.error('Error eliminando reserva:', err)
      setError('No se pudo eliminar la reserva.')
    }
  }

  const handleSave = async (reservaData) => {
    try {
      if (selectedReserva) {
        const response = await reservasService.update(selectedReserva.id, reservaData)
        setReservas(reservas.map((r) => (r.id === selectedReserva.id ? response.data : r)))
      } else {
        const response = await reservasService.create(reservaData)
        setReservas([...reservas, response.data])
      }
      setShowModal(false)
      setSelectedReserva(null)
      setError('')
    } catch (err) {
      console.error('Error guardando reserva:', err)
      setError('No se pudo guardar la reserva.')
    }
  }

  const handleConfirm = async (reserva) => {
    try {
      const response = await reservasService.confirm(reserva.id)
      setReservas(reservas.map((r) => (r.id === reserva.id ? response.data : r)))
    } catch (err) {
      console.error('Error confirmando reserva:', err)
      setError('No se pudo confirmar la reserva.')
    }
  }

  const handleCancel = async (reserva) => {
    try {
      const response = await reservasService.cancel(reserva.id)
      setReservas(reservas.map((r) => (r.id === reserva.id ? response.data : r)))
    } catch (err) {
      console.error('Error cancelando reserva:', err)
      setError('No se pudo cancelar la reserva.')
    }
  }

  const filteredReservas = reservas.filter((r) => {
    const matchSearch = r.cliente?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchStatus = filterStatus === 'todos' || r.estado === filterStatus
    const matchDate = !selectedDate || new Date(r.fechaSalida).toDateString() === selectedDate.toDateString()
    return matchSearch && matchStatus && matchDate
  })

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmada':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'pendiente':
        return <Clock className="w-5 h-5 text-yellow-600" />
      case 'cancelada':
        return <XCircle className="w-5 h-5 text-red-600" />
      default:
        return null
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmada':
        return 'bg-green-100 text-green-800'
      case 'pendiente':
        return 'bg-yellow-100 text-yellow-800'
      case 'cancelada':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const fechasReservadas = new Set(
    reservas
      .map((r) => new Date(r.fechaSalida))
      .filter((d) => !Number.isNaN(d.getTime()))
      .map((d) => d.toDateString())
  )

  const getTileClassName = ({ date, view }) => {
    if (view === 'month' && fechasReservadas.has(date.toDateString())) {
      return 'bg-primary-100 text-primary-900 rounded-3xl'
    }
    return null
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-8 flex items-center justify-center">
        <div className="rounded-[32px] bg-white p-10 shadow-2xl">
          <p className="text-lg font-semibold text-slate-900">Cargando reservas...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-950">Gestión de Reservas</h1>
          <p className="text-slate-600 mt-2">Administra todas tus reservas de viajes</p>
        </div>
        <button
          onClick={() => {
            setSelectedReserva(null)
            setShowModal(true)
          }}
          className="inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/20 transition hover:-translate-y-0.5"
        >
          <Plus className="w-5 h-5" />
          Nueva Reserva
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <div className="lg:col-span-2 rounded-[28px] bg-white p-6 shadow-md border border-slate-200">
          <div className="relative">
            <Search className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar por cliente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-14 py-3 text-slate-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
            />
          </div>
        </div>

        <div className="rounded-[28px] bg-white p-6 shadow-md border border-slate-200">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
          >
            <option value="todos">Todos</option>
            <option value="confirmada">Confirmadas</option>
            <option value="pendiente">Pendientes</option>
            <option value="cancelada">Canceladas</option>
          </select>
        </div>

        <div className="rounded-[28px] bg-white p-6 shadow-md border border-slate-200">
          <div className="text-right">
            <p className="text-sm text-slate-500 mb-4">Próximas fechas</p>
            <Calendar
              value={selectedDate}
              onChange={setSelectedDate}
              tileClassName={getTileClassName}
            />
            {selectedDate && (
              <button
                type="button"
                onClick={() => setSelectedDate(null)}
                className="mt-4 inline-flex rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-primary-700 transition hover:bg-slate-200"
              >
                Limpiar filtro de fecha
              </button>
            )}
            <p className="mt-4 text-xs text-slate-500">Días marcados tienen al menos una reserva programada.</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-[28px] border border-red-200 bg-red-50 p-4 text-red-700 shadow-sm">
          {error}
        </div>
      )}

      <div className="grid gap-4">
        {filteredReservas.length > 0 ? (
          filteredReservas.map((reserva) => (
            <div key={reserva.id} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="text-lg font-semibold text-slate-950">{reserva.cliente}</h3>
                    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(reserva.estado)}`}>
                      {getStatusIcon(reserva.estado)}
                      {reserva.estado.charAt(0).toUpperCase() + reserva.estado.slice(1)}
                    </span>
                  </div>
                  <p className="text-slate-600 mb-3">{reserva.destino}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                    <span>Salida: {reserva.fechaSalida}</span>
                    <span>Regreso: {reserva.fechaRegreso}</span>
                    <span className="font-semibold text-primary-600">RD$ {reserva.monto.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleEdit(reserva)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-primary-600 transition hover:border-primary-300 hover:bg-primary-50"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleConfirm(reserva)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition hover:bg-emerald-100"
                  >
                    ✅
                  </button>
                  <button
                    onClick={() => handleCancel(reserva)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 transition hover:bg-amber-100"
                  >
                    ✕
                  </button>
                  <button
                    onClick={() => handleDelete(reserva.id)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600 transition hover:bg-red-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-[28px] bg-white p-10 text-center text-slate-500 shadow-sm">
            No se encontraron reservas con los filtros seleccionados.
          </div>
        )}
      </div>

      {showModal && (
        <Modal
          title={selectedReserva ? 'Editar Reserva' : 'Nueva Reserva'}
          onClose={() => {
            setShowModal(false)
            setSelectedReserva(null)
          }}
        >
          <ReservaForm
            reserva={selectedReserva}
            onSave={handleSave}
            onCancel={() => {
              setShowModal(false)
              setSelectedReserva(null)
            }}
          />
        </Modal>
      )}
    </div>
  )
}
