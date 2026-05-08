import { TrendingUp, TrendingDown } from 'lucide-react'

export default function StatCard({ title, value, icon: Icon, color = 'blue', trend }) {
  const colorStyles = {
    blue: {
      card: 'from-sky-50 to-sky-100 border-sky-200 text-sky-900',
      icon: 'bg-white/90 text-sky-600',
      accent: 'text-sky-600',
    },
    green: {
      card: 'from-emerald-50 to-emerald-100 border-emerald-200 text-emerald-900',
      icon: 'bg-white/90 text-emerald-600',
      accent: 'text-emerald-600',
    },
    purple: {
      card: 'from-violet-50 to-violet-100 border-violet-200 text-violet-900',
      icon: 'bg-white/90 text-violet-600',
      accent: 'text-violet-600',
    },
    orange: {
      card: 'from-orange-50 to-orange-100 border-orange-200 text-orange-900',
      icon: 'bg-white/90 text-orange-600',
      accent: 'text-orange-600',
    },
  }

  const styles = colorStyles[color] || colorStyles.blue
  const isTrendingUp = trend?.includes('+')

  return (
    <div className={`rounded-[28px] border ${styles.card} bg-gradient-to-br p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_100px_rgba(15,23,42,0.12)]`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold tracking-[0.12em] text-slate-500 uppercase mb-2">{title}</p>
          <p className="text-3xl font-bold leading-tight">{value}</p>
        </div>
        <div className={`flex h-14 w-14 items-center justify-center rounded-3xl shadow-sm ${styles.icon}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
      {trend && (
        <div className="mt-5 flex items-center gap-2 text-sm">
          {isTrendingUp ? (
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          ) : (
            <TrendingDown className="h-4 w-4 text-red-600" />
          )}
          <span className={`font-medium ${isTrendingUp ? 'text-emerald-600' : 'text-red-600'}`}>{trend}</span>
        </div>
      )}
    </div>
  )
}
