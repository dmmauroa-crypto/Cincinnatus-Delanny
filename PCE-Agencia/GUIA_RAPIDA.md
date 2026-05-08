# Guía Rápida de Uso - PCE-Agencia

## 🎯 Inicio Rápido (3 pasos)

### 1. Instalación Inicial
```bash
npm run setup
```

### 2. Iniciar Proyecto
```bash
npm run dev
```
✅ **¡Listo!** Ambos servicios iniciarán en la misma ventana de terminal con colores diferentes para identificarlos.

---

## 🔑 Acceder a la Aplicación

1. Abre http://localhost:5173 en tu navegador
2. Usa estas credenciales:
   - Email: `demo@example.com`
   - Contraseña: `123456`

---

## 📋 Funcionalidades Disponibles

### Dashboard
- Estadísticas de reservas, ingresos, clientes
- Gráficos de tendencias
- Actividad reciente

### Clientes
- ✅ Listar clientes
- ✅ Crear nuevo cliente
- ✅ Editar información
- ✅ Eliminar cliente
- ✅ Ver historial de viajes

### Reservas
- ✅ Crear reservas
- ✅ Ver calendario de disponibilidad
- ✅ Confirmar/cancelar reservas
- ✅ Filtrar por estado

### Itinerarios
- ✅ Ver itinerarios prediseñados
- ✅ Crear nuevos itinerarios
- ✅ Personalizar actividades

### Proveedores
- ✅ Gestionar proveedores
- ✅ Información de contacto
- ✅ Servicios y tarifas

### Transacciones
- ✅ Registrar transacciones
- ✅ Ver historial de pagos
- ✅ Balance de ingresos/egresos

### Reportes
- ✅ Análisis de datos
- ✅ Gráficos dinámicos
- ✅ Filtrar por período

---

## 🎨 Personalización

### Cambiar Logo/Nombre
Edita en `frontend/src/components/Sidebar.jsx`:
```jsx
// Línea ~17
<span className="font-bold text-lg">Tu Nombre Agencia</span>
```

### Cambiar Colores
Edita `frontend/tailwind.config.js`:
```js
primary: { 500: '#tuColor' },
accent: { 500: '#tuColor' }
```

### Agregar Usuarios
En `backend/src/routes/authRoutes.js`:
```js
const users = [
  { email: 'nuevo@email.com', password: 'hash...' }
]
```

---

## 🔧 Troubleshooting

### ❌ "Cannot find module 'react'"
```bash
cd frontend
npm install
```

### ❌ Puerto 5000 en uso
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <NUM> /F

# Mac/Linux
lsof -i :5000 | grep LISTEN
kill -9 <PID>
```

### ❌ Error CORS
Verifica que el frontend use `http://localhost:5173`

---

## 📱 Responsive Design

La aplicación es completamente responsive:
- ✅ Funciona en desktop
- ✅ Funciona en tablet
- ✅ Funciona en móvil

---

## 🚀 Próximos Pasos (Mejoras Futuras)

1. Integrar base de datos MongoDB
2. Añadir integración con Mapas (Google Maps/Leaflet)
3. Envío de emails con nodemailer
4. Integración de pasarelas de pago
5. Autenticación con OAuth (Google, Facebook)
6. App móvil con React Native
7. Sistema de notificaciones en tiempo real
8. Integración de calendario compartido

---

## 📚 Recursos

- [Documentación React](https://react.dev)
- [Documentación Express](https://expressjs.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://github.com/pmndrs/zustand)

---

## 💡 Tips Útiles

1. **Modo Desarrollo**: Todos los cambios se reflejan automáticamente
2. **DevTools**: Abre la consola del navegador (F12) para ver errores
3. **Mock Data**: Los datos de ejemplo se reinician al reiniciar
4. **Token**: Válido por 24 horas desde el login

---

**¡Disfruta usando PCE-Agencia!** 🎉
