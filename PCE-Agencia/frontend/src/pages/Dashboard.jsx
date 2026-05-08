import { useEffect, useState } from 'react'
import { TrendingUp, Users, Calendar, DollarSign, AlertCircle } from 'lucide-react'
import { reportesService } from '../services/api'
import StatCard from '../components/StatCard'
import Chart from '../components/Chart'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalReservas: 0,
    totalIngresos: 0,
    clientesActivos: 0,
    reservasProximas: 0,
    tendencias: {
      reservasMes: 0,
      ingresosMes: 0,
      clientesNuevos: 0,
    }
  })
  const [reservasChart, setReservasChart] = useState(null)
  const [ingresosChart, setIngresosChart] = useState(null)
  const [actividad, setActividad] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      setLoading(true)
      const [resumen, resGrafica, ingGrafica, resActividad] = await Promise.all([
        reportesService.getResumen(),
        reportesService.getGraficaReservas(),
        reportesService.getGraficaCategorias(),
        reportesService.getActividadReciente()
      ])

      setStats(resumen.data)
      setActividad(resActividad.data)

      setReservasChart({
        labels: resGrafica.data.map(d => d.label),
        datasets: [{
          label: 'Reservas Mensuales',
          data: resGrafica.data.map(d => d.valor),
          borderColor: '#0284c7',
          backgroundColor: 'rgba(2, 132, 199, 0.12)',
          tension: 0.4,
          fill: true,
          pointRadius: 4,
          pointBackgroundColor: '#0284c7',
        }]
      })

      setIngresosChart({
        labels: ingGrafica.data.map(d => d.label),
        datasets: [{
          data: ingGrafica.data.map(d => d.valor),
          backgroundColor: ['#0284c7', '#059669', '#d97706', '#7c3aed', '#ec4899', '#f43f5e'],
          borderColor: '#fff',
          borderWidth: 2,
        }]
      })
    } catch (err) {
      setError('Error al cargar estadísticas')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-8 flex items-center justify-center">
        <div className="rounded-[32px] bg-white p-10 shadow-2xl">
          <p className="text-lg font-semibold text-slate-900">Cargando dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mb-8 rounded-[32px] bg-white p-8 shadow-2xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Panel de control</p>
            <h1 className="text-4xl font-bold text-slate-950">Dashboard</h1>
            <p className="mt-3 max-w-2xl text-slate-600">Visualiza el rendimiento de ventas, seguimiento de reservas y actividad reciente en un solo lugar.</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-[28px] border border-red-200 bg-red-50 p-4 text-red-700 shadow-sm">
          <AlertCircle className="inline mr-2 h-5 w-5 align-text-bottom" />
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Reservas"
          value={stats.totalReservas}
          icon={Calendar}
          color="blue"
          trend={`${stats.tendencias.reservasMes >= 0 ? '+' : ''}${stats.tendencias.reservasMes.toFixed(1)}% este mes`}
        />
        <StatCard
          title="Ingresos Totales"
          value={`RD$ ${stats.totalIngresos.toLocaleString()}`}
          icon={DollarSign}
          color="green"
          trend={`${stats.tendencias.ingresosMes >= 0 ? '+' : ''}${stats.tendencias.ingresosMes.toFixed(1)}% vs mes pasado`}
        />
        <StatCard
          title="Clientes Activos"
          value={stats.clientesActivos}
          icon={Users}
          color="purple"
          trend={`${stats.tendencias.clientesNuevos >= 0 ? '+' : ''}${stats.tendencias.clientesNuevos} nuevos este mes`}
        />
        <StatCard
          title="Próximas Reservas"
          value={stats.reservasProximas}
          icon={TrendingUp}
          color="orange"
          trend="En los próximos 7 días"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Chart title="Tendencia de Reservas" type="line" data={reservasChart} />
        <Chart title="Ingresos por Destino" type="doughnut" data={ingresosChart} />
      </div>

      <div className="rounded-[32px] bg-white p-6 shadow-2xl">
        <h2 className="text-xl font-semibold text-slate-900 mb-6">Actividad Reciente</h2>
        <div className="grid gap-4">
          {actividad.length > 0 ? (
            actividad.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between gap-4 rounded-[24px] bg-slate-50 p-4">
                <p className="text-slate-700">{item.descripcion}</p>
                <span className="text-xs uppercase tracking-[0.2em] text-slate-500">{new Date(item.fecha).toLocaleString()}</span>
              </div>
            ))
          ) : (
            <p className="text-slate-500 italic text-center py-8">No hay actividad reciente.</p>
          )}
        </div>
      </div>
    </div>
  )
}
