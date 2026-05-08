import { useEffect, useState } from 'react'
import { Download, TrendingUp, Users, DollarSign, Calendar } from 'lucide-react'
import Chart from '../components/Chart'
import { reportesService } from '../services/api'
import jsPDF from 'jspdf'

export default function Reportes() {
  const [dateRange, setDateRange] = useState('mes')
  const [stats, setStats] = useState({
    totalReservas: 0,
    totalIngresos: 0,
    clientesActivos: 0,
    reservasProximas: 0,
  })
  const [reservasChart, setReservasChart] = useState(null)
  const [ingresosChart, setIngresosChart] = useState(null)
  const [prefsChart, setPrefsChart] = useState(null)
  const [topDestinos, setTopDestinos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadStats()
  }, [])

  const generatePDF = () => {
    const doc = new jsPDF()

    doc.setFontSize(20)
    doc.text('Reporte de Agencia de Viajes', 20, 30)

    doc.setFontSize(12)
    doc.text(`Generado el: ${new Date().toLocaleDateString()}`, 20, 45)

    doc.setFontSize(16)
    doc.text('Estadísticas Generales:', 20, 65)
    doc.setFontSize(12)
    doc.text(`Total de Reservas: ${stats.totalReservas}`, 20, 80)
    doc.text(`Ingresos Totales: RD$ ${stats.totalIngresos.toLocaleString()}`, 20, 90)
    doc.text(`Clientes Activos: ${stats.clientesActivos}`, 20, 100)
    doc.text(`Reservas Próximas: ${stats.reservasProximas}`, 20, 110)

    if (topDestinos.length > 0) {
      doc.setFontSize(16)
      doc.text('Top Destinos:', 20, 130)
      doc.setFontSize(12)
      topDestinos.forEach((destino, index) => {
        doc.text(`${index + 1}. ${destino.destino} - ${destino.reservas} reservas`, 20, 145 + index * 10)
      })
    }

    doc.save('reporte-agencia-viajes.pdf')
  }

  const loadStats = async () => {
    try {
      setLoading(true)
      const [resumen, resGrafica, ingGrafica, prefGrafica, resDestinos] = await Promise.all([
        reportesService.getResumen(),
        reportesService.getGraficaReservas(),
        reportesService.getGraficaCategorias(),
        reportesService.getGraficaPreferencias(),
        reportesService.getTopDestinos()
      ])

      setStats(resumen.data)
      setReservasChart({
        labels: resGrafica.data.map(d => d.label),
        datasets: [{
          label: 'Reservas',
          data: resGrafica.data.map(d => d.valor),
          borderColor: '#0284c7',
          backgroundColor: 'rgba(2, 132, 199, 0.15)',
          tension: 0.4,
          fill: true,
          pointRadius: 4,
          pointHoverRadius: 6,
        }]
      })

      setIngresosChart({
        labels: ingGrafica.data.map(d => d.label),
        datasets: [{
          data: ingGrafica.data.map(d => d.valor),
          backgroundColor: ['#0284c7', '#059669', '#d97706', '#7c3aed', '#ec4899'],
          borderColor: '#fff',
          borderWidth: 2,
        }]
      })

      setPrefsChart({
        labels: prefGrafica.data.map(d => d.label),
        datasets: [{
          label: 'Clientes con esta preferencia',
          data: prefGrafica.data.map(d => d.valor),
          backgroundColor: '#0284c7',
        }]
      })

      setTopDestinos(resDestinos.data)
    } catch (err) {
      console.error('Error cargando reportes:', err)
      setError('No se pudieron obtener los reportes. Verifica tu conexión o permisos.')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-8 flex items-center justify-center">
        <div className="rounded-[32px] bg-white p-10 shadow-2xl">
          <p className="text-lg font-semibold text-slate-900">Cargando reportes...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <section className="mb-8 rounded-[32px] bg-gradient-to-r from-primary-600 to-primary-500 p-8 text-white shadow-2xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-100/80 mb-3">Reporte ejecutivo</p>
            <h1 className="text-4xl font-bold tracking-tight">Reportes y Análisis</h1>
            <p className="mt-3 max-w-xl text-base text-cyan-100/85">Visualiza el comportamiento de reservas, clientes e ingresos con una vista moderna y gráfica.</p>
          </div>
          <button
            onClick={generatePDF}
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-xl shadow-slate-950/10 transition duration-300 hover:-translate-y-0.5"
          >
            <Download className="mr-2 h-5 w-5 text-primary-600" />
            Descargar PDF
          </button>
        </div>
      </section>

      <div className="mb-8 flex flex-wrap gap-3">
        {['semana', 'mes', 'trimestre', 'año'].map((range) => (
          <button
            key={range}
            onClick={() => setDateRange(range)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${
              dateRange === range
                ? 'bg-white text-primary-700 shadow-lg'
                : 'bg-white/80 text-slate-700 border border-slate-200 hover:bg-white'
            }`}
          >
            Este {range.charAt(0).toUpperCase() + range.slice(1)}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-6 rounded-[28px] border border-red-200 bg-red-50 p-4 text-red-700 shadow-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Reservas Totales', value: stats.totalReservas, icon: Calendar },
          { label: 'Clientes', value: stats.clientesActivos, icon: Users },
          { label: 'Ingresos', value: `RD$ ${Number(stats.totalIngresos).toLocaleString()}`, icon: DollarSign },
          { label: 'Reservas Próximas', value: stats.reservasProximas, icon: TrendingUp },
        ].map((item) => (
          <div key={item.label} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">{item.label}</p>
                <p className="text-3xl font-bold text-slate-900">{item.value}</p>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-primary-600 shadow-sm">
                <item.icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Chart title="Reservas por Mes" type="line" data={reservasChart} />
        <Chart title="Distribución de Ingresos" type="doughnut" data={ingresosChart} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Chart title="Intereses de Clientes" type="bar" data={prefsChart} />
        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-bold text-slate-900">Top Destinos</h2>
          <div className="space-y-5">
            {topDestinos.length > 0 ? (
              topDestinos.map((item, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900">{item.destino}</span>
                    <span className="text-sm text-slate-500">{item.reservas} reservas</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-primary-600 transition-all"
                      style={{ width: `${item.porcentaje}%` }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-slate-500 italic">No hay datos de reservas aún.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
