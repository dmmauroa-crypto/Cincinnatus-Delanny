# 🏝️ PCE-Agencia: Sistema de Gestión de Agencia de Viajes

## Descripción
Sistema completo de gestión para agencia de viajes "Sol y Playa Tours" con interfaz moderna, autenticación segura y gestión integral de reservas, clientes, itinerarios, proveedores y transacciones.

## 🚀 Características Principales

### Gestión de Clientes
- ✅ Registro y actualización de clientes
- ✅ Historial de viajes
- ✅ Preferencias personalizadas
- ✅ Perfiles de cliente

### Reservas
- ✅ Crear y gestionar reservas
- ✅ Calendario de disponibilidad
- ✅ Confirmación y cancelación
- ✅ Generación de comprobantes

### Itinerarios
- ✅ Crear itinerarios personalizados
- ✅ Detalles de actividades
- ✅ Integración con mapas
- ✅ Información de lugares

### Proveedores
- ✅ Gestión de aerolíneas, hoteles, agencias de turismo
- ✅ Información de contacto
- ✅ Detalles de contratos
- ✅ Catálogo de servicios y tarifas

### Transacciones
- ✅ Registro de pagos
- ✅ Historial financiero
- ✅ Generación de facturas
- ✅ Estados de pago

### Reportes
- ✅ Análisis de reservas
- ✅ Ingresos por período
- ✅ Tendencias de clientes
- ✅ Rendimiento de proveedores

### Seguridad
- ✅ Autenticación JWT
- ✅ Control de acceso por roles
- ✅ Encriptación de contraseñas
- ✅ Validación de datos

## 📦 Stack Tecnológico

### Frontend
- **React 18**: Interfaz de usuario moderna
- **React Router**: Navegación
- **Vite**: Build tool rápido
- **TailwindCSS**: Estilos responsive
- **Zustand**: Gestión de estado
- **Axios**: Cliente HTTP
- **Chart.js**: Gráficos
- **Lucide Icons**: Iconos
- **React Calendar**: Calendario
- **React Hook Form**: Manejo de formularios

### Backend
- **Node.js + Express**: Servidor
- **JWT**: Autenticación
- **Bcrypt**: Encriptación
- **CORS**: Control de acceso
- **Joi**: Validación

## 🛠️ Instalación

### Requisitos
- Node.js 16+
- npm o yarn

### Instalación y Ejecución Rápida

1. **Instalar todo (una sola vez):**
   ```bash
   npm run setup
   ```

2. **Iniciar sistema completo (Frontend + Backend):**
   ```bash
   npm run dev
   ```

El **Frontend** estará en `http://localhost:5173` y el **Backend** en `http://localhost:5000`.

## 📝 Credenciales de Prueba

```
Email: demo@example.com
Contraseña: 123456
```

## 📁 Estructura del Proyecto

```
PCE-Agencia/
├── frontend/
│   ├── src/
│   │   ├── components/        # Componentes reutilizables
│   │   ├── pages/            # Páginas principales
│   │   ├── services/         # Llamadas API
│   │   ├── stores/           # Zustand stores
│   │   ├── hooks/            # Custom hooks
│   │   ├── utils/            # Funciones utilitarias
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── backend/
│   ├── src/
│   │   ├── routes/          # Rutas API
│   │   ├── middleware/      # Middleware
│   │   ├── models/          # Modelos de datos
│   │   ├── controllers/     # Controladores
│   │   └── server.js
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## 🔐 Autenticación

La aplicación utiliza JWT (JSON Web Tokens) para la autenticación:

1. El usuario inicia sesión con email y contraseña
2. El servidor valida las credenciales y genera un token JWT
3. El token se almacena en localStorage del cliente
4. En cada solicitud a la API, el token se envía en el header Authorization
5. El servidor valida el token antes de procesar la solicitud

## 📊 Endpoints API

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrarse
- `POST /api/auth/logout` - Cerrar sesión

### Clientes
- `GET /api/clientes` - Obtener todos
- `GET /api/clientes/:id` - Obtener uno
- `POST /api/clientes` - Crear
- `PUT /api/clientes/:id` - Actualizar
- `DELETE /api/clientes/:id` - Eliminar

### Reservas
- `GET /api/reservas` - Obtener todas
- `POST /api/reservas` - Crear
- `POST /api/reservas/:id/confirm` - Confirmar
- `POST /api/reservas/:id/cancel` - Cancelar

### (Similar para Proveedores, Servicios, Transacciones, etc.)

## 🎨 Customización

### Colores
Los colores están configurados en `frontend/tailwind.config.js`:
- Primary: Azul - (#0284c7)
- Accent: Naranja - (#f97316)

### Logo
Para cambiar el logo, edita el componente Sidebar.jsx

## 🚀 Deploy

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Subir el contenido de dist/
```

### Backend (Heroku/Railway)
```bash
cd backend
npm start
```

## 🐛 Troubleshooting

### Puerto 5000 ya en uso
```bash
# En Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# En Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Error CORS
Verifica que `FRONTEND_URL` en `.env` sea correcto

### Token expirado
El token expira en 24 horas. Necesitarás loguearte de nuevo.

## 📞 Soporte

Para reportar bugs o sugerir mejoras, crea un issue en el repositorio.

## 📄 Licencia

Este proyecto está bajo licencia MIT.

---

**Desarrollado con ❤️ para Sol y Playa Tours**
