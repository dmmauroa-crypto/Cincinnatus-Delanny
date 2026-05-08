import express from 'express'
import { facturas } from '../data/inMemoryDb.js'

const router = express.Router()

router.get('/', (req, res) => {
  res.json(facturas)
})

router.post('/', (req, res) => {
  const nuevaFactura = {
    id: 'FAC-' + Date.now(),
    ...req.body,
    fecha: new Date().toISOString(),
    estado: 'generada'
  }
  facturas.push(nuevaFactura)
  res.status(201).json(nuevaFactura)
})

router.get('/reserva/:reservaId', (req, res) => {
  const filtradas = facturas.filter(f => f.reservaId == req.params.reservaId)
  res.json(filtradas)
})

router.get('/:id', (req, res) => {
  const factura = facturas.find(f => f.id === req.params.id)
  if (!factura) return res.status(404).json({ message: 'Factura no encontrada' })
  res.json(factura)
})

router.get('/:id/download', (req, res) => {
  const factura = facturas.find(f => f.id === req.params.id)
  if (!factura) return res.status(404).json({ message: 'Factura no encontrada' })

  const contenido = `Factura: ${factura.id}\nCliente: ${factura.cliente || 'N/A'}\nReserva: ${factura.reservaId || 'N/A'}\nTotal: RD$ ${factura.monto || 0}\nFecha: ${factura.fecha}\nEstado: ${factura.estado}`

  res.setHeader('Content-Type', 'text/plain')
  res.setHeader('Content-Disposition', `attachment; filename="${factura.id}.txt"`)
  res.send(contenido)
})

export default router
