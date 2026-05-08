import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/authRoutes.js'
import clientesRoutes from './routes/clientesRoutes.js'
import reservasRoutes from './routes/reservasRoutes.js'
import proveedoresRoutes from './routes/proveedoresRoutes.js'
import serviciosRoutes from './routes/serviciosRoutes.js'
import transaccionesRoutes from './routes/transaccionesRoutes.js'
import facturasRoutes from './routes/facturasRoutes.js'
import itinerariosRoutes from './routes/itinerariosRoutes.js'
import reportesRoutes from './routes/reportesRoutes.js'
import authenticateToken from './middleware/auth.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes Públicas
app.use('/api/auth', authRoutes)

// Routes Protegidas
app.use('/api/clientes', authenticateToken, clientesRoutes)
app.use('/api/reservas', authenticateToken, reservasRoutes)
app.use('/api/proveedores', authenticateToken, proveedoresRoutes)
app.use('/api/servicios', authenticateToken, serviciosRoutes)
app.use('/api/transacciones', authenticateToken, transaccionesRoutes)
app.use('/api/facturas', authenticateToken, facturasRoutes)
app.use('/api/itinerarios', authenticateToken, itinerariosRoutes)
app.use('/api/reportes', authenticateToken, reportesRoutes)

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'API en línea', timestamp: new Date().toISOString() })
})

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  })
})

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' })
})

app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en puerto ${PORT}`)
  console.log(`📍 URL: http://localhost:${PORT}`)
})
