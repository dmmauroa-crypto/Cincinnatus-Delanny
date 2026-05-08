# 📚 Documentación Técnica - PCE-Agencia

## Arquitectura General

```
┌─────────────────────────────────────────────────────┐
│              Frontend (React 18 + Vite)             │
│  ┌────────────┐ ┌──────────┐ ┌──────────────────┐  │
│  │  Stores    │ │Components│ │    Pages         │  │
│  │(Zustand)   │ │(UI)      │ │(Vistas)          │  │
│  └────────────┘ └──────────┘ └──────────────────┘  │
└─────────────────────────────────────────────────────┘
                       ↓
                  HTTP/REST API
                       ↓
┌─────────────────────────────────────────────────────┐
│         Backend (Node.js + Express)                 │
│  ┌──────────┐ ┌─────────┐ ┌──────────────────────┐ │
│  │Routes    │ │Middleware │ │Controllers         │ │
│  │(API)     │ │(Auth, CORS) │ │(Lógica negocio)  │ │
│  └──────────┘ └─────────┘ └──────────────────────┘ │
└─────────────────────────────────────────────────────┘
                       ↓
                   En Memoria
                   (próxima: MongoDB)
```

## 🔐 Autenticación y Autorización

### Flujo de Autenticación
```
1. Usuario ingresa email/contraseña
   ↓
2. Backend valida credenciales
   ↓
3. Server genera JWT token (válido 24h)
   ↓
4. Cliente almacena token en localStorage
   ↓
5. En cada solicitud: Authorization: Bearer <token>
   ↓
6. Server valida token y permite acceso
```

### Roles Disponibles
- `admin` - Acceso total
- `empleado` - Acceso a gestión general
- `gerente` - Acceso a reportes y análisis

---

## 📡 Endpoints API Completos

### 🔓 AUTENTICACIÓN (Público)

#### POST `/api/auth/login`
Iniciar sesión
```json
{
  "email": "demo@example.com",
  "password": "123456"
}
```
Respuesta:
```json
{
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "nombre": "Demo User",
    "email": "demo@example.com",
    "role": "admin"
  }
}
```

