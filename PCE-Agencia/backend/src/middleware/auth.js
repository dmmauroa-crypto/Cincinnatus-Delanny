import jwt from 'jsonwebtoken'

export const verificarToken = (req, res, next) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) return res.status(401).json({ message: 'Token no proporcionado' })

  jwt.verify(token, process.env.JWT_SECRET || 'tu_secreto_seguro', (err, user) => {
    if (err) return res.status(403).json({ message: 'Token inválido o expirado' })
    req.user = user
    next()
  })
}

export const esAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next()
  } else {
    res.status(403).json({ message: 'Acceso denegado: Se requieren permisos de administrador' })
  }
}

export default verificarToken