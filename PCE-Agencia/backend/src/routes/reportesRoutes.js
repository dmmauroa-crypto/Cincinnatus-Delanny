import express from 'express'
import { clientes, reservas, transacciones, facturas, proveedores, servicios } from '../data/inMemoryDb.js'
import { verificarToken, esAdmin } from '../middleware/auth.js'

const router = express.Router()

const parseDate = (value) => {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

router.get('/resumen', verificarToken, esAdmin, (req, res) => {
  const hoy = new Date()
  const mesActual = hoy.getMonth()
  const añoActual = hoy.getFullYear()

  const inicioMesActual = new Date(añoActual, mesActual, 1)
  const inicioMesAnterior = new Date(añoActual, mesActual - 1, 1)
  const finMesAnterior = new Date(añoActual, mesActual, 0)

  const clientesMesActual = clientes.filter(c => {
    const fecha = parseDate(c.fechaRegistro)
    return fecha && fecha >= inicioMesActual && fecha <= hoy
  }).length

  const clientesMesAnterior = clientes.filter(c => {
    const fecha = parseDate(c.fechaRegistro)
    return fecha && fecha >= inicioMesAnterior && fecha <= finMesAnterior
  }).length

  const clientesNuevos = clientesMesActual - clientesMesAnterior

  const reservasMesActual = reservas.filter(r => {
    const fecha = parseDate(r.fechaSalida)
    return fecha && fecha.getMonth() === mesActual && fecha.getFullYear() === añoActual
  }).length

  const mesAnterior = mesActual === 0 ? 11 : mesActual - 1
  const añoAnterior = mesActual === 0 ? añoActual - 1 : añoActual
  const reservasMesAnterior = reservas.filter(r => {
    const fecha = parseDate(r.fechaSalida)
    return fecha && fecha.getMonth() === mesAnterior && fecha.getFullYear() === añoAnterior
  }).length

  const cambioReservas = reservasMesAnterior === 0 ? 0 : ((reservasMesActual - reservasMesAnterior) / reservasMesAnterior) * 100

  const ingresosMesActual = transacciones
    .filter(t => {
      const fecha = parseDate(t.fecha)
      return t.tipo === 'ingreso' && fecha && fecha.getMonth() === mesActual && fecha.getFullYear() === añoActual
    })
    .reduce((sum, t) => sum + Number(t.monto || 0), 0)

  const ingresosMesAnterior = transacciones
    .filter(t => {
      const fecha = parseDate(t.fecha)
      return t.tipo === 'ingreso' && fecha && fecha.getMonth() === mesAnterior && fecha.getFullYear() === añoAnterior
    })
    .reduce((sum, t) => sum + Number(t.monto || 0), 0)

  const cambioIngresos = ingresosMesAnterior === 0 ? 0 : ((ingresosMesActual - ingresosMesAnterior) / ingresosMesAnterior) * 100

  const totalReservas = reservas.length
  const totalIngresos = transacciones
    .filter((t) => t.tipo === 'ingreso')
    .reduce((sum, t) => sum + Number(t.monto || 0), 0)
  const clientesActivos = clientes.length
  const reservasProximas = reservas.filter((reserva) => {
    const fecha = parseDate(reserva.fechaSalida)
    if (!fecha) return false
    const hoy = new Date()
    const in7days = new Date()
    in7days.setDate(hoy.getDate() + 7)
    return fecha >= hoy && fecha <= in7days
  }).length

  res.json({
    totalReservas,
    totalIngresos,
    clientesActivos,
    reservasProximas,
    tendencias: {
      reservasMes: cambioReservas,
      ingresosMes: cambioIngresos,
      clientesNuevos
    }
  })
})

router.get('/reservas', (req, res) => {
  const { fechaInicio, fechaFin } = req.query
  const inicio = parseDate(fechaInicio) || new Date('1970-01-01')
  const fin = parseDate(fechaFin) || new Date('2100-01-01')

  const filtradas = reservas.filter((reserva) => {
    const fecha = parseDate(reserva.fechaSalida)
    return fecha && fecha >= inicio && fecha <= fin
  })

  res.json({
    totalReservas: filtradas.length,
    periodo: { fechaInicio, fechaFin },
    reservas: filtradas
  })
})

router.get('/ingresos', verificarToken, esAdmin, (req, res) => {
  const { fechaInicio, fechaFin } = req.query
  const inicio = parseDate(fechaInicio) || new Date('1970-01-01')
  const fin = parseDate(fechaFin) || new Date('2100-01-01')

  const ingresos = transacciones.filter((t) => {
    const fecha = parseDate(t.fecha)
    return t.tipo === 'ingreso' && fecha && fecha >= inicio && fecha <= fin
  })

  const totalIngresos = ingresos.reduce((sum, t) => sum + Number(t.monto || 0), 0)

  res.json({
    totalIngresos,
    periodo: { fechaInicio, fechaFin },
    ingresos
  })
})

// GET - Datos dinámicos para gráficos (Últimos 6 meses)
router.get('/grafica-mensual', verificarToken, esAdmin, (req, res) => {
  const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
  const hoy = new Date()
  const resultados = []

  for (let i = 5; i >= 0; i--) {
    const d = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1)
    const nombreMes = meses[d.getMonth()]
    const año = d.getFullYear()

    const totalMes = transacciones
      .filter(t => {
        const fechaT = new Date(t.fecha)
        return t.tipo === 'ingreso' && 
               fechaT.getMonth() === d.getMonth() && 
               fechaT.getFullYear() === año
      })
      .reduce((sum, t) => sum + Number(t.monto || 0), 0)

    resultados.push({
      label: `${nombreMes} ${año}`,
      valor: totalMes
    })
  }

  res.json(resultados)
})

