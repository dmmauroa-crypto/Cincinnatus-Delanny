import express from 'express'
import { proveedores } from '../data/inMemoryDb.js'

const router = express.Router()

router.get('/', (req, res) => res.json(proveedores))
router.get('/:id', (req, res) => {
  const proveedor = proveedores.find(p => p.id == req.params.id)
  if (!proveedor) return res.status(404).json({ message: 'Proveedor no encontrado' })
  res.json(proveedor)
})

router.post('/', (req, res) => {
  const nuevoProveedor = {
    id: proveedores.length + 1,
    ...req.body,
    activo: true,
    fechaRegistro: new Date()
  }
  proveedores.push(nuevoProveedor)
  res.status(201).json(nuevoProveedor)
})

router.put('/:id', (req, res) => {
  const proveedor = proveedores.find(p => p.id == req.params.id)
  if (!proveedor) return res.status(404).json({ message: 'Proveedor no encontrado' })
  Object.assign(proveedor, req.body)
  res.json(proveedor)
})

router.delete('/:id', (req, res) => {
  const index = proveedores.findIndex(p => p.id == req.params.id)
  if (index === -1) return res.status(404).json({ message: 'Proveedor no encontrado' })
  const proveedorEliminado = proveedores.splice(index, 1)
  res.json(proveedorEliminado[0])
})

export default router
