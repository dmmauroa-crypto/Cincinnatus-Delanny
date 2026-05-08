import { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, Search, Phone, Mail, MapPin } from 'lucide-react'
import { clientesService } from '../services/api'
import Modal from '../components/Modal'
import ClienteForm from '../components/ClienteForm'
import { useAuthStore } from '../stores/authStore'

export default function Clientes() {
  const [clientes, setClientes] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [selectedCliente, setSelectedCliente] = useState(null)
  const [error, setError] = useState('')
  const { user } = useAuthStore()
  const isAdmin = user?.role === 'admin'

  useEffect(() => {
    loadClientes()
  }, [])

  const loadClientes = async () => {
    try {
      setLoading(true)
      const response = await clientesService.getAll()
      setClientes(response.data || [])
    } catch (err) {
      console.error('Error cargando clientes:', err)
      setError('No se pudieron cargar los clientes. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (cliente) => {
    setSelectedCliente(cliente)
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este cliente?')) return

    try {
      await clientesService.delete(id)
      setClientes(clientes.filter((c) => c.id !== id))
    } catch (err) {
      console.error('Error al eliminar cliente:', err)
      setError('No se pudo eliminar el cliente. Intenta nuevamente.')
    }
  }

  const handleSave = async (clienteData) => {
    try {
      if (selectedCliente) {
        const response = await clientesService.update(selectedCliente.id, clienteData)
        setClientes(clientes.map((c) => (c.id === selectedCliente.id ? response.data : c)))
      } else {
        const response = await clientesService.create(clienteData)
        setClientes([...clientes, response.data])
      }
      setShowModal(false)
      setSelectedCliente(null)
      setError('')
    } catch (err) {
      console.error('Error guardando cliente:', err)
      setError('No se pudo guardar el cliente. Revisa los datos e intenta nuevamente.')
    }
  }

  const filteredClientes = clientes.filter(
    (c) =>
      c.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Clientes</h1>
          <p className="text-gray-600 mt-2">Administra la información de tus clientes</p>
        </div>
        {isAdmin && (
          <button
            onClick={() => {
              setSelectedCliente(null)
              setShowModal(true)
            }}
            className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-2 px-6 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Nuevo Cliente
          </button>
        )}
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nombre o email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">Cargando clientes...</div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Nombre</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Teléfono</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Ciudad</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-700 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredClientes.map((cliente) => (
                <tr key={cliente.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm">
                        {cliente.nombre?.charAt(0)}
                      </div>
                      <p className="font-medium text-gray-900">{cliente.nombre}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600 flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    {cliente.email}
                  </td>
                  <td className="px-6 py-4 text-gray-600 flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    {cliente.telefono}
                  </td>
                  <td className="px-6 py-4 text-gray-600 flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {cliente.ciudad}
                  </td>
                  <td className="px-6 py-4 text-right">
                    {isAdmin ? (
                      <>
                        <button
                          onClick={() => handleEdit(cliente)}
                          className="text-primary-600 hover:text-primary-700 mr-4"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(cliente.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <span className="text-xs text-gray-400 italic">Solo lectura</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <Modal
          title={selectedCliente ? 'Editar Cliente' : 'Nuevo Cliente'}
          onClose={() => {
            setShowModal(false)
            setSelectedCliente(null)
          }}
        >
          <ClienteForm
            cliente={selectedCliente}
            onSave={handleSave}
            onCancel={() => {
              setShowModal(false)
              setSelectedCliente(null)
            }}
          />
        </Modal>
      )}
    </div>
  )
}
