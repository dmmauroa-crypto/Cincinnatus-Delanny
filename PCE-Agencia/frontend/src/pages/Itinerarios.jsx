import { useState, useEffect } from 'react'
import { Plus, MapPin, Clock, Users, DollarSign, Trash2, Edit2 } from 'lucide-react'
import Modal from '../components/Modal'
import ItinerarioForm from '../components/ItinerarioForm'
import { itinerariosService } from '../services/api'

export default function Itinerarios() {
  const [itinerarios, setItinerarios] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [selectedItinerario, setSelectedItinerario] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadItinerarios()
  }, [])

  const loadItinerarios = async () => {
    try {
      setLoading(true)
      const response = await itinerariosService.getAll()
      setItinerarios(response.data || [])
    } catch (err) {
      console.error('Error cargando itinerarios:', err)
      setError('No se pudieron cargar los itinerarios.')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (itinerario) => {
    setSelectedItinerario(itinerario)
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('¿Deseas eliminar este itinerario?')) return

    try {
      await itinerariosService.delete(id)
      setItinerarios(itinerarios.filter((i) => i.id !== id))
    } catch (err) {
      console.error('Error eliminando itinerario:', err)
      setError('No se pudo eliminar el itinerario.')
    }
  }

  const handleSave = async (datos) => {
    try {
      if (selectedItinerario) {
        const response = await itinerariosService.update(selectedItinerario.id, datos)
        setItinerarios(itinerarios.map((i) => (i.id === selectedItinerario.id ? response.data : i)))
      } else {
        const response = await itinerariosService.create(datos)
        setItinerarios([...itinerarios, response.data])
      }
      setShowModal(false)
      setSelectedItinerario(null)
      setError('')
    } catch (err) {
      console.error('Error guardando itinerario:', err)
      setError('No se pudo guardar el itinerario.')
    }
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Itinerarios Personalizados</h1>
          <p className="text-gray-600 mt-2">Crea y gestiona itinerarios de viaje</p>
        </div>
        <button
          onClick={() => {
            setSelectedItinerario(null)
            setShowModal(true)
          }}
          className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-2 px-6 rounded-lg flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Nuevo Itinerario
        </button>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          <div className="col-span-full p-8 text-center">Cargando itinerarios...</div>
        ) : itinerarios.length === 0 ? (
          <div className="col-span-full p-8 text-center text-gray-600">No hay itinerarios disponibles.</div>
        ) : (
          itinerarios.map((itinerario) => (
            <div key={itinerario.id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-r from-primary-500 to-accent-500 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{itinerario.titulo}</h3>
                <p className="text-sm opacity-90">{itinerario.cliente}</p>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center gap-3 text-gray-700">
                  <MapPin className="w-5 h-5 text-primary-600" />
                  <span>{itinerario.destino}</span>
                </div>

                <div className="flex items-center gap-3 text-gray-700">
                  <Clock className="w-5 h-5 text-primary-600" />
                  <span>{itinerario.duracion} días</span>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Actividades:</h4>
                  <ul className="space-y-1">
                    {itinerario.actividades?.map((actividad, idx) => (
                      <li key={idx} className="text-sm text-gray-600 ml-4 before:content-['•'] before:mr-2">
                        {actividad}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Precio por persona</p>
                    <p className="text-xl font-bold text-primary-600">RD$ {Number(itinerario.precio).toLocaleString()}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(itinerario)}
                      className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(itinerario.id)}
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <Modal
          title={selectedItinerario ? 'Editar Itinerario' : 'Nuevo Itinerario'}
          onClose={() => {
            setShowModal(false)
            setSelectedItinerario(null)
          }}
        >
          <ItinerarioForm
            itinerario={selectedItinerario}
            onSave={handleSave}
            onCancel={() => {
              setShowModal(false)
              setSelectedItinerario(null)
            }}
          />
        </Modal>
      )}
    </div>
  )
}
