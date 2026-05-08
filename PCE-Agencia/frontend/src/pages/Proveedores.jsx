import { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, Search, Building2, Phone, Globe } from 'lucide-react'
import Modal from '../components/Modal'
import ProveedorForm from '../components/ProveedorForm'
import { proveedoresService } from '../services/api'

export default function Proveedores() {
  const [proveedores, setProveedores] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [selectedProveedor, setSelectedProveedor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadProveedores()
  }, [])

  const loadProveedores = async () => {
    try {
      setLoading(true)
      const response = await proveedoresService.getAll()
      setProveedores(response.data || [])
    } catch (err) {
      console.error('Error cargando proveedores:', err)
      setError('No se pudieron cargar los proveedores.')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (proveedor) => {
    setSelectedProveedor(proveedor)
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('¿Deseas eliminar este proveedor?')) return

    try {
      await proveedoresService.delete(id)
      setProveedores(proveedores.filter((p) => p.id !== id))
    } catch (err) {
      console.error('Error eliminando proveedor:', err)
      setError('No se pudo eliminar el proveedor.')
    }
  }

  const handleSave = async (proveedorData) => {
    try {
      if (selectedProveedor) {
        const response = await proveedoresService.update(selectedProveedor.id, proveedorData)
        setProveedores(proveedores.map((p) => (p.id === selectedProveedor.id ? response.data : p)))
      } else {
        const response = await proveedoresService.create(proveedorData)
        setProveedores([...proveedores, response.data])
      }
      setShowModal(false)
      setSelectedProveedor(null)
      setError('')
    } catch (err) {
      console.error('Error guardando proveedor:', err)
      setError('No se pudo guardar el proveedor.')
    }
  }

  const filteredProveedores = proveedores.filter((p) =>
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Proveedores</h1>
          <p className="text-gray-600 mt-2">Administra tus proveedores de servicios</p>
        </div>
        <button
          onClick={() => {
            setSelectedProveedor(null)
            setShowModal(true)
          }}
          className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-2 px-6 rounded-lg flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Nuevo Proveedor
        </button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar proveedor..."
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full p-8 text-center">Cargando proveedores...</div>
        ) : filteredProveedores.length === 0 ? (
          <div className="col-span-full p-8 text-center text-gray-600">No se encontraron proveedores.</div>
        ) : (
          filteredProveedores.map((proveedor) => (
            <div key={proveedor.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-primary-100 rounded-lg">
                  <Building2 className="w-6 h-6 text-primary-600" />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${proveedor.activo ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                  {proveedor.activo ? 'Activo' : 'Inactivo'}
                </span>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-1">{proveedor.nombre}</h3>
              <p className="text-sm text-gray-600 mb-4">{proveedor.tipo}</p>

              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  {proveedor.telefono}
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <a href={`http://${proveedor.website}`} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                    {proveedor.website}
                  </a>
                </div>
              </div>

              <p className="text-xs text-gray-500 mb-4">Contacto: {proveedor.contacto}</p>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(proveedor)}
                  className="flex-1 py-2 border border-primary-300 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4 mx-auto" />
                </button>
                <button
                  onClick={() => handleDelete(proveedor.id)}
                  className="flex-1 py-2 border border-red-300 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4 mx-auto" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <Modal
          title={selectedProveedor ? 'Editar Proveedor' : 'Nuevo Proveedor'}
          onClose={() => {
            setShowModal(false)
            setSelectedProveedor(null)
          }}
        >
          <ProveedorForm
            proveedor={selectedProveedor}
            onSave={handleSave}
            onCancel={() => {
              setShowModal(false)
              setSelectedProveedor(null)
            }}
          />
        </Modal>
      )}
    </div>
  )
}
