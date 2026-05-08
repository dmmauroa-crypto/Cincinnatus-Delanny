import express from 'express'
import { itinerarios } from '../data/inMemoryDb.js'

const router = express.Router()

router.get('/', (req, res) => res.json(itinerarios))

router.get('/:id', (req, res) => {
  const itinerario = itinerarios.find(i => i.id == req.params.id)
  if (!itinerario) return res.status(404).json({ message: 'Itinerario no encontrado' })
  res.json(itinerario)
})

router.post('/', (req, res) => {
  const nuevoItinerario = {
    id: itinerarios.length + 1,
    ...req.body,
    fechaCreacion: new Date().toISOString()
  }
  itinerarios.push(nuevoItinerario)
  res.status(201).json(nuevoItinerario)
})

router.put('/:id', (req, res) => {
  const itinerario = itinerarios.find(i => i.id == req.params.id)
  if (!itinerario) return res.status(404).json({ message: 'Itinerario no encontrado' })
  Object.assign(itinerario, req.body)
  res.json(itinerario)
})

router.delete('/:id', (req, res) => {
  const index = itinerarios.findIndex(i => i.id == req.params.id)
  if (index === -1) return res.status(404).json({ message: 'Itinerario no encontrado' })
  const eliminado = itinerarios.splice(index, 1)
  res.json(eliminado[0])
})

export default router
