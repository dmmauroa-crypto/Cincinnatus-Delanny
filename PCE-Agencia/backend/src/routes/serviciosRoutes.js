import express from 'express'
import Joi from 'joi'
import { servicios } from '../data/inMemoryDb.js'

const router = express.Router()

const servicioSchema = Joi.object({
  nombre: Joi.string().min(2).required(),
  descripcion: Joi.string().allow('', null),
  proveedorId: Joi.number().required(),
  precio: Joi.number().min(0).required(),
  categoria: Joi.string().allow('', null),
  disponibilidad: Joi.boolean().default(true)
})

router.get('/', (req, res) => res.json(servicios))
router.get('/proveedor/:proveedorId', (req, res) => {
  const filtrados = servicios.filter(s => s.proveedorId == req.params.proveedorId)
  res.json(filtrados)
})

router.post('/', (req, res) => {
  const { error, value } = servicioSchema.validate(req.body, { abortEarly: false, allowUnknown: true })
  if (error) {
    return res.status(400).json({
      message: 'Error de validación',
      details: error.details.map(d => d.message)
    })
  }

  const nuevoServicio = {
    id: Date.now(),
    ...value,
    fechaCreacion: new Date().toISOString()
  }
  servicios.push(nuevoServicio)
  res.status(201).json(nuevoServicio)
})

router.put('/:id', (req, res) => {
  const servicio = servicios.find(s => s.id == req.params.id)
  if (!servicio) {
    return res.status(404).json({ message: 'Servicio no encontrado' })
  }

  const { error, value } = servicioSchema.validate(req.body, { abortEarly: false, allowUnknown: true })
  if (error) {
    return res.status(400).json({
      message: 'Error de validación',
      details: error.details.map(d => d.message)
    })
  }

  Object.assign(servicio, value)
  res.json(servicio)
})

router.delete('/:id', (req, res) => {
  const index = servicios.findIndex(s => s.id == req.params.id)
  if (index === -1) {
    return res.status(404).json({ message: 'Servicio no encontrado' })
  }

  const servicioEliminado = servicios.splice(index, 1)
  res.json(servicioEliminado[0])
})

export default router