// GET - Reservas por mes (Últimos 6 meses)
router.get('/grafica-reservas', verificarToken, esAdmin, (req, res) => {
  const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
  const hoy = new Date()
  const resultados = []

  for (let i = 5; i >= 0; i--) {
    const d = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1)
    const nombreMes = meses[d.getMonth()]
    const año = d.getFullYear()

    const totalReservas = reservas.filter(r => {
      const fechaR = new Date(r.fechaCreacion)
      return fechaR.getMonth() === d.getMonth() && fechaR.getFullYear() === año
    }).length

    resultados.push({ label: `${nombreMes} ${año}`, valor: totalReservas })
  }
  res.json(resultados)
})

// GET - Ingresos por destino (Categoría)
router.get('/grafica-categorias', verificarToken, esAdmin, (req, res) => {
  const conteo = {}
  transacciones
    .filter(t => t.tipo === 'ingreso' && t.estado === 'completada')
    .forEach(t => {
      const reserva = reservas.find(r => r.id == t.reservaId)
      const cat = reserva ? reserva.destino : 'Otros'
      conteo[cat] = (conteo[cat] || 0) + Number(t.monto || 0)
    })

  const resultados = Object.entries(conteo).map(([label, valor]) => ({ label, valor }))
  res.json(resultados)
})

// GET - Clientes por preferencia
router.get('/clientes-preferencia', verificarToken, esAdmin, (req, res) => {
  const conteo = {}
  clientes.forEach(c => {
    if (c.preferencias) {
      const prefs = c.preferencias.split(',').map(p => p.trim())
      prefs.forEach(p => {
        if (p) conteo[p] = (conteo[p] || 0) + 1
      })
    }
  })

  const resultados = Object.entries(conteo).map(([label, valor]) => ({ label, valor }))
  res.json(resultados)
})

// GET - Actividad Reciente (Mezcla de Clientes, Reservas y Facturas)
router.get('/actividad-reciente', verificarToken, (req, res) => {
  const actividad = [
    ...reservas.map(r => ({
      descripcion: `Nueva reserva creada para ${r.cliente}`,
      fecha: r.fechaCreacion
    })),
    ...clientes.map(c => ({
      descripcion: `Nuevo cliente registrado: ${c.nombre}`,
      fecha: c.fechaRegistro
    })),
    ...facturas.map(f => ({
      descripcion: `Factura generada #${f.id}`,
      fecha: f.fecha
    }))
  ].sort((a, b) => new Date(b.fecha) - new Date(a.fecha)).slice(0, 5)

  res.json(actividad)
})

// GET - Top Destinos (Basado en la frecuencia en Reservas)
router.get('/top-destinos', verificarToken, esAdmin, (req, res) => {
  const conteo = {}
  reservas.forEach(r => {
    conteo[r.destino] = (conteo[r.destino] || 0) + 1
  })

  const total = reservas.length
  const resultados = Object.entries(conteo)
    .map(([destino, cantidad]) => ({
      destino,
      reservas: cantidad,
      porcentaje: total > 0 ? Math.round((cantidad / total) * 100) : 0
    }))
    .sort((a, b) => b.reservas - a.reservas)
    .slice(0, 5)

  res.json(resultados)
})

// GET - Rendimiento de proveedores
router.get('/proveedores-rendimiento', verificarToken, esAdmin, (req, res) => {
  const rendimiento = proveedores.map((proveedor) => {
    const serviciosProveedor = servicios.filter((servicio) => servicio.proveedorId == proveedor.id)
    const ingresos = transacciones
      .filter((t) => t.tipo === 'ingreso' && t.estado === 'completada')
      .reduce((sum, t) => {
        const reserva = reservas.find((r) => r.id == t.reservaId)
        if (!reserva) return sum
        const factura = facturas.find((f) => f.reservaId == reserva.id)
        if (!factura) return sum
        return sum + Number(t.monto || 0)
      }, 0)

    return {
      proveedorId: proveedor.id,
      proveedor: proveedor.nombre,
      serviciosAsignados: serviciosProveedor.length,
      ingresosEstimados: ingresos,
      activo: proveedor.activo
    }
  })

  res.json(rendimiento.sort((a, b) => b.ingresosEstimados - a.ingresosEstimados))
})

export default router
