import { useEffect, useState } from 'react'
import { DollarSign, TrendingUp, Calendar, User } from 'lucide-react'
import { transaccionesService } from '../services/api'

export default function Transacciones() {
  const [transacciones, setTransacciones] = useState([])
  const [filterType, setFilterType] = useState('todos')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadTransacciones()
  }, [])

  const loadTransacciones = async () => {
    try {
      setLoading(true)
      const response = await transaccionesService.getAll()
      setTransacciones(response.data || [])
    } catch (err) {
      console.error('Error cargando transacciones:', err)
      setError('No se pudieron cargar las transacciones.')
    } finally {
      setLoading(false)
    }
  }

  const filteredTransacciones = transacciones.filter(
    (t) => filterType === 'todos' || t.tipo === filterType
  )

  const totalEntradas = transacciones
    .filter((t) => t.tipo === 'ingreso')
    .reduce((sum, t) => sum + Number(t.monto || 0), 0)

  const totalSalidas = transacciones
    .filter((t) => t.tipo === 'egreso')
    .reduce((sum, t) => sum + Number(t.monto || 0), 0)

  const balance = totalEntradas - totalSalidas

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Transacciones Financieras</h1>
        <p className="text-gray-600 mt-2">Gestión de pagos e ingresos</p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Ingresos Totales</p>
              <p className="text-2xl font-bold text-green-600">RD$ {totalEntradas.toLocaleString()}</p>
            </div>
            <DollarSign className="w-12 h-12 text-green-200" />
          </div>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Egresos Totales</p>
              <p className="text-2xl font-bold text-red-600">RD$ {totalSalidas.toLocaleString()}</p>
            </div>
            <TrendingUp className="w-12 h-12 text-red-200" />
          </div>
        </div>

        <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Balance</p>
              <p className="text-2xl font-bold text-primary-600">RD$ {balance.toLocaleString()}</p>
            </div>
            <DollarSign className="w-12 h-12 text-primary-200" />
          </div>
        </div>
      </div>

      <div className="mb-6">
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="todos">Todas las transacciones</option>
          <option value="ingreso">Ingresos</option>
          <option value="egreso">Egresos</option>
        </select>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Fecha</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Descripción</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Concepto</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Monto</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredTransacciones.map((transaccion) => (
              <tr key={transaccion.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 flex items-center gap-2 text-gray-700">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  {new Date(transaccion.fecha).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-gray-700">{transaccion.descripcion}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    transaccion.tipo === 'ingreso' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {transaccion.tipo.charAt(0).toUpperCase() + transaccion.tipo.slice(1)}
                  </span>
                </td>
                <td className={`px-6 py-4 font-bold text-lg ${
                  transaccion.tipo === 'ingreso' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaccion.tipo === 'ingreso' ? '+' : '-'} RD$ {Number(transaccion.monto).toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    transaccion.estado === 'completada' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {transaccion.estado.charAt(0).toUpperCase() + transaccion.estado.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
