import express from 'express'
import { transacciones } from '../data/inMemoryDb.js'

const router = express.Router()

router.get('/', (req, res) => res.json(transacciones))

router.post('/', (req, res) => {
  const nuevaTransaccion = {
    id: Date.now(), // Usar Date.now() es más seguro para evitar IDs duplicados en memoria
    ...req.body,
    fecha: new Date()
  }
  transacciones.push(nuevaTransaccion)
  res.status(201).json(nuevaTransaccion)
})

router.get('/reserva/:reservaId', (req, res) => {
  const filtradas = transacciones.filter(t => t.reservaId == req.params.reservaId)
  res.json(filtradas)
})

export default router
