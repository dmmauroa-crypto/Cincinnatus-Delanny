import express from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import Joi from 'joi'
import { users, clientes } from '../data/inMemoryDb.js'

const router = express.Router()

const registerSchema = Joi.object({
  nombre: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  telefono: Joi.string().allow('', null),
  ciudad: Joi.string().allow('', null),
  direccion: Joi.string().allow('', null),
  preferencias: Joi.string().allow('', null),
  role: Joi.string().valid('admin', 'empleado', 'cliente').default('cliente')
})

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
})

// Crear usuario inicial si la lista está vacía (Sincrónico para evitar fallos al arrancar)
const seedInitialUsers = () => {
  if (users.length === 0) {
    users.push({ // Insertamos el usuario de prueba al iniciar el servidor
      id: 1,
      nombre: 'Administrador',
      email: 'demo@example.com',
      password: bcrypt.hashSync('123456', 10),
      role: 'admin'
    })

    users.push({
      id: 2,
      nombre: 'Empleado',
      email: 'empleado@example.com',
      password: bcrypt.hashSync('123456', 10),
      role: 'empleado'
    })

    users.push({
      id: 3,
      nombre: 'Cliente de Prueba',
      email: 'cliente@example.com',
      password: bcrypt.hashSync('123456', 10),
      role: 'cliente'
    })

    clientes.push({
      id: 3,
      nombre: 'Cliente de Prueba',
      email: 'cliente@example.com',
      telefono: '809-000-0000',
      ciudad: 'Santo Domingo',
      direccion: 'Calle de Prueba 123',
      preferencias: 'Playa, Sol',
      fechaRegistro: new Date().toISOString(),
      historialViajes: []
    })

    console.log('✅ Usuarios de prueba (Admin, Empleado y Cliente) creados exitosamente')
  }
}
seedInitialUsers()

// Login
router.post('/login', async (req, res) => {
  try {
    const { error, value } = loginSchema.validate(req.body)
    if (error) {
      return res.status(400).json({ message: error.details[0].message })
    }
    const { email, password } = value

    const user = users.find(u => u.email === email)

    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas' })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Credenciales inválidas' })
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'tu_secreto_seguro',
      { expiresIn: '24h' }
    )

    res.json({
      token,
      user: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' })
  }
})

// Register
router.post('/register', async (req, res) => {
  try {
    const { error, value } = registerSchema.validate(req.body)
    if (error) {
      return res.status(400).json({ message: error.details[0].message })
    }
    const { nombre, email, password, role, telefono, ciudad, direccion, preferencias } = value

    if (users.find(u => u.email === email)) {
      return res.status(400).json({ message: 'El email ya está registrado' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const newUser = {
      id: Date.now(),
      nombre,
      email,
      password: hashedPassword,
      role
    }

    users.push(newUser)

    // Si el usuario se registra como cliente, creamos automáticamente su perfil de cliente
    if (role === 'cliente') {
      clientes.push({
        id: newUser.id,
        nombre: newUser.nombre,
        email: newUser.email,
        telefono: telefono || '',
        ciudad: ciudad || '',
        direccion: direccion || '',
        preferencias: preferencias || '',
        fechaRegistro: new Date().toISOString(),
        historialViajes: []
      })
    }

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: newUser.role },
      process.env.JWT_SECRET || 'tu_secreto_seguro',
      { expiresIn: '24h' }
    )

    res.status(201).json({
      token,
      user: {
        id: newUser.id,
        nombre: newUser.nombre,
        email: newUser.email,
        role: newUser.role
      }
    })
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' })
  }
})

// Forgot Password (Funcionalidad dinámica simulada)
router.post('/forgot-password', (req, res) => {
  const { email } = req.body
  const user = users.find(u => u.email === email)
  
  if (!user) {
    return res.status(404).json({ message: 'No existe un usuario con ese correo' })
  }

  res.json({ message: 'Se ha enviado un enlace de recuperación a ' + email + ' (Simulado)' })
})

// Logout
router.post('/logout', (req, res) => {
  res.json({ message: 'Sesión cerrada correctamente' })
})

export default router