import { Line, Doughnut, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Title,
  Tooltip,
  Legend
)

export default function Chart({ title, type = 'line', data }) {
  // Si no hay datos, mostramos un mensaje de carga o un placeholder
  if (!data) {
    return (
      <div className="bg-white rounded-lg shadow p-6 flex items-center justify-center h-80">
        <p className="text-gray-500">Cargando datos del gráfico...</p>
      </div>
    )
  }

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        labels: {
          usePointStyle: true,
          padding: 20,
        },
      },
    },
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-6">{title}</h2>
      <div className="relative h-80">
        {type === 'line' && <Line data={data} options={options} />}
        {type === 'doughnut' && <Doughnut data={data} options={options} />}
        {type === 'bar' && <Bar data={data} options={options} />}
      </div>
    </div>
  )
}
