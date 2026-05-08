import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Menu, Home, Users, Calendar, MapPin, DollarSign, 
  TrendingUp, Settings, LogOut, Plane
} from 'lucide-react'
import { useAuthStore } from '../stores/authStore'

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true)
  const { logout, user } = useAuthStore()

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/', roles: ['admin'] },
    { icon: Users, label: 'Mis Reservas', path: '/mis-reservas', roles: ['cliente'] },
    { icon: Users, label: 'Clientes', path: '/clientes', roles: ['admin', 'empleado'] },
    { icon: Calendar, label: 'Reservas', path: '/reservas', roles: ['admin', 'empleado'] },
    { icon: Plane, label: 'Itinerarios', path: '/itinerarios', roles: ['admin', 'empleado', 'cliente'] },
    { icon: MapPin, label: 'Proveedores', path: '/proveedores', roles: ['admin', 'empleado'] },
    { icon: DollarSign, label: 'Transacciones', path: '/transacciones', roles: ['admin'] },
    { icon: TrendingUp, label: 'Reportes', path: '/reportes', roles: ['admin'] },
  ]

  // Filtrar los elementos del menú según el rol del usuario
  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(user?.role)
  )

  return (
    <>
      {/* Sidebar Desktop */}
      <aside className={`hidden md:flex flex-col bg-gradient-to-b from-primary-900 to-primary-800 text-white transition-all duration-300 ${
        isOpen ? 'w-64' : 'w-20'
      }`}>
        {/* Logo */}
        <div className="flex items-center justify-between p-6 border-b border-primary-700">
          <div className={`flex items-center gap-2 ${!isOpen && 'justify-center w-full'}`}>
            <div className="bg-accent-500 p-2 rounded-lg">
              <Plane className="w-5 h-5" />
            </div>
            {isOpen && <span className="font-bold text-lg">Sol y Playa</span>}
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 overflow-y-auto py-6">
          {filteredMenuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="flex items-center gap-4 px-6 py-3 hover:bg-primary-700 transition-colors duration-200 group"
              title={!isOpen ? item.label : ''}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span className="text-sm font-medium">{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="p-6 border-t border-primary-700">
          <button
            onClick={logout}
            className="flex items-center gap-4 px-6 py-3 w-full hover:bg-red-600 rounded-lg transition-colors duration-200"
            title={!isOpen ? 'Logout' : ''}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span className="text-sm font-medium">Cerrar Sesión</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed bottom-6 right-6 bg-primary-600 text-white p-4 rounded-full shadow-lg z-40"
      >
        <Menu className="w-6 h-6" />
      </button>
    </>
  )
}
