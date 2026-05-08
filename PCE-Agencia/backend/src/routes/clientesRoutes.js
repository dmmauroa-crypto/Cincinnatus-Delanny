import express from 'express'
import Joi from 'joi'
import jwt from 'jsonwebtoken'
import { clientes } from '../data/inMemoryDb.js'

const router = express.Router()

// Middleware para verificar el token y el rol
const verificarToken = (req, res, next) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) return res.status(401).json({ message: 'Token no proporcionado' })

  jwt.verify(token, process.env.JWT_SECRET || 'tu_secreto_seguro', (err, user) => {
    if (err) return res.status(403).json({ message: 'Token inválido o expirado' })
    req.user = user
    next()
  })
}

const clienteSchema = Joi.object({
  nombre: Joi.string().min(3).max(100).required(),
  email: Joi.string().email().required(),
  telefono: Joi.string().allow('', null),
  ciudad: Joi.string().allow('', null),
  direccion: Joi.string().allow('', null),
  preferencias: Joi.string().allow('', null)
})

// GET - Obtener todos los clientes
router.get('/', (req, res) => {
  res.json(clientes)
})

// GET - Obtener cliente por ID
router.get('/:id', (req, res) => {
  const cliente = clientes.find(c => c.id == req.params.id)
  if (!cliente) {
    return res.status(404).json({ message: 'Cliente no encontrado' })
  }
  res.json(cliente)
})

// POST - Crear cliente
router.post('/', (req, res) => {
  try {
    const { error, value } = clienteSchema.validate(req.body, { abortEarly: false })
    if (error) {
      return res.status(400).json({ 
        message: 'Error de validación', 
        details: error.details.map(d => d.message) 
      })
    }

    const nuevoCliente = {
      id: Date.now(),
      ...value,
      fechaRegistro: new Date(),
      historialViajes: []
    }

    clientes.push(nuevoCliente)
    res.status(201).json(nuevoCliente)
  } catch (error) {
    res.status(500).json({ message: 'Error al crear cliente' })
  }
})

// PUT - Actualizar cliente
router.put('/:id', (req, res) => {
  try {
    const cliente = clientes.find(c => c.id == req.params.id)
    if (!cliente) {
      return res.status(404).json({ message: 'Cliente no encontrado' })
    }

    const { error, value } = clienteSchema.validate(req.body, { abortEarly: false, allowUnknown: true })
    if (error) {
      return res.status(400).json({ 
        message: 'Error de validación', 
        details: error.details.map(d => d.message) 
      })
    }

    Object.assign(cliente, value)
    res.json(cliente)
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar cliente' })
  }
})

// DELETE - Eliminar cliente
router.delete('/:id', verificarToken, (req, res) => {
  // Diferenciación de roles: Solo admin elimina
  if (req.user && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Acceso denegado: Solo administradores pueden eliminar clientes' })
  }

  const index = clientes.findIndex(c => c.id == req.params.id)
  if (index === -1) {
    return res.status(404).json({ message: 'Cliente no encontrado' })
  }

  const clienteEliminado = clientes.splice(index, 1)
  res.json({ message: 'Cliente eliminado', cliente: clienteEliminado[0] })
})

// GET - Historial de viajes del cliente
router.get('/:id/historial', (req, res) => {
  const cliente = clientes.find(c => c.id == req.params.id)
  if (!cliente) {
    return res.status(404).json({ message: 'Cliente no encontrado' })
  }
  res.json(cliente.historialViajes || [])
})

export default router
