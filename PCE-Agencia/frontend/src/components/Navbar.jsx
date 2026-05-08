import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bell, Search, ChevronDown } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'

export default function Navbar() {
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const { user, logout } = useAuthStore()

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      {/* Search Bar */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4 ml-6">
        {/* Notifications */}
        <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile Menu */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-bold">
              {user?.nombre?.charAt(0) || 'U'}
            </div>
            <div className="text-sm">
              <p className="font-medium text-gray-800">{user?.nombre || 'Usuario'}</p>
              <p className="text-xs text-gray-500">{user?.role || 'Empleado'}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-600" />
          </button>

          {/* Dropdown Menu */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
              <Link
                to="/perfil"
                onClick={() => setShowProfileMenu(false)}
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-t-lg"
              >
                Mi Perfil
              </Link>
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                Configuración
              </a>
              <button
                onClick={() => {
                  logout()
                  setShowProfileMenu(false)
                }}
                className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 rounded-b-lg"
              >
                Cerrar Sesión
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