#### POST `/api/auth/register`
Registrar nuevo usuario
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "password": "segura123",
  "role": "empleado"
}
```

#### POST `/api/auth/logout`
Cerrar sesión

---

### 🔐 CLIENTES (Protegido)

#### GET `/api/clientes`
Obtener todos los clientes
```bash
curl -H "Authorization: Bearer TOKEN" http://localhost:5000/api/clientes
```

#### GET `/api/clientes/:id`
Obtener cliente por ID

#### POST `/api/clientes`
Crear nuevo cliente
```json
{
  "nombre": "María García",
  "email": "maria@example.com",
  "telefono": "809-123-4567",
  "ciudad": "Santo Domingo",
  "direccion": "Calle Principal 123",
  "preferencias": "Playas, Aventura"
}
```

#### PUT `/api/clientes/:id`
Actualizar cliente

#### DELETE `/api/clientes/:id`
Eliminar cliente

#### GET `/api/clientes/:id/historial`
Obtener historial de viajes del cliente

---

### 🔐 RESERVAS (Protegido)

#### GET `/api/reservas`
Obtener todas las reservas

#### POST `/api/reservas`
Crear reserva
```json
{
  "cliente": "Juan Pérez",
  "destino": "Punta Cana",
  "fechaSalida": "2024-06-15",
  "fechaRegreso": "2024-06-22",
  "monto": 15000,
  "servicios": ["vuelo", "hotel", "actividades"]
}
```

#### PUT `/api/reservas/:id`
Actualizar reserva

#### POST `/api/reservas/:id/confirm`
Confirmar reserva

#### POST `/api/reservas/:id/cancel`
Cancelar reserva

---

### 🔐 PROVEEDORES (Protegido)

#### GET `/api/proveedores`
Obtener todos los proveedores

#### POST `/api/proveedores`
Crear proveedor
```json
{
  "nombre": "Caribbean Airlines",
  "tipo": "Aerolínea",
  "telefono": "809-541-0000",
  "email": "contacto@caribbeanairlines.com",
  "website": "caribbeanairlines.com",
  "contacto": "Juan Martínez"
}
```

#### GET `/api/proveedores/:id`
Obtener proveedor específico

#### PUT `/api/proveedores/:id`
Actualizar proveedor

#### DELETE `/api/proveedores/:id`
Eliminar proveedor

---

### 🔐 SERVICIOS (Protegido)

#### GET `/api/servicios`
Obtener todos los servicios

#### GET `/api/servicios/proveedor/:proveedorId`
Obtener servicios de un proveedor

#### POST `/api/servicios`
Crear servicio
```json
{
  "proveedorId": 1,
  "nombre": "Vuelo a Punta Cana",
  "descripcion": "Vuelo directo día/noche",
  "precio": 5000,
  "capacidad": 100
}
```

---

### 🔐 TRANSACCIONES (Protegido)

#### GET `/api/transacciones`
Obtener todas las transacciones

#### POST `/api/transacciones`
Registrar transacción
```json
{
  "reservaId": 1,
  "tipo": "ingreso",
  "concepto": "Pago de reserva",
  "monto": 15000,
  "estado": "completada"
}
```

#### GET `/api/transacciones/reserva/:reservaId`
Obtener transacciones de una reserva

---

### 🔐 FACTURAS (Protegido)

#### POST `/api/facturas`
Crear factura
```json
{
  "reservaId": 1,
  "clienteId": 1,
  "items": [
    { "descripcion": "Vuelo", "cantidad": 2, "precio": 2500 },
    { "descripcion": "Hotel", "cantidad": 5, "precio": 2000 }
  ],
  "subtotal": 15000,
  "impuesto": 0,
  "total": 15000
}
```

#### GET `/api/facturas/:id`
Obtener factura

---

### 🔐 ITINERARIOS (Protegido)

#### GET `/api/itinerarios`
Obtener todos los itinerarios

#### POST `/api/itinerarios`
Crear itinerario
```json
{
  "titulo": "Escapada Romántica",
  "destino": "Punta Cana",
  "duracion": 5,
  "precio": 8000,
  "actividades": ["Resort", "Spa", "Tour en catamarán"],
  "incluye": ["Vuelo", "Hotel 5 estrellas", "Comidas"]
}
```

---

### 🔐 REPORTES (Protegido)

#### GET `/api/reportes/resumen`
Obtener resumen general
```json
{
  "totalReservas": 1234,
  "totalIngresos": 5200000,
  "clientesActivos": 456,
  "reservasProximas": 89
}
```

#### GET `/api/reportes/reservas?fechaInicio=2024-01-01&fechaFin=2024-12-31`
Reporte de reservas por período

#### GET `/api/reportes/ingresos?fechaInicio=2024-01-01&fechaFin=2024-12-31`
Reporte de ingresos

#### GET `/api/reportes/clientes-preferencia`
Análisis de preferencias de clientes

#### GET `/api/reportes/proveedores-rendimiento`
Rendimiento de proveedores

---

## 🗂️ Estructura de Carpetas

```
PCE-Agencia/
│
├── frontend/
│   ├── public/
│   │   └── assets/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── StatCard.jsx
│   │   │   ├── Chart.jsx
│   │   │   ├── ClienteForm.jsx
│   │   │   ├── ReservaForm.jsx
│   │   │   └── ...
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Clientes.jsx
│   │   │   ├── Reservas.jsx
│   │   │   ├── Proveedores.jsx
│   │   │   ├── Itinerarios.jsx
│   │   │   ├── Transacciones.jsx
│   │   │   ├── Reportes.jsx
│   │   │   └── ...
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── stores/
│   │   │   ├── authStore.js
│   │   │   └── dataStore.js
│   │   ├── hooks/
│   │   ├── utils/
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
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── clientesRoutes.js
│   │   │   ├── reservasRoutes.js
│   │   │   ├── proveedoresRoutes.js
│   │   │   ├── serviciosRoutes.js
│   │   │   ├── transaccionesRoutes.js
│   │   │   ├── facturasRoutes.js
│   │   │   ├── itinerariosRoutes.js
│   │   │   └── reportesRoutes.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── models/
│   │   ├── controllers/
│   │   └── server.js
│   ├── package.json
│   ├── .env.example
│   └── .env
│
├── README.md
├── GUIA_RAPIDA.md
├── DOCUMENTACION_TECNICA.md (este archivo)
├── install.bat
├── install.sh
├── .gitignore
└── .prettierrc
```

---

## 🎯 Casos de Uso Principales

### Caso 1: Nuevo Cliente
1. IR a "Clientes" → "Nuevo Cliente"
2. Llenar formulario (nombre, email, teléfono, etc.)
3. Guardar
4. Sistema registra cliente con historial vacío

### Caso 2: Crear Reserva
1. IR a "Reservas" → "Nueva Reserva"
2. Seleccionar cliente
3. Elegir destino, fechas, servicios
4. Confirmar (genera comprobante)
5. Se registra en transacciones automáticamente

### Caso 3: Generar Factura
1. Ir a transacción de reserva
2. Click en "Generar Factura"
3. Sistema crea factura #FAC-001
4. Se puede descargar en PDF

### Caso 4: Ver Reportes
1. IR a "Reportes"
2. Seleccionar período
3. Ver gráficos y análisis
4. Descargar PDF

---

## 🔒 Seguridad

### Implementado
- ✅ Hashing de contraseñas con bcrypt
- ✅ JWT con expiración 24h
- ✅ CORS configurado
- ✅ Validación de datos con Joi
- ✅ Autenticación requerida (excepto login/register)

### Recomendaciones Futuras
- ⚠️ HTTPS en producción
- ⚠️ Rate limiting
- ⚠️ Encriptación de datos sensibles
- ⚠️ Backup automático
- ⚠️ Auditoría de acciones

---

## 🚀 Performance

### Frontend
- Lazy loading de componentes
- Optimización de imágenes
- Minificación con Vite
- Caché de recursos

### Backend
- Almacenamiento en memoria (rápido)
- JSON ligero
- Sin N+1 queries (sin BD)
- Compresión GZIP

---

## 🧪 Testing (Próximo)

```bash
# Frontend
npm run test

# Backend
npm run test:backend
```

---

## 📦 Build y Deploy

### Frontend
```bash
cd frontend
npm run build
# Crea dist/ listo para producción
```

### Backend
```bash
cd backend
npm start
# Con variables de entorno en .env
```

---

## 🆘 FAQ

**P: ¿Cómo cambio los datos de prueba?**
R: Edita los arrays `mockClientes`, `mockReservas`, etc. en cada página.

**P: ¿Dónde se guardan los datos?**
R: Actualmente en memoria. Para persistencia, configura MongoDB.

**P: ¿Cómo agrego más usuarios?**
R: Usa el endpoint POST `/api/auth/register` o edita `authRoutes.js`

**P: ¿Puedo cambiar los colores?**
R: Sí, en `tailwind.config.js` modifica los valores de `primary` y `accent`

---

## 📞 Contacto y Soporte

Para preguntas o problemas, contacta al equipo de desarrollo.

---

**Última actualización:** Mayo 2024
**Versión:** 1.0.0
