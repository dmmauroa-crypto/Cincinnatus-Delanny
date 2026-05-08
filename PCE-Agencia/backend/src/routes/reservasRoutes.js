import express from 'express'
import Joi from 'joi'
import { reservas, transacciones, clientes, facturas } from '../data/inMemoryDb.js'

const router = express.Router()

const reservaSchema = Joi.object({
  cliente: Joi.string().required(),
  destino: Joi.string().required(),
  fechaSalida: Joi.date().iso().required(),
  fechaRegreso: Joi.date().iso().min(Joi.ref('fechaSalida')).required(),
  monto: Joi.number().min(0).required(),
  servicios: Joi.array().items(Joi.string()).default([]),
  notas: Joi.string().allow('', null)
})

// GET - Obtener todas las reservas
router.get('/', (req, res) => {
  const { cliente } = req.query
  
  // Si se proporciona un cliente en la query, filtramos
  if (cliente) {
    const filtradas = reservas.filter(r => 
      r.cliente.toLowerCase().includes(cliente.toLowerCase())
    )
    return res.json(filtradas)
  }
  
  res.json(reservas)
})

// GET - Obtener reserva por ID
router.get('/:id', (req, res) => {
  const reserva = reservas.find(r => r.id == req.params.id)
  if (!reserva) return res.status(404).json({ message: 'Reserva no encontrada' })
  res.json(reserva)
})

// POST - Crear reserva
router.post('/', (req, res) => {
  try {
    // allowUnknown: true permite que el frontend mande campos extra sin que se rompa el backend
    const { error, value } = reservaSchema.validate(req.body, { abortEarly: false, allowUnknown: true })
    if (error) {
      return res.status(400).json({ 
        message: 'Error de validación', 
        details: error.details.map(d => d.message) 
      })
    }

    const nuevaReserva = {
      id: Date.now(),
      ...value,
      estado: 'pendiente',
      fechaCreacion: new Date().toISOString()
    }

    reservas.push(nuevaReserva)

    // Generar transacción automática de tipo ingreso (como registro de deuda/pago esperado)
    transacciones.push({
      id: Date.now() + 1,
      reservaId: nuevaReserva.id,
      fecha: new Date().toISOString(),
      descripcion: `Nueva reserva: ${nuevaReserva.destino} (${nuevaReserva.cliente})`,
      tipo: 'ingreso',
      monto: nuevaReserva.monto,
      estado: 'pendiente'
    })

    res.status(201).json(nuevaReserva)
  } catch (error) {
    res.status(500).json({ message: 'Error al crear reserva' })
  }
})

// PUT - Actualizar reserva
router.put('/:id', (req, res) => {
  try {
    const reserva = reservas.find(r => r.id == req.params.id)
    if (!reserva) return res.status(404).json({ message: 'Reserva no encontrada' })

    const { error, value } = reservaSchema.validate(req.body, { abortEarly: false, allowUnknown: true })
    if (error) {
      return res.status(400).json({ 
        message: 'Error de validación', 
        details: error.details.map(d => d.message) 
      })
    }

    Object.assign(reserva, value)
    res.json(reserva)
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar reserva' })
  }
})

// DELETE - Eliminar reserva
router.delete('/:id', (req, res) => {
  const index = reservas.findIndex(r => r.id == req.params.id)
  if (index === -1) return res.status(404).json({ message: 'Reserva no encontrada' })
  const reservaEliminada = reservas.splice(index, 1)
  res.json(reservaEliminada[0])
})

// POST - Confirmar reserva
router.post('/:id/confirm', (req, res) => {
  const reserva = reservas.find(r => r.id == req.params.id)
  if (!reserva) return res.status(404).json({ message: 'Reserva no encontrada' })

  reserva.estado = 'confirmada'

  const transaccion = transacciones.find(t => t.reservaId == reserva.id)
  if (transaccion) {
    transaccion.estado = 'completada'
    transaccion.fecha = new Date().toISOString()
  }

  const cliente = clientes.find(c => c.email === reserva.cliente || c.nombre === reserva.cliente)
  if (cliente) {
    cliente.historialViajes = cliente.historialViajes || []
    cliente.historialViajes.push({
      reservaId: reserva.id,
      destino: reserva.destino,
      fechaSalida: reserva.fechaSalida,
      fechaRegreso: reserva.fechaRegreso,
      monto: reserva.monto,
      estado: reserva.estado
    })
  }

  const facturaExistente = facturas.find(f => f.reservaId == reserva.id)
  if (!facturaExistente) {
    facturas.push({
      id: 'FAC-' + Date.now(),
      reservaId: reserva.id,
      cliente: reserva.cliente,
      destino: reserva.destino,
      monto: reserva.monto,
      fecha: new Date().toISOString(),
      estado: 'generada'
    })
  }

  res.json(reserva)
})

// POST - Cancelar reserva
router.post('/:id/cancel', (req, res) => {
  const reserva = reservas.find(r => r.id == req.params.id)
  if (!reserva) return res.status(404).json({ message: 'Reserva no encontrada' })

  reserva.estado = 'cancelada'
  const transaccion = transacciones.find(t => t.reservaId == reserva.id)
  if (transaccion) {
    transaccion.estado = 'cancelada'
    transaccion.fecha = new Date().toISOString()
  }
  res.json(reserva)
})

export default router
