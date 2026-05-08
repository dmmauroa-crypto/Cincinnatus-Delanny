import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './stores/authStore'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Clientes from './pages/Clientes'
import Reservas from './pages/Reservas'
import Proveedores from './pages/Proveedores'
import Itinerarios from './pages/Itinerarios'
import Transacciones from './pages/Transacciones'
import Reportes from './pages/Reportes'
import PerfilCliente from './pages/PerfilCliente'
import MisReservas from './pages/MisReservas'
import Register from './pages/Register'

function App() {
  const { isAuthenticated, user } = useAuthStore()

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
        
        {isAuthenticated ? (
          <Route element={<Layout />}>
            <Route
              path="/"
              element={
                user?.role === 'empleado'
                  ? <Navigate to="/clientes" />
                  : user?.role === 'cliente'
                    ? <Navigate to="/mis-reservas" />
                    : <Dashboard />
              }
            />
            <Route path="/clientes" element={<Clientes />} />
            <Route path="/reservas" element={<Reservas />} />
            <Route path="/proveedores" element={<Proveedores />} />
            <Route path="/itinerarios" element={<Itinerarios />} />
            <Route path="/transacciones" element={<Transacciones />} />
            <Route path="/reportes" element={<Reportes />} />
            <Route path="/perfil" element={<PerfilCliente />} />
            <Route path="/mis-reservas" element={<MisReservas />} />
          </Route>
        ) : (
          <>
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </>
        )}
      </Routes>
    </Router>
  )
}

export default App
