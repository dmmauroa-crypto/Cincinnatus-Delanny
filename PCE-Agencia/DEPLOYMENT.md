# 🚀 Guía de Deployment - PCE-Agencia

## 📋 Tabla de Contenidos

1. [Preparación](#preparación)
2. [Deploy Frontend](#deploy-frontend)
3. [Deploy Backend](#deploy-backend)
4. [Configuración Producción](#configuración-producción)
5. [Dominio y SSL](#dominio-y-ssl)
6. [Troubleshooting](#troubleshooting)

---

## 🔧 Preparación

### 1. Verificar versiones
```bash
node --version      # v16 o superior
npm --version       # 8 o superior
git --version       # Última versión
```

### 2. Crear repositorio Git
```bash
cd PCE-Agencia
git init
git add .
git commit -m "Initial commit"
git branch -M main
```

### 3. Crear cuenta en plataformas
- Vercel (frontend)
- Railway o Heroku (backend)
- GitHub (repositorio)

---

## 🎨 Deploy Frontend

### Opción 1: Vercel (Recomendado)

#### Paso 1: Preparar build
```bash
cd frontend
npm run build
# Genera carpeta 'dist'
```

#### Paso 2: Conectar a Vercel
```bash
# Instalar CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

#### Paso 3: Configurar variables
En Vercel Dashboard → Project Settings → Environment Variables:
```
VITE_API_URL=https://tu-backend.com/api
```

### Opción 2: Netlify

```bash
# Instalar CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=frontend/dist
```

### Opción 3: Manual (AWS S3 + CloudFront)

```bash
# Build
npm run build

# Subir a S3
aws s3 sync dist/ s3://tu-bucket/

# Invalidar CloudFront
aws cloudfront create-invalidation --distribution-id E123 --paths "/*"
```

---

## 🔌 Deploy Backend

### Opción 1: Railway

#### Paso 1: Preparar
```bash
# Crear railway.json
cat > railway.json << EOF
{
  "buildCommand": "npm install",
  "startCommand": "npm start"
}
EOF
```

#### Paso 2: Conectar GitHub
1. Ir a railway.app
2. New Project → GitHub Repo
3. Seleccionar PCE-Agencia

#### Paso 3: Configurar variables
Environment → Agregar:
```
PORT=5000
NODE_ENV=production
JWT_SECRET=tu_secret_muy_largo_y_seguro
FRONTEND_URL=https://tu-frontend.com
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/pce_agencia
```

### Opción 2: Heroku

```bash
# Instalar Heroku CLI
npm i -g heroku

# Login
heroku login

# Crear app
heroku create tu-app-name

# Configurar variables
heroku config:set JWT_SECRET=xxx
heroku config:set MONGODB_URI=xxx

# Deploy
git push heroku main
```

### Opción 3: DigitalOcean

```bash
# SSH a servidor
ssh root@tu_ip

# Instalar Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clonar repo
git clone https://github.com/tu-usuario/pce-agencia.git

# Instalar PM2
npm i -g pm2

# Iniciar servicio
cd backend
npm install
pm2 start src/server.js --name "pce-backend"
pm2 startup
pm2 save
```

---

## ⚙️ Configuración Producción

### Backend

#### .env para Producción
```env
PORT=5000
NODE_ENV=production
JWT_SECRET=gener_secreto_muy_largo_minimo_32_caracteres_aleatorios
FRONTEND_URL=https://tu-dominio.com
MONGODB_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/pce_agencia
LOG_LEVEL=info
CORS_ORIGIN=https://tu-dominio.com
```

#### Configurar MongoDB
```bash
# En MongoDB Atlas:
# 1. Crear cluster
# 2. Crear usuario DB
# 3. Whitelist IP
# 4. Copiar connection string
```

#### SSL/HTTPS
```bash
# Si usas Let's Encrypt
sudo apt-get install certbot
sudo certbot certonly --standalone -d tu-dominio.com
```

### Frontend

#### .env para Producción
```env
VITE_API_URL=https://tu-backend.com/api
VITE_APP_NAME=PCE-Agencia
VITE_APP_VERSION=1.0.0
```

#### Configurar servidor web
```nginx
# nginx.conf
server {
    listen 80;
    server_name tu-dominio.com;
    
    location / {
        root /var/www/pce-frontend;
        try_files $uri $uri/ /index.html;
    }
    
    location /api/ {
        proxy_pass https://tu-backend.com;
        proxy_set_header Host $host;
    }
}
```

---

## 🌐 Dominio y SSL

### 1. Registrar dominio
- GoDaddy, Namecheap, Google Domains

### 2. Apuntar DNS
```
A Record: tu-dominio.com → IP_SERVIDOR
CNAME: www.tu-dominio.com → tu-dominio.com
```

### 3. SSL Gratuito (Let's Encrypt)
```bash
# Con Certbot
sudo certbot certonly --webroot -w /var/www/html -d tu-dominio.com

# Con Vercel/Railway (automático)
# Solo activar HTTPS en settings
```

### 4. Renovación automática
```bash
# Cron job
0 12 * * * /usr/bin/certbot renew --quiet
```

---

## 🔍 Verificaciones Pre-Deployment

### Checklist Frontend
- [ ] Build sin errores: `npm run build`
- [ ] No hay console.log en código
- [ ] Variables de entorno configuradas
- [ ] Performance óptimo (Lighthouse > 90)
- [ ] Mobile responsive verificado
- [ ] Links y rutas funcionan
- [ ] Autenticación funciona

### Checklist Backend
- [ ] Servidor inicia sin errores
- [ ] Autenticación funciona
- [ ] CORS configurado correctamente
- [ ] Variables de entorno en .env
- [ ] Base de datos conecta
- [ ] Errores manejados
- [ ] Logs funcionan

---

## 📊 Monitoreo Producción

### Herramientas Recomendadas

#### Frontend
- Sentry.io (error tracking)
- DataDog (monitoring)
- Google Analytics (usuarios)

#### Backend
- PM2 Monitoring
- New Relic
- Datadog
- LogRocket

### Configurar Sentry

```bash
# Frontend
npm install @sentry/react

# En main.jsx
import * as Sentry from "@sentry/react"

Sentry.init({
  dsn: "https://xxx@sentry.io/xxx",
  environment: "production",
  tracesSampleRate: 0.1,
})
```

### Logs

```bash
# Backend - PM2 logs
pm2 logs pce-backend

# Ver archivo
tail -f /home/usuario/.pm2/logs/pce-backend-error.log
```

---

## 🚨 Troubleshooting

### Error: Port already in use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :5000
kill -9 <PID>
```

### Error: CORS

**Síntomas:** Error en console "Cross-Origin Request Blocked"

**Solución:**
```javascript
// backend/src/server.js
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))
```

### Error: JWT Expired
**Solución:** Usuario debe loguearse de nuevo

```javascript
// Aumentar expiración si es necesario
jwt.sign(payload, secret, { expiresIn: '7d' })
```

### Error: Database Connection
```bash
# Verificar MongoDB URI
# mongosh "mongodb+srv://user:pass@cluster.mongodb.net/"

# Whitelist IP en MongoDB Atlas
```

### Error: Out of Memory
```bash
# Backend
node --max-old-space-size=4096 src/server.js

# Frontend - aumentar build memory
set NODE_OPTIONS=--max_old_space_size=4096
npm run build
```

### Error: 404 en rutas Frontend
```bash
# Configurar servidor web para redirigir a index.html
# nginx:
try_files $uri $uri/ /index.html;

# Vercel - automático
# Railway - configurar en settings
```

---

## 🔒 Seguridad Producción

### 1. Cambiar JWT_SECRET
```bash
# Generar secret seguro
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 2. HTTPS Obligatorio
```javascript
// En Express
app.use((req, res, next) => {
  if (req.header('x-forwarded-proto') !== 'https') {
    res.redirect(`https://${req.header('host')}${req.url}`)
  } else {
    next()
  }
})
```

### 3. Helmet.js (Headers de seguridad)
```bash
npm install helmet

# En server.js
import helmet from 'helmet'
app.use(helmet())
```

### 4. Rate Limiting
```bash
npm install express-rate-limit

# En server.js
import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
})

app.use(limiter)
```

### 5. Validación de Entrada
```bash
npm install joi

// Validar siempre en backend
const schema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
})

const { error, value } = schema.validate(req.body)
```

---

## 📈 Performance

### Frontend Optimization
```bash
# Analizar bundle
npm install webpack-bundle-analyzer

# Lazy load routes
const Clientes = lazy(() => import('./pages/Clientes'))

# Comprimir imágenes
# Usar WebP format
# Minificar CSS/JS
```

### Backend Optimization
```javascript
// Caché
const cache = require('memory-cache')

app.get('/api/reportes/resumen', (req, res) => {
  const cached = cache.get('resumen')
  if (cached) return res.json(cached)
  
  // Calcular
  cache.put('resumen', data, 60000) // 1 minuto
})

// Pagination
router.get('/clientes?page=1&limit=20')
```

---

## 📅 Mantenimiento

### Actualizaciones
```bash
# Revisar vulnerabilidades
npm audit

# Actualizar packages
npm update

# Major updates (cuidado)
npm install --save package@latest
```

### Backups
```bash
# MongoDB Atlas - Automático
# Manual:
mongodump --uri="mongodb+srv://..." --out=backup

# Restaurar:
mongorestore --uri="mongodb+srv://..." backup
```

---

## ✅ Checklist Final

- [ ] Dominio registrado y funcionando
- [ ] SSL instalado y válido
- [ ] Frontend deployado
- [ ] Backend deployado
- [ ] Base de datos configurada
- [ ] Variables de entorno correctas
- [ ] CORS funcionando
- [ ] Autenticación testeda
- [ ] Monitoreo activo
- [ ] Backups configurados
- [ ] Documentación actualizada

---

## 📞 Soporte Deployment

**Vercel:** support@vercel.com
**Railway:** support@railway.app
**Heroku:** help@heroku.com
**MongoDB Atlas:** support@mongodb.com

---

**Tu aplicación está lista para producción! 🎉**

Recuerda mantener las dependencias actualizadas y monitorear regularmente el rendimiento.
